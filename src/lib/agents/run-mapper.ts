import type {
  AgentRun as PrismaAgentRun,
  Agent,
  ContentDraft,
  Project,
  ContentDraftStatus,
  AgentRunStatus,
} from "@/generated/prisma";
import type {
  AgentRunListItem,
  AgentRunRecord,
  AgentRunStatus as RunStatus,
  ContentDraftRecord,
  FileChange,
  RunLogEntry,
} from "./types";

type RunWithRelations = PrismaAgentRun & {
  agent: Agent;
  project: Project | null;
  contentDrafts: ContentDraft[];
};

function toIso(d: Date | null | undefined): string | null {
  return d ? d.toISOString() : null;
}

function parseLogs(raw: unknown): RunLogEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw as RunLogEntry[];
}

export function draftToFileChange(draft: ContentDraft): FileChange {
  return {
    id: draft.id,
    path: draft.path,
    action: draft.action as "create" | "update",
    previousContent: draft.previousContent ?? undefined,
    newContent: draft.newContent,
    diff: draft.diff ?? undefined,
    status: draft.status as ContentDraftRecord["status"],
    commitSha: draft.commitSha,
    commitUrl: draft.commitUrl,
    commitError: draft.commitError,
  };
}

export function mapContentDraft(draft: ContentDraft): ContentDraftRecord {
  return {
    id: draft.id,
    agentRunId: draft.agentRunId,
    projectId: draft.projectId,
    path: draft.path,
    action: draft.action as "create" | "update",
    previousContent: draft.previousContent,
    newContent: draft.newContent,
    diff: draft.diff,
    status: draft.status as ContentDraftRecord["status"],
    commitSha: draft.commitSha,
    commitUrl: draft.commitUrl,
    commitError: draft.commitError,
    createdAt: draft.createdAt.toISOString(),
    updatedAt: draft.updatedAt.toISOString(),
  };
}

export function mapAgentRun(run: RunWithRelations): AgentRunRecord {
  const logs = parseLogs(run.logs);
  const output = run.output as AgentRunRecord["output"];
  const pendingDrafts = run.contentDrafts.filter((d) => d.status === "PENDING");
  const approvedDrafts = run.contentDrafts.filter((d) => d.status === "APPROVED");

  const proposedChanges = pendingDrafts.map(draftToFileChange);
  const approvedChanges =
    approvedDrafts.length > 0 ? approvedDrafts.map(draftToFileChange) : null;

  return {
    id: run.id,
    agentId: run.agentId,
    agentName: run.agent.name,
    projectId: run.projectId,
    projectSlug: run.project?.slug ?? null,
    projectName: run.project?.name ?? null,
    status: run.status as RunStatus,
    input: run.input as Record<string, unknown>,
    output,
    logs,
    contentDrafts: run.contentDrafts.map(mapContentDraft),
    proposedChanges,
    approvedChanges,
    errorMessage: run.errorMessage,
    startedAt: toIso(run.startedAt),
    completedAt: toIso(run.completedAt),
    createdAt: run.createdAt.toISOString(),
    updatedAt: run.updatedAt.toISOString(),
  };
}

export function toListItem(run: AgentRunRecord): AgentRunListItem {
  const summary = run.output?.summary ?? run.errorMessage ?? "—";
  let durationSec: number | null = null;
  if (run.startedAt && run.completedAt) {
    durationSec = Math.round(
      (new Date(run.completedAt).getTime() - new Date(run.startedAt).getTime()) / 1000
    );
  }
  return {
    id: run.id,
    agentId: run.agentId,
    agentName: run.agentName,
    projectSlug: run.projectSlug,
    projectName: run.projectName,
    status: run.status,
    summary,
    startedAt: run.startedAt,
    completedAt: run.completedAt,
    createdAt: run.createdAt,
    durationSec,
  };
}

export const runInclude = {
  agent: true,
  project: true,
  contentDrafts: { orderBy: { createdAt: "asc" as const } },
} as const;

export type { AgentRunStatus, ContentDraftStatus };
