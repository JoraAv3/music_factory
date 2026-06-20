import "server-only";

import { isCursorConfigured, runCursorAgentPrompt } from "./cursor-client";
import { parseAgentOutput } from "./output-parser";
import { buildAgentPrompt } from "./prompt-builder";
import { validateAgentInput } from "./validate-input";
import { executeMockAgentRun } from "./mock-runner";
import { loadAgentConfig } from "./registry";
import { isProductionRuntime } from "@/lib/runtime-env";
import {
  createAgentRun,
  getAgentRun,
  patchAgentRun,
  saveAgentRun,
} from "./run-store";
import type { AgentRunRecord, RunLogEntry, StartRunInput } from "./types";

function log(message: string, level: RunLogEntry["level"] = "info"): RunLogEntry {
  return { ts: new Date().toISOString(), level, message };
}

export async function prepareAgentRun(
  agentId: string,
  body: StartRunInput
): Promise<AgentRunRecord> {
  const agent = await loadAgentConfig(agentId);
  if (!agent) throw new Error(`Agent not found: ${agentId}`);
  if (agent.status !== "enabled") throw new Error(`Agent is disabled: ${agentId}`);

  const validationError = validateAgentInput(agent, body.input);
  if (validationError) throw new Error(validationError);

  const run = await createAgentRun({
    agentId: agent.id,
    agentName: agent.name,
    projectSlug: body.projectSlug,
    input: body.input,
  });

  const startedAt = new Date().toISOString();
  return patchAgentRun(run.id, {
    status: "RUNNING",
    startedAt,
    logsAppend: [log("Status: RUNNING"), log(`Agent: ${agent.name}`)],
  });
}

export async function executeAgentRun(
  runId: string,
  agentId: string,
  body: StartRunInput
): Promise<void> {
  const agent = await loadAgentConfig(agentId);
  if (!agent) return;

  let run = await getAgentRun(runId);
  if (!run || run.status !== "RUNNING") return;

  async function append(message: string, level: RunLogEntry["level"] = "info") {
    run = await patchAgentRun(runId, { logsAppend: [log(message, level)] });
  }

  try {
    const built = await buildAgentPrompt({
      agent,
      projectSlug: body.projectSlug,
      input: body.input,
    });

    await append(`Prompt assembled (${built.readFiles.length} context files)`);

    if (!isCursorConfigured()) {
      if (isProductionRuntime()) {
        throw new Error("CURSOR_API_KEY is required in production (cloud runtime only)");
      }
      await append("CURSOR_API_KEY not set — using mock runner (local dev only)", "warn");
      const mock = await executeMockAgentRun(agent, body.input, body.projectSlug);
      const completedAt = new Date().toISOString();
      await saveAgentRun({
        ...run,
        status: "AWAITING_APPROVAL",
        output: mock.output,
        proposedChanges: mock.proposedChanges,
        logs: [...run.logs, ...mock.logs, log("Status: AWAITING_APPROVAL")],
        completedAt,
      });
      return;
    }

    const cursorResult = await runCursorAgentPrompt(built.prompt, {
      onLog: async (entry) => {
        run = await patchAgentRun(runId, { logsAppend: [entry] });
      },
    });

    await patchAgentRun(runId, {
      cursorAgentId: cursorResult.cursorAgentId,
      cursorRunId: cursorResult.cursorRunId,
    });

    run = (await getAgentRun(runId))!;

    const parsed = await parseAgentOutput({
      rawText: cursorResult.rawText,
      agent,
      allowedWritePaths: built.writePaths,
    });

    const completedAt = new Date().toISOString();

    if (!parsed.ok) {
      const status = parsed.reason === "invalid_json" ? "NEEDS_REVIEW" : "FAILED";
      await saveAgentRun({
        ...run,
        status,
        output: {
          summary: `Parse ${parsed.reason}`,
          proposedChanges: [],
          rawResponse: parsed.raw.slice(0, 50_000),
          parseErrors: parsed.errors,
        },
        proposedChanges: [],
        errorMessage: parsed.errors.join("; "),
        logs: [
          ...run.logs,
          log(`Output parse failed: ${parsed.reason}`, "error"),
          ...parsed.errors.map((e) => log(e, "error")),
          log(`Status: ${status}`, status === "NEEDS_REVIEW" ? "warn" : "error"),
        ],
        completedAt,
      });
      return;
    }

    const warnings = parsed.output.validationWarnings;
    if (Array.isArray(warnings) && warnings.length > 0) {
      for (const w of warnings as string[]) {
        await append(`Validation warning: ${w}`, "warn");
      }
      run = (await getAgentRun(runId))!;
    }

    await saveAgentRun({
      ...run,
      status: "AWAITING_APPROVAL",
      output: parsed.output,
      proposedChanges: parsed.proposedChanges,
      logs: [...run.logs, log("Status: AWAITING_APPROVAL")],
      completedAt,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    run = (await getAgentRun(runId)) ?? run;
    const completedAt = new Date().toISOString();
    await saveAgentRun({
      ...run,
      status: "FAILED",
      errorMessage: message,
      logs: [...run.logs, log(message, "error"), log("Status: FAILED", "error")],
      completedAt,
    });
  }
}

/** @deprecated Use prepareAgentRun + executeAgentRun for async flows */
export async function startAgentRun(
  agentId: string,
  body: StartRunInput
): Promise<AgentRunRecord> {
  const run = await prepareAgentRun(agentId, body);
  await executeAgentRun(run.id, agentId, body);
  return (await getAgentRun(run.id)) ?? run;
}
