import type { AgentConfig } from "./types";

export function validateAgentInput(
  agent: AgentConfig,
  input: Record<string, unknown>
): string | null {
  for (const field of agent.inputFields) {
    if (!field.required) continue;
    const val = input[field.name];
    if (val === undefined || val === null || String(val).trim() === "") {
      return `Field "${field.label ?? field.name}" is required`;
    }
  }
  return null;
}
