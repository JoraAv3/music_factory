import type { AgentRunStatus } from "./agents/types";
import type { ProjectStatus } from "./mock-data";

const statusColors: Record<string, string> = {
  DRAFT: "bg-zinc-500/15 text-zinc-600 dark:text-zinc-400",
  ACTIVE: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  PAUSED: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  ARCHIVED: "bg-zinc-500/15 text-zinc-500",
  PENDING: "bg-zinc-500/15 text-zinc-600 dark:text-zinc-400",
  RUNNING: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
  AWAITING_APPROVAL: "bg-violet-500/15 text-violet-700 dark:text-violet-400",
  NEEDS_REVIEW: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  APPROVED: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  REJECTED: "bg-red-500/15 text-red-700 dark:text-red-400",
  FAILED: "bg-red-500/15 text-red-700 dark:text-red-400",
  CANCELLED: "bg-zinc-500/15 text-zinc-500",
};

export function getStatusClass(status: ProjectStatus | AgentRunStatus | string): string {
  return statusColors[status] ?? "bg-zinc-500/15 text-zinc-600";
}
