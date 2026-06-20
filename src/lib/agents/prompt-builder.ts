import "server-only";

import fs from "fs/promises";
import { assertReadablePath, resolveGuardedPath } from "@/lib/markdown/path-guard";
import { resolveAgentPaths } from "./registry";
import type { AgentConfig } from "./types";

const MAX_READ_BYTES = Number(process.env.CONTENT_MAX_READ_BYTES ?? 512_000);

export type BuiltPrompt = {
  prompt: string;
  readFiles: string[];
  writePaths: string[];
};

async function readGuardedMarkdown(relativePath: string): Promise<string | null> {
  try {
    const normalized = assertReadablePath(relativePath);
    const full = resolveGuardedPath(normalized);
    const buf = await fs.readFile(full);
    if (buf.length > MAX_READ_BYTES) {
      return (
        buf.subarray(0, MAX_READ_BYTES).toString("utf-8") +
        `\n\n[truncated — ${buf.length} bytes total, limit ${MAX_READ_BYTES}]`
      );
    }
    return buf.toString("utf-8");
  } catch {
    return null;
  }
}

function securityBlock(writePaths: string[]): string {
  return `## Security rules (mandatory)

- Do NOT write files directly on disk — return proposedChanges in JSON only.
- Do NOT delete files (action must be "create" or "update" only).
- Do NOT modify: .env, package.json, prisma/schema.prisma, or any path outside writePaths.
- Do NOT run shell commands or suggest shell execution.
- Allowed write paths (exact match only):
${writePaths.map((p) => `  - ${p}`).join("\n")}
`;
}

function outputInstruction(outputSchema: Record<string, unknown>): string {
  return `## Required output format

Respond with a single JSON object (no markdown wrapper required, but \`\`\`json code block is OK).
The JSON MUST validate against this schema:

\`\`\`json
${JSON.stringify(outputSchema, null, 2)}
\`\`\`

Required top-level fields:
- \`summary\` (string) — one-line result description
- \`proposedChanges\` (array) — each item: \`path\`, \`action\` ("create"|"update"), \`newContent\` (full file content)

Do not include explanations outside the JSON object.
`;
}

export async function buildAgentPrompt(params: {
  agent: AgentConfig;
  projectSlug?: string;
  input: Record<string, unknown>;
}): Promise<BuiltPrompt> {
  const { agent, projectSlug, input } = params;
  const readPaths = resolveAgentPaths(agent.readPaths, projectSlug);
  const writePaths = resolveAgentPaths(agent.writePaths, projectSlug);

  const sections: string[] = [
    `# Music Factory Agent Run`,
    ``,
    `Agent: **${agent.name}** (\`${agent.id}\`)`,
    `Role: ${agent.role}`,
    projectSlug ? `Project: ${projectSlug}` : `Project: (none)`,
    ``,
    agent.description,
    ``,
    securityBlock(writePaths),
    outputInstruction(agent.outputSchema),
  ];

  const readFiles: string[] = [];

  for (const filePath of readPaths) {
    const content = await readGuardedMarkdown(filePath);
    readFiles.push(filePath);
    sections.push(
      `---`,
      `## Context file: \`${filePath}\``,
      content ?? `(file not found or not readable)`,
      ``
    );
  }

  if (agent.specPath) {
    const spec = await readGuardedMarkdown(agent.specPath);
    readFiles.push(agent.specPath);
    sections.push(`---`, `## Agent spec: \`${agent.specPath}\``, spec ?? `(spec not found)`, ``);
  }

  sections.push(
    `---`,
    `## User input`,
    `\`\`\`json`,
    JSON.stringify(input, null, 2),
    `\`\`\``,
    ``,
    `Produce the JSON output now.`
  );

  return {
    prompt: sections.join("\n"),
    readFiles,
    writePaths,
  };
}
