import fs from "fs/promises";
import path from "path";
import type { AgentConfig } from "./types";

const CONFIG_DIR = path.join(process.cwd(), "config", "agents");

const AGENT_IDS = [
  "music-producer",
  "lyrics-writer",
  "content-strategist",
  "video-director",
  "market-research",
] as const;

export async function loadAgentConfig(id: string): Promise<AgentConfig | null> {
  try {
    const filePath = path.join(CONFIG_DIR, `${id}.json`);
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as AgentConfig;
  } catch {
    return null;
  }
}

export async function listAgentConfigs(): Promise<AgentConfig[]> {
  const configs = await Promise.all(AGENT_IDS.map((id) => loadAgentConfig(id)));
  return configs
    .filter((c): c is AgentConfig => c !== null)
    .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
}

export async function getEnabledAgents(): Promise<AgentConfig[]> {
  const all = await listAgentConfigs();
  return all.filter((a) => a.status === "enabled");
}

export function resolveAgentPaths(
  paths: string[],
  projectSlug?: string
): string[] {
  if (!projectSlug) return paths;
  return paths.map((p) => p.replace(/\{projectSlug\}/g, projectSlug));
}

export { AGENT_IDS };
