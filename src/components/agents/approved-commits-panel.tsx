import type { ContentDraftRecord, FileChange } from "@/lib/agents/types";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

type ApprovedCommitsPanelProps = {
  drafts: ContentDraftRecord[] | FileChange[];
  labels: {
    title: string;
    committed: string;
    notCommitted: string;
    commitFailed: string;
    viewCommit: string;
  };
};

export function ApprovedCommitsPanel({ drafts, labels }: ApprovedCommitsPanelProps) {
  const approved = drafts.filter((d) => d.status === "APPROVED" || !d.status);

  if (approved.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium">{labels.title}</h3>
      <ul className="space-y-2">
        {approved.map((draft) => {
          const path = draft.path;
          const commitUrl = draft.commitUrl;
          const commitSha = draft.commitSha;
          const commitError = draft.commitError;

          return (
            <li
              key={draft.id ?? path}
              className="flex flex-wrap items-center gap-2 rounded-md border border-border px-3 py-2 text-sm"
            >
              <code className="text-xs">{path}</code>
              {commitUrl ? (
                <>
                  <Badge variant="default">{labels.committed}</Badge>
                  <a
                    href={commitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    {labels.viewCommit}
                    {commitSha ? ` (${commitSha.slice(0, 7)})` : null}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </>
              ) : commitError ? (
                <>
                  <Badge variant="outline">{labels.commitFailed}</Badge>
                  <span className="text-xs text-amber-700 dark:text-amber-400">
                    {commitError}
                  </span>
                </>
              ) : (
                <Badge variant="outline">{labels.notCommitted}</Badge>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
