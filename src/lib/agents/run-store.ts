import { prisma } from "@/lib/db";
import { Prisma } from "@/generated/prisma";
import { computeLineDiff } from "./diff";
import { mapAgentRun, runInclude, toListItem } from "./run-mapper";
import {
  commitApprovedDrafts,
  shouldCommitOnApprove,
} from "@/lib/github/commit-content";
import type {
  AgentRunListItem,
  AgentRunRecord,
  AgentRunStatus,
  ApproveRunInput,
  FileChange,
  RunLogEntry,
  StartRunInput,
} from "./types";

async function findProjectIdBySlug(slug?: string): Promise<string | null> {
  if (!slug) return null;
  const project = await prisma.project.findFirst({ where: { slug } });
  return project?.id ?? null;
}

async function fetchRun(id: string): Promise<AgentRunRecord | null> {
  const run = await prisma.agentRun.findUnique({
    where: { id },
    include: runInclude,
  });
  return run ? mapAgentRun(run) : null;
}

export async function listAgentRuns(filters?: {
  agentId?: string;
  projectSlug?: string;
  status?: AgentRunStatus;
}): Promise<AgentRunListItem[]> {
  let projectId: string | undefined;
  if (filters?.projectSlug) {
    const pid = await findProjectIdBySlug(filters.projectSlug);
    if (!pid) return [];
    projectId = pid;
  }

  const runs = await prisma.agentRun.findMany({
    where: {
      agentId: filters?.agentId,
      projectId,
      status: filters?.status,
    },
    include: runInclude,
    orderBy: { createdAt: "desc" },
  });

  return runs.map((r) => toListItem(mapAgentRun(r)));
}

export async function getAgentRun(id: string): Promise<AgentRunRecord | null> {
  return fetchRun(id);
}

export async function createAgentRun(params: {
  agentId: string;
  agentName: string;
  projectSlug?: string;
  input: Record<string, unknown>;
}): Promise<AgentRunRecord> {
  const projectId = await findProjectIdBySlug(params.projectSlug);
  const logs: RunLogEntry[] = [
    { ts: new Date().toISOString(), level: "info", message: "Run created" },
  ];

  const run = await prisma.agentRun.create({
    data: {
      agentId: params.agentId,
      projectId,
      status: "PENDING",
      input: params.input as Prisma.InputJsonValue,
      logs: logs as Prisma.InputJsonValue,
    },
    include: runInclude,
  });

  return mapAgentRun(run);
}

async function syncContentDrafts(
  agentRunId: string,
  projectId: string | null,
  changes: FileChange[]
): Promise<void> {
  await prisma.contentDraft.deleteMany({
    where: { agentRunId, status: "PENDING" },
  });

  if (changes.length === 0) return;

  await prisma.contentDraft.createMany({
    data: changes.map((change) => ({
      agentRunId,
      projectId,
      path: change.path,
      action: change.action,
      previousContent: change.previousContent ?? null,
      newContent: change.newContent,
      diff: computeLineDiff(change.previousContent, change.newContent),
      status: "PENDING" as const,
    })),
  });
}

export async function patchAgentRun(
  id: string,
  patch: {
    status?: AgentRunStatus;
    logsAppend?: RunLogEntry[];
    cursorAgentId?: string;
    cursorRunId?: string;
    output?: AgentRunRecord["output"];
    errorMessage?: string | null;
    startedAt?: string;
    completedAt?: string;
    proposedChanges?: FileChange[];
  }
): Promise<AgentRunRecord> {
  const existing = await prisma.agentRun.findUnique({ where: { id } });
  if (!existing) throw new Error(`Run not found: ${id}`);

  const logs = parseLogs(existing.logs);
  if (patch.logsAppend?.length) {
    logs.push(...patch.logsAppend);
  }

  await prisma.agentRun.update({
    where: { id },
    data: {
      status: patch.status,
      output: patch.output !== undefined ? (patch.output as Prisma.InputJsonValue) : undefined,
      logs: logs as Prisma.InputJsonValue,
      errorMessage: patch.errorMessage,
      cursorAgentId: patch.cursorAgentId,
      cursorRunId: patch.cursorRunId,
      startedAt: patch.startedAt ? new Date(patch.startedAt) : undefined,
      completedAt: patch.completedAt ? new Date(patch.completedAt) : undefined,
    },
  });

  if (patch.proposedChanges?.length && patch.status === "AWAITING_APPROVAL") {
    await syncContentDrafts(id, existing.projectId, patch.proposedChanges);
  }

  const updated = await fetchRun(id);
  if (!updated) throw new Error(`Run not found after patch: ${id}`);
  return updated;
}

export async function saveAgentRun(run: AgentRunRecord): Promise<AgentRunRecord> {
  const logs = run.logs as RunLogEntry[];

  await prisma.agentRun.update({
    where: { id: run.id },
    data: {
      status: run.status,
      output: (run.output ?? undefined) as Prisma.InputJsonValue | undefined,
      logs: logs as Prisma.InputJsonValue,
      errorMessage: run.errorMessage,
      startedAt: run.startedAt ? new Date(run.startedAt) : null,
      completedAt: run.completedAt ? new Date(run.completedAt) : null,
    },
  });

  if (run.proposedChanges.length > 0 && run.status === "AWAITING_APPROVAL") {
    await syncContentDrafts(run.id, run.projectId, run.proposedChanges);
  }

  const updated = await fetchRun(run.id);
  if (!updated) throw new Error(`Run not found after save: ${run.id}`);
  return updated;
}

