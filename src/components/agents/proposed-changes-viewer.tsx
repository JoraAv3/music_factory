"use client";

import { useState } from "react";
import type { FileChange } from "@/lib/agents/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ProposedChangesViewerProps = {
  changes: FileChange[];
  selectedPaths?: string[];
  onSelectionChange?: (paths: string[]) => void;
  selectable?: boolean;
  className?: string;
};

type ViewMode = "side-by-side" | "diff";

function DiffBlock({
  previous,
  next,
  diff,
  mode,
}: {
  previous?: string;
  next: string;
  diff?: string;
  mode: ViewMode;
}) {
  if (mode === "diff" && diff) {
    return (
      <div>
        <p className="mb-1 text-xs font-medium text-muted-foreground">Diff</p>
        <pre className="max-h-80 overflow-auto rounded-md border border-border bg-muted/40 p-3 font-mono text-xs whitespace-pre-wrap">
          {diff}
        </pre>
      </div>
    );
  }

  return (
    <div className="grid gap-2 md:grid-cols-2">
      <div>
        <p className="mb-1 text-xs font-medium text-muted-foreground">Previous</p>
        <pre className="max-h-80 overflow-auto rounded-md border border-border bg-muted/40 p-3 text-xs whitespace-pre-wrap">
          {previous ?? "(new file)"}
        </pre>
      </div>
      <div>
        <p className="mb-1 text-xs font-medium text-muted-foreground">Proposed</p>
        <pre className="max-h-80 overflow-auto rounded-md border border-primary/30 bg-primary/5 p-3 text-xs whitespace-pre-wrap">
          {next}
        </pre>
      </div>
    </div>
  );
}

export function ProposedChangesViewer({
  changes,
  selectedPaths,
  onSelectionChange,
  selectable = false,
  className,
}: ProposedChangesViewerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>("diff");
  const selected = selectedPaths ?? changes.map((c) => c.path);

  if (changes.length === 0) {
    return <p className="text-sm text-muted-foreground">No proposed changes</p>;
  }

  const active = changes[activeIndex] ?? changes[0];

  function togglePath(path: string) {
    if (!onSelectionChange) return;
    if (selected.includes(path)) {
      onSelectionChange(selected.filter((p) => p !== path));
    } else {
      onSelectionChange([...selected, path]);
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-md border border-border p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("diff")}
            className={cn(
              "rounded px-2 py-0.5 text-xs",
              viewMode === "diff" ? "bg-primary/10 text-primary" : "text-muted-foreground"
            )}
          >
            Diff
          </button>
          <button
            type="button"
            onClick={() => setViewMode("side-by-side")}
            className={cn(
              "rounded px-2 py-0.5 text-xs",
              viewMode === "side-by-side" ? "bg-primary/10 text-primary" : "text-muted-foreground"
            )}
          >
            Side by side
          </button>
        </div>
        {active.status ? (
          <Badge variant="outline">{active.status}</Badge>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        {changes.map((change, i) => (
          <button
            key={change.id ?? change.path}
            type="button"
            onClick={() => setActiveIndex(i)}
            className={cn(
              "inline-flex items-center gap-2 rounded-md border px-2 py-1 text-xs transition-colors",
              activeIndex === i ? "border-primary bg-primary/10" : "border-border hover:bg-accent"
            )}
          >
            {selectable ? (
              <input
                type="checkbox"
                checked={selected.includes(change.path)}
                onChange={() => togglePath(change.path)}
                onClick={(e) => e.stopPropagation()}
                className="rounded"
              />
            ) : null}
            <span className="font-mono">{change.path}</span>
            <Badge variant="outline">{change.action}</Badge>
          </button>
        ))}
      </div>
      <DiffBlock
        previous={active.previousContent}
        next={active.newContent}
        diff={active.diff}
        mode={viewMode}
      />
    </div>
  );
}
