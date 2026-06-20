import "server-only";

import { Agent, CursorAgentError } from "@cursor/sdk";
import { requireCursorCloudRuntime } from "@/lib/runtime-env";
import type { RunLogEntry } from "./types";

export type CursorRuntime = "cloud" | "local";

export type CursorClientConfig = {
  apiKey: string;
  model: string;
  runtime: CursorRuntime;
  cloudRepo?: string;
};

export type CursorRunCallbacks = {
  onLog?: (entry: RunLogEntry) => void | Promise<void>;
};

export type CursorRunResult = {
  rawText: string;
  cursorAgentId: string;
  cursorRunId: string;
};

function resolveRuntime(requested: CursorRuntime): CursorRuntime {
  if (requireCursorCloudRuntime()) {
    return "cloud";
  }
  return requested;
}

function getConfig(): CursorClientConfig | null {
  const apiKey = process.env.CURSOR_API_KEY?.trim();
  if (!apiKey) return null;

  const requested = (process.env.CURSOR_RUNTIME?.trim() || "cloud") as CursorRuntime;
  const runtime = resolveRuntime(requested);

  return {
    apiKey,
    model: process.env.CURSOR_DEFAULT_MODEL?.trim() || "composer-2.5",
    runtime,
    cloudRepo: process.env.CURSOR_CLOUD_REPO?.trim(),
  };
}

export function isCursorConfigured(): boolean {
  return getConfig() !== null;
}

export function getCursorRuntime(): CursorRuntime {
  const requested = (process.env.CURSOR_RUNTIME?.trim() || "cloud") as CursorRuntime;
  return resolveRuntime(requested);
}

function log(callbacks: CursorRunCallbacks | undefined, message: string, level: RunLogEntry["level"] = "info") {
  return callbacks?.onLog?.({
    ts: new Date().toISOString(),
    level,
    message,
  });
}

/**
 * Run a one-shot Cursor agent prompt. Server-only — never import in client components.
 * Does not write files; returns assistant text for output parsing.
 */
export async function runCursorAgentPrompt(
  prompt: string,
  callbacks?: CursorRunCallbacks
): Promise<CursorRunResult> {
  const config = getConfig();
  if (!config) {
    throw new Error("CURSOR_API_KEY is not configured");
  }

  if (config.runtime === "cloud" && !config.cloudRepo) {
    throw new Error("CURSOR_CLOUD_REPO is required for cloud runtime");
  }

  await log(callbacks, `Cursor SDK: creating ${config.runtime} agent (model: ${config.model})`);

  const agent = await Agent.create({
    apiKey: config.apiKey,
    model: { id: config.model },
    name: "music-factory-agent",
    cloud:
      config.runtime === "cloud"
        ? {
            repos: [{ url: config.cloudRepo! }],
            skipReviewerRequest: true,
          }
        : undefined,
    local:
      config.runtime === "local"
        ? {
            cwd: process.cwd(),
            settingSources: [],
          }
        : undefined,
  });

  try {
    const run = await agent.send(prompt);
    await log(callbacks, `Cursor run started: ${run.id} (agent: ${run.agentId})`);

    let streamedChars = 0;
    for await (const event of run.stream()) {
      if (event.type !== "assistant") continue;
      for (const block of event.message.content) {
        if (block.type !== "text") continue;
        streamedChars += block.text.length;
        if (streamedChars <= 500 || streamedChars % 2000 < block.text.length) {
          await log(callbacks, `Streaming response… (${streamedChars} chars)`);
        }
      }
    }

    const result = await run.wait();

    if (result.status === "error") {
      throw new Error(`Cursor run failed: ${result.id}`);
    }

    const rawText = result.result ?? "";
    await log(callbacks, `Cursor run finished (${rawText.length} chars)`);

    return {
      rawText,
      cursorAgentId: run.agentId,
      cursorRunId: run.id,
    };
  } catch (err) {
    if (err instanceof CursorAgentError) {
      await log(
        callbacks,
        `Cursor startup error: ${err.message} (retryable=${err.isRetryable})`,
        "error"
      );
    }
    throw err;
  } finally {
    agent.close();
  }
}
