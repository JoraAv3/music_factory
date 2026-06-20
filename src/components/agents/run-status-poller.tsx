"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "@/i18n/navigation";
import type { AgentRunStatus } from "@/lib/agents/types";

const TERMINAL: AgentRunStatus[] = [
  "AWAITING_APPROVAL",
  "NEEDS_REVIEW",
  "APPROVED",
  "REJECTED",
  "FAILED",
  "CANCELLED",
];

const POLL_MS = 2500;

type RunStatusPollerProps = {
  runId: string;
  initialStatus: AgentRunStatus;
};

export function RunStatusPoller({ runId, initialStatus }: RunStatusPollerProps) {
  const router = useRouter();
  const statusRef = useRef(initialStatus);

  useEffect(() => {
    statusRef.current = initialStatus;
  }, [initialStatus]);

  useEffect(() => {
    if (TERMINAL.includes(statusRef.current)) return;

    let cancelled = false;

    async function poll() {
      while (!cancelled) {
        await new Promise((r) => setTimeout(r, POLL_MS));
        if (cancelled) break;

        try {
          const res = await fetch(`/api/agent-runs/${runId}`);
          if (!res.ok) continue;
          const data = (await res.json()) as { run: { status: AgentRunStatus } };
          const next = data.run.status;

          if (next !== statusRef.current) {
            statusRef.current = next;
            router.refresh();
          }

          if (TERMINAL.includes(next)) break;
        } catch {
          /* retry on next interval */
        }
      }
    }

    void poll();
    return () => {
      cancelled = true;
    };
  }, [runId, router]);

  return null;
}
