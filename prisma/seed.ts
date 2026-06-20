import { PrismaClient } from "../src/generated/prisma";
import { computeLineDiff } from "../src/lib/agents/diff";
import fs from "fs/promises";
import path from "path";

const prisma = new PrismaClient();

const AGENT_IDS = [
  "music-producer",
  "lyrics-writer",
  "content-strategist",
  "video-director",
  "market-research",
] as const;

async function loadAgentConfig(id: string) {
  const filePath = path.join(process.cwd(), "config", "agents", `${id}.json`);
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw) as {
    id: string;
    name: string;
    description: string;
    role: string;
    status: string;
    sortOrder?: number;
    specPath?: string;
  };
}

async function main() {
  console.log("Seeding database…");

  const org = await prisma.organization.upsert({
    where: { slug: "music-factory" },
    update: {},
    create: { name: "Music Factory", slug: "music-factory" },
  });

  const project = await prisma.project.upsert({
    where: { orgId_slug: { orgId: org.id, slug: "armenian-reggae" } },
    update: {
      name: "Armenian Reggae",
      brandName: "Sevan Sun",
      genre: "armenian reggae / dancehall",
      status: "ACTIVE",
      contentPath: "projects/armenian-reggae",
    },
    create: {
      orgId: org.id,
      slug: "armenian-reggae",
      name: "Armenian Reggae",
      brandName: "Sevan Sun",
      genre: "armenian reggae / dancehall",
      status: "ACTIVE",
      contentPath: "projects/armenian-reggae",
      metadata: { firstTrack: "Luys" },
    },
  });

  for (const agentId of AGENT_IDS) {
    const config = await loadAgentConfig(agentId);
    await prisma.agent.upsert({
      where: { id: agentId },
      update: {
        name: config.name,
        description: config.description,
        role: config.role,
        configPath: `config/agents/${agentId}.json`,
        specPath: config.specPath ?? `agents/${agentId}.md`,
        isEnabled: config.status === "enabled",
        sortOrder: config.sortOrder ?? 0,
      },
      create: {
        id: agentId,
        name: config.name,
        description: config.description,
        role: config.role,
        configPath: `config/agents/${agentId}.json`,
        specPath: config.specPath ?? `agents/${agentId}.md`,
        isEnabled: config.status === "enabled",
        sortOrder: config.sortOrder ?? 0,
      },
    });
  }

  // Demo run 1 — APPROVED (no pending drafts)
  const run1 = await prisma.agentRun.upsert({
    where: { id: "seed_run_001" },
    update: {},
    create: {
      id: "seed_run_001",
      agentId: "lyrics-writer",
      projectId: project.id,
      status: "APPROVED",
      input: { brief: "Luys chorus hook", hook: "Լույս միացիր", language: "hy" },
      output: { summary: "Generated Luys chorus hook and Shorts fragment", proposedChanges: [] },
      logs: [
        { ts: "2026-06-18T10:00:00.000Z", level: "info", message: "Run seeded" },
        { ts: "2026-06-18T10:04:32.000Z", level: "info", message: "Approved (seed)" },
      ],
      startedAt: new Date("2026-06-18T10:00:00.000Z"),
      completedAt: new Date("2026-06-18T10:04:32.000Z"),
    },
  });

  await prisma.contentDraft.upsert({
    where: { id: "seed_draft_001" },
    update: {},
    create: {
      id: "seed_draft_001",
      agentRunId: run1.id,
      projectId: project.id,
      path: "projects/armenian-reggae/lyrics.md",
      action: "update",
      previousContent: "# Lyrics — Track #1",
      newContent: "# Lyrics — Luys (seed approved draft)",
      diff: computeLineDiff("# Lyrics — Track #1", "# Lyrics — Luys (seed approved draft)"),
      status: "APPROVED",
    },
  });

  // Demo run 2 — AWAITING_APPROVAL with pending draft
  const run2 = await prisma.agentRun.upsert({
    where: { id: "seed_run_002" },
    update: {},
    create: {
      id: "seed_run_002",
      agentId: "music-producer",
      projectId: project.id,
      status: "AWAITING_APPROVAL",
      input: { brief: "Track #2 Sevan", genre: "armenian reggae", bpm: 95 },
      output: {
        summary: "Proposed suno-prompt.md update for Track #2 Sevan",
        proposedChanges: [],
      },
      logs: [
        { ts: "2026-06-19T14:30:05.000Z", level: "info", message: "Loading context files" },
        { ts: "2026-06-19T14:35:18.000Z", level: "info", message: "Awaiting approval" },
      ],
      startedAt: new Date("2026-06-19T14:30:00.000Z"),
      completedAt: new Date("2026-06-19T14:35:18.000Z"),
    },
  });

  const prev = "# Suno Prompt — Track #1 «Luys»";
  const next = "# Suno Prompt — Track #2 Sevan\n\n> Mock proposed change (seed)";
  await prisma.contentDraft.upsert({
    where: { id: "seed_draft_002" },
    update: {},
    create: {
      id: "seed_draft_002",
      agentRunId: run2.id,
      projectId: project.id,
      path: "projects/armenian-reggae/suno-prompt.md",
      action: "update",
      previousContent: prev,
      newContent: next,
      diff: computeLineDiff(prev, next),
      status: "PENDING",
    },
  });

  console.log("Seed complete:", { org: org.slug, project: project.slug, agents: AGENT_IDS.length });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
