import { Link } from "@/i18n/navigation";
import { StatusBadge } from "@/components/status-badge";
import type { AgentRunListItem } from "@/lib/agents/types";
import { cn } from "@/lib/utils";

type AgentRunRowProps = {
  run: AgentRunListItem;
  className?: string;
};

function formatDuration(sec: number | null): string {
  if (sec == null) return "—";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export function AgentRunRow({ run, className }: AgentRunRowProps) {
  return (
    <Link
      href={`/agent-runs/${run.id}`}
      className={cn(
        "flex flex-col gap-2 rounded-lg border border-border p-4 transition-colors hover:bg-accent/30 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{run.agentName}</span>
          <StatusBadge status={run.status} />
        </div>
        <p className="truncate text-sm text-muted-foreground">{run.summary}</p>
        {run.projectName ? (
          <p className="text-xs text-muted-foreground">Project: {run.projectName}</p>
        ) : null}
      </div>
      <div className="shrink-0 text-right text-xs text-muted-foreground">
        <div>{run.startedAt ? new Date(run.startedAt).toLocaleString() : "—"}</div>
        <div>{formatDuration(run.durationSec)}</div>
      </div>
    </Link>
  );
}
