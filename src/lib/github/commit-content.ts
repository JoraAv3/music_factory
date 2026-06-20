import "server-only";

import { loadAgentConfig, resolveAgentPaths } from "@/lib/agents/registry";
import {
  assertAllowedChangeAction,
  assertCommitPath,
  PathGuardError,
} from "@/lib/markdown/path-guard";
import {
  createMultiFileCommit,
  isGitHubAdminCommitsEnabled,
  isGitHubCommitOnApproveEnabled,
} from "./client";

export type ApprovedDraftForCommit = {
  id: string;
  path: string;
  action: string;
  newContent: string;
};

export type CommitApprovedResult =
  | { ok: true; commitSha: string; commitUrl: string }
  | { ok: false; error: string };

function validateDraftForCommit(
  draft: ApprovedDraftForCommit,
  allowedWritePaths: string[]
): { path: string; content: string } {
  assertAllowedChangeAction(draft.action);
  const path = assertCommitPath(draft.path, allowedWritePaths, {
    allowAdminPaths: isGitHubAdminCommitsEnabled(),
  });
  return { path, content: draft.newContent };
}

export function shouldCommitOnApprove(): boolean {
  return isGitHubCommitOnApproveEnabled();
}

/**
 * Commit approved drafts to GitHub. Only called after drafts are APPROVED in DB.
 * On failure, caller should keep APPROVED status and store commitError.
 */
export async function commitApprovedDrafts(params: {
  drafts: ApprovedDraftForCommit[];
  agentId: string;
  projectSlug?: string | null;
  runId: string;
}): Promise<CommitApprovedResult> {
  if (!shouldCommitOnApprove()) {
    return { ok: false, error: "GitHub commit on approve is disabled" };
  }

  const agent = await loadAgentConfig(params.agentId);
  if (!agent) {
    return { ok: false, error: `Agent not found: ${params.agentId}` };
  }

  const allowedWritePaths = resolveAgentPaths(
    agent.writePaths,
    params.projectSlug ?? undefined
  );

  const files: { path: string; content: string }[] = [];

  try {
    for (const draft of params.drafts) {
      files.push(validateDraftForCommit(draft, allowedWritePaths));
    }
  } catch (err) {
    const message =
      err instanceof PathGuardError
        ? err.message
        : err instanceof Error
          ? err.message
          : "Path validation failed";
    return { ok: false, error: message };
  }

  const message = `music-factory: approve run ${params.runId} (${agent.name})`;

  try {
    const commit = await createMultiFileCommit({ message, files });
    return { ok: true, commitSha: commit.sha, commitUrl: commit.htmlUrl };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "GitHub commit failed",
    };
  }
}
