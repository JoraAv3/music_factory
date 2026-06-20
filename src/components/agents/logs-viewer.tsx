import type { RunLogEntry } from "@/lib/agents/types";
import { cn } from "@/lib/utils";

type LogsViewerProps = {
  logs: RunLogEntry[];
  className?: string;
};

const levelStyles: Record<RunLogEntry["level"], string> = {
  info: "text-foreground",
  warn: "text-amber-600 dark:text-amber-400",
  error: "text-red-600 dark:text-red-400",
};

export function LogsViewer({ logs, className }: LogsViewerProps) {
  if (logs.length === 0) {
    return <p className="text-sm text-muted-foreground">No logs</p>;
  }

  return (
    <div className={cn("rounded-lg border border-border bg-muted/30 font-mono text-xs", className)}>
      <ul className="max-h-80 divide-y divide-border overflow-y-auto">
        {logs.map((entry, i) => (
          <li key={`${entry.ts}-${i}`} className="flex gap-3 px-3 py-2">
            <time className="shrink-0 text-muted-foreground">
              {new Date(entry.ts).toLocaleTimeString()}
            </time>
            <span className={cn("uppercase", levelStyles[entry.level])}>[{entry.level}]</span>
            <span className={levelStyles[entry.level]}>{entry.message}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
