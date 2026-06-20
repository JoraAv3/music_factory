import "server-only";

import { z } from "zod";
import { assertAllowedChangeAction, assertWritablePath } from "@/lib/markdown/path-guard";
import { loadPreviousContent } from "./run-store";
import type { AgentConfig, AgentRunOutput, FileChange } from "./types";

const fileChangeSchema = z.object({
  path: z.string().min(1),
  action: z.string().min(1),
  previousContent: z.string().optional(),
  newContent: z.string(),
});

const agentOutputSchema = z
  .object({
    summary: z.string().min(1),
    proposedChanges: z.array(fileChangeSchema),
  })
  .passthrough();

export type ParseAgentOutputResult =
  | {
      ok: true;
      output: AgentRunOutput;
      proposedChanges: FileChange[];
    }
  | {
      ok: false;
      reason: "invalid_json" | "validation_error" | "security_violation";
      raw: string;
      errors: string[];
    };

function extractJsonPayload(text: string): unknown {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("Empty response");

  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) {
    return JSON.parse(fenced[1].trim());
  }

  if (trimmed.startsWith("{")) {
    return JSON.parse(trimmed);
  }

  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start >= 0 && end > start) {
    return JSON.parse(trimmed.slice(start, end + 1));
  }

  throw new Error("No JSON object found in response");
}

async function validateAndSanitizeChanges(
  changes: z.infer<typeof fileChangeSchema>[],
  allowedWritePaths: string[]
): Promise<{ changes: FileChange[]; errors: string[] }> {
  const errors: string[] = [];
  const valid: FileChange[] = [];

  for (const change of changes) {
    try {
      const action = assertAllowedChangeAction(change.action);
      const path = assertWritablePath(change.path, allowedWritePaths);

      let previousContent = change.previousContent;
      if (action === "update" && previousContent === undefined) {
        previousContent = await loadPreviousContent(path);
      }

      valid.push({
        path,
        action,
        previousContent,
        newContent: change.newContent,
      });
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err));
    }
  }

  return { changes: valid, errors };
}

export async function parseAgentOutput(params: {
  rawText: string;
  agent: AgentConfig;
  allowedWritePaths: string[];
}): Promise<ParseAgentOutputResult> {
  const { rawText, allowedWritePaths } = params;

  let parsed: unknown;
  try {
    parsed = extractJsonPayload(rawText);
  } catch (err) {
    return {
      ok: false,
      reason: "invalid_json",
      raw: rawText,
      errors: [err instanceof Error ? err.message : "Invalid JSON"],
    };
  }

  const validated = agentOutputSchema.safeParse(parsed);
  if (!validated.success) {
    return {
      ok: false,
      reason: "validation_error",
      raw: rawText,
      errors: validated.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
    };
  }

  const { changes, errors } = await validateAndSanitizeChanges(
    validated.data.proposedChanges,
    allowedWritePaths
  );

  if (errors.length > 0 && changes.length === 0) {
    return {
      ok: false,
      reason: "security_violation",
      raw: rawText,
      errors,
    };
  }

  const output: AgentRunOutput = {
    ...(validated.data as AgentRunOutput),
    summary: validated.data.summary,
    proposedChanges: changes,
  };

  if (errors.length > 0) {
    output.validationWarnings = errors;
  }

  return {
    ok: true,
    output,
    proposedChanges: changes,
  };
}
