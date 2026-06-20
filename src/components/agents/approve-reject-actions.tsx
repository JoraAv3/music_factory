"use client";

import { Button } from "@/components/ui/button";

type ApproveRejectActionsProps = {
  runId: string;
  proposedChanges: { path: string }[];
  disabled?: boolean;
  loading?: "approve" | "reject" | null;
  error?: string | null;
  onApprove: () => void;
  onReject: () => void;
};

export function ApproveRejectActions({
  proposedChanges,
  disabled,
  loading,
  error,
  onApprove,
  onReject,
}: ApproveRejectActionsProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button onClick={onApprove} disabled={disabled || loading !== null}>
          {loading === "approve" ? "Approving…" : "Approve"}
        </Button>
        <Button variant="outline" onClick={onReject} disabled={disabled || loading !== null}>
          {loading === "reject" ? "Rejecting…" : "Reject all"}
        </Button>
      </div>
      {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
      <p className="text-xs text-muted-foreground">
        {proposedChanges.length} change(s) — status only, no file writes (Phase 2).
      </p>
    </div>
  );
}