export async function approveAgentRun(
  id: string,
  input: ApproveRunInput = {}
): Promise<AgentRunRecord | null> {
  const run = await prisma.agentRun.findUnique({
    where: { id },
    include: { contentDrafts: true, project: true, agent: true },
  });
  if (!run) return null;
  if (run.status !== "AWAITING_APPROVAL") {
    throw new Error(`Cannot approve run in status ${run.status}`);
  }

  const pending = run.contentDrafts.filter((d) => d.status === "PENDING");
  const toApprove =
    input.changePaths && input.changePaths.length > 0
      ? pending.filter((d) => input.changePaths!.includes(d.path))
      : pending;
  const toReject = pending.filter((d) => !toApprove.some((a) => a.id === d.id));

  const ts = new Date().toISOString();
  const logs = parseLogs(run.logs);
  logs.push({
    ts,
    level: "info",
    message: `Approved ${toApprove.length} draft(s) — stored in DB`,
  });

  await prisma.$transaction(async (tx) => {
    for (const d of toApprove) {
      await tx.contentDraft.update({ where: { id: d.id }, data: { status: "APPROVED" } });
    }
    for (const d of toReject) {
      await tx.contentDraft.update({ where: { id: d.id }, data: { status: "REJECTED" } });
    }
    await tx.agentRun.update({ where: { id }, data: { status: "APPROVED", logs } });
  });

  if (toApprove.length > 0 && shouldCommitOnApprove()) {
    const commitResult = await commitApprovedDrafts({
      drafts: toApprove.map((d) => ({
        id: d.id,
        path: d.path,
        action: d.action,
        newContent: d.newContent,
      })),
      agentId: run.agentId,
      projectSlug: run.project?.slug ?? null,
      runId: id,
    });

    const commitLogs = parseLogs(
      (await prisma.agentRun.findUnique({ where: { id }, select: { logs: true } }))?.logs
    );

    if (commitResult.ok) {
      commitLogs.push({
        ts: new Date().toISOString(),
        level: "info",
        message: `GitHub commit ${commitResult.commitSha.slice(0, 7)} — ${commitResult.commitUrl}`,
      });
      await prisma.$transaction([
        ...toApprove.map((d) =>
          prisma.contentDraft.update({
            where: { id: d.id },
            data: {
              commitSha: commitResult.commitSha,
              commitUrl: commitResult.commitUrl,
              commitError: null,
            },
          })
        ),
        prisma.agentRun.update({
          where: { id },
          data: { logs: commitLogs as Prisma.InputJsonValue },
        }),
      ]);
    } else {
      commitLogs.push({
        ts: new Date().toISOString(),
        level: "warn",
        message: `GitHub commit failed (drafts remain APPROVED): ${commitResult.error}`,
      });
      await prisma.$transaction([
        ...toApprove.map((d) =>
          prisma.contentDraft.update({
            where: { id: d.id },
            data: { commitError: commitResult.error },
          })
        ),
        prisma.agentRun.update({
          where: { id },
          data: { logs: commitLogs as Prisma.InputJsonValue },
        }),
      ]);
    }
  } else if (toApprove.length > 0) {
    logs.push({
      ts: new Date().toISOString(),
      level: "info",
      message: "GitHub commit skipped (GITHUB_COMMIT_ON_APPROVE not enabled)",
    });
    await prisma.agentRun.update({
      where: { id },
      data: { logs: logs as Prisma.InputJsonValue },
    });
  }

  return fetchRun(id);
}

export async function rejectAgentRun(id: string): Promise<AgentRunRecord | null> {
  const run = await prisma.agentRun.findUnique({ where: { id } });
  if (!run) return null;
  if (run.status !== "AWAITING_APPROVAL") {
    throw new Error(`Cannot reject run in status ${run.status}`);
  }

  const ts = new Date().toISOString();
  const logs = parseLogs(run.logs);
  logs.push({ ts, level: "info", message: "Run rejected — drafts marked REJECTED" });

  await prisma.$transaction([
    prisma.contentDraft.updateMany({
      where: { agentRunId: id, status: "PENDING" },
      data: { status: "REJECTED" },
    }),
    prisma.agentRun.update({
      where: { id },
      data: { status: "REJECTED", logs },
    }),
  ]);

  return fetchRun(id);
}

function parseLogs(raw: unknown): RunLogEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw as RunLogEntry[];
}

export async function loadPreviousContent(filePath: string): Promise<string | undefined> {
  const { readMarkdownFile } = await import("@/lib/markdown/server");
  const content = await readMarkdownFile(filePath);
  return content ?? undefined;
}

export type { StartRunInput, FileChange, RunLogEntry };
