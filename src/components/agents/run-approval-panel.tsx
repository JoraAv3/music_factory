"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { ProposedChangesViewer } from "./proposed-changes-viewer";
import { ApproveRejectActions } from "./approve-reject-actions";
import type { FileChange } from "@/lib/agents/types";

type RunApprovalPanelProps = {
  runId: string;
  proposedChanges: FileChange[];
};

export function RunApprovalPanel({ runId, proposedChanges }: RunApprovalPanelProps) {
  const router = useRouter();
  const [selectedPaths, setSelectedPaths] = useState<string[]>(
    proposedChanges.map((c) => c.path)
  );
  const [loading, setLoading] = useState<"approve" | "reject" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleApprove() {
    setLoading("approve");
    setError(null);
    try {
      const res = await fetch(`/api/agent-runs/${runId}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ changePaths: selectedPaths }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Approve failed");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Approve failed");
    } finally {
      setLoading(null);
    }
  }

  async function handleReject() {
    setLoading("reject");
    setError(null);
    try {
      const res = await fetch(`/api/agent-runs/${runId}/reject`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Reject failed");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reject failed");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="space-y-4">
      <ProposedChangesViewer
        changes={proposedChanges}
        selectedPaths={selectedPaths}
        onSelectionChange={setSelectedPaths}
        selectable
      />
      <ApproveRejectActions
        runId={runId}
        proposedChanges={proposedChanges}
        disabled={loading !== null}
        onApprove={handleApprove}
        onReject={handleReject}
        loading={loading}
        error={error}
      />
    </div>
  );
}
