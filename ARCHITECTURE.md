# music-factory — Architecture Document

> **Status:** Draft for approval — no code yet  
> **Version:** 1.0  
> **Date:** 2026-06-20  
> **Type:** Internal AI Agent Platform for music, video, content & audience growth

---

## Executive Summary

**music-factory** evolves from a markdown knowledge repo into a **single Next.js 15+ application** deployable on **Vercel**. Frontend (dashboard) and backend (API Route Handlers, Server Actions, Cursor SDK) live in one codebase.

**Core loop:**

```
User → Dashboard → Run Agent → Cursor SDK (server) → Proposed Changes → Approve/Reject → Git/Markdown + PostgreSQL
```

**Non-negotiables:**

- Cursor SDK (`@cursor/sdk`) — **server-only** (Route Handlers, Server Actions, `lib/agents/cursor-client.ts`)
- No file mutations without user **Approve**
- All runs persisted in **Agent Runs**
- Existing markdown remains readable in UI and as agent context

---

## 1. General Architecture

```mermaid
flowchart TB
    subgraph Client["Browser — Client Components"]
        UI[Dashboard UI]
        Theme[next-themes]
        I18n[next-intl]
    end

    subgraph NextServer["Next.js 15 — Server"]
        RSC[React Server Components]
        SA[Server Actions]
        RH[Route Handlers /app/api/*]
        ACS[Agent Orchestration Service]
        CCS[Cursor Client — @cursor/sdk]
        FS[Content File Service]
        APS[Approval Service]
    end

    subgraph Data["Data Layer"]
        PG[(PostgreSQL / Supabase)]
        MD[(Markdown Files — git)]
        Cache[(Optional: Vercel KV)]
    end

    subgraph External["External"]
        CursorAPI[Cursor Cloud Agent API]
        Vercel[Vercel Platform]
    end

    UI --> RSC
    UI --> SA
    SA --> ACS
    RH --> ACS
    ACS --> CCS
    CCS --> CursorAPI
    ACS --> FS
    FS --> MD
    ACS --> PG
    APS --> FS
    APS --> PG
    RSC --> PG
    RSC --> FS
```

### Layer responsibilities

| Layer | Responsibility |
|-------|----------------|
| **Presentation** | Dashboard, markdown viewer, agent UI, approval diff UI |
| **Application** | Agent runs, projects CRUD, calendar, analytics entry |
| **Agent Orchestration** | Load config, build prompt, invoke SDK, parse output, stage changes |
| **Content** | Read/write markdown with path guards, index generation |
| **Persistence** | PostgreSQL for runs, projects metadata, analytics, approvals |
| **Integration** | Cursor SDK cloud agents (Vercel-compatible) |

### Deployment model

Single repo `music-factory/` = Next.js app root + content directories co-located:

```
music-factory/
├── app/              ← Next.js App Router
├── src/              ← lib, components, types
├── prisma/
├── agents/           ← agent .md specs (existing) + config JSON
├── knowledge/
├── projects/
├── docs/
├── PROMPTS/
└── …guides at root
```

Vercel deploys the whole repo; `CONTENT_ROOT` = project root.

---

## 2. File Tree (target structure)

```
music-factory/
├── ARCHITECTURE.md                 ← this file
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .env.example
├── vercel.json                     ← optional: cron, rewrites
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── messages/                       ← UI i18n
│   ├── en.json
│   ├── ru.json
│   └── hy.json
│
├── public/
│   └── fonts/                      ← Noto Sans Armenian
│
├── app/
│   ├── layout.tsx                  ← root (minimal)
│   ├── globals.css
│   │
│   ├── [locale]/
│   │   ├── layout.tsx              ← i18n + theme providers
│   │   │
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx          ← AppShell: Sidebar + Header
│   │   │   ├── page.tsx            ← Dashboard
│   │   │   │
│   │   │   ├── projects/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/
│   │   │   │       ├── page.tsx    ← Project Detail
│   │   │   │       ├── lyrics/
│   │   │   │       ├── prompts/
│   │   │   │       ├── calendar/
│   │   │   │       └── analytics/
│   │   │   │
│   │   │   ├── agents/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx    ← Agent Detail + Run form
│   │   │   │
│   │   │   ├── agent-runs/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [runId]/
│   │   │   │       └── page.tsx    ← Logs + Approve/Reject
│   │   │   │
│   │   │   ├── knowledge/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [...path]/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── trends/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/page.tsx
│   │   │   │
│   │   │   ├── calendar/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── analytics/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   │
│   │   └── api/                    ← NOT under [locale] — use /app/api
│   │
│   └── api/
│       ├── agents/
│       │   ├── route.ts            ← GET list, POST create config
│       │   └── [id]/
│       │       ├── route.ts
│       │       └── run/
│       │           └── route.ts    ← POST trigger run
│       ├── agent-runs/
│       │   ├── route.ts
│       │   └── [runId]/
│       │       ├── route.ts
│       │       ├── approve/route.ts
│       │       └── reject/route.ts
│       ├── projects/
│       │   ├── route.ts
│       │   └── [slug]/route.ts
│       ├── markdown/
│       │   ├── route.ts            ← list tree
│       │   └── [...path]/route.ts  ← read content
│       ├── analytics/
│       │   └── route.ts
│       └── webhooks/
│           └── cursor/route.ts     ← optional: async run completion
│
├── src/
│   ├── components/
│   │   ├── layout/                 ← Sidebar, Header, MobileNav
│   │   ├── ui/                     ← shadcn
│   │   ├── markdown/               ← Viewer, TOC, DiffViewer
│   │   ├── agents/                 ← AgentCard, RunForm, LogsViewer
│   │   ├── projects/
│   │   ├── analytics/
│   │   └── approval/               ← ProposedChangesPanel
│   │
│   ├── lib/
│   │   ├── agents/
│   │   │   ├── cursor-client.ts    ← ONLY place for @cursor/sdk
│   │   │   ├── orchestrator.ts
│   │   │   ├── registry.ts         ← 10 agent configs
│   │   │   ├── prompt-builder.ts
│   │   │   └── output-parser.ts
│   │   ├── content/
│   │   │   ├── reader.ts
│   │   │   ├── writer.ts           ← approval-gated only
│   │   │   ├── indexer.ts
│   │   │   └── path-guard.ts       ← allowlist paths
│   │   ├── db/
│   │   │   └── prisma.ts
│   │   ├── i18n/
│   │   │   ├── config.ts
│   │   │   └── request.ts
│   │   └── approval/
│   │       └── apply-changes.ts
│   │
│   ├── types/
│   │   ├── agent.ts
│   │   ├── project.ts
│   │   ├── content.ts
│   │   └── analytics.ts
│   │
│   └── server/
│       └── actions/                ← Server Actions (no SDK in client)
│           ├── agents.ts
│           ├── approvals.ts
│           └── projects.ts
│
├── config/
│   └── agents/                     ← JSON agent configs (canonical)
│       ├── market-research.json
│       ├── music-producer.json
│       └── …
│
├── agents/                         ← existing agent .md (human-readable specs)
├── knowledge/
├── projects/
│   └── [slug]/
│       ├── concept.md
│       ├── lyrics.md
│       ├── suno-prompt.md
│       ├── video-prompt.md
│       ├── publish-plan.md
│       └── analytics.md
├── analytics/                      ← global analytics snapshots
├── trends/                         ← symlink or move from knowledge/analyses
├── PROMPTS/
├── docs/
└── …root guides (RULES.md, etc.)
```

### Project folder convention (normalized)

Each musical project under `projects/[slug]/`:

| File | Purpose |
|------|---------|
| `concept.md` | Brand, genre, mood, BPM |
| `lyrics.md` | Full lyrics |
| `suno-prompt.md` | Suno Style + Lyrics export |
| `video-prompt.md` | Shot list, Runway/Kling prompts |
| `publish-plan.md` | 7/14/30 day plan |
| `analytics.md` | Per-project KPI notes |
| `PROJECT.md` | Legacy — migrated or aliased to concept.md |

Existing `projects/armenian-reggae/` maps to this schema gradually.

---

## 3. Database Schema (Prisma / PostgreSQL)

```prisma
// Conceptual schema — implement after approval

model Organization {
  id        String   @id @default(cuid())
  name      String
  slug      String   @unique
  projects  Project[]
  createdAt DateTime @default(now())
}

model Project {
  id          String   @id @default(cuid())
  orgId       String
  org         Organization @relation(fields: [orgId], references: [id])
  slug        String
  name        String
  status      ProjectStatus @default(DRAFT)
  genre       String?
  brandName   String?          // e.g. Sevan Sun
  metadata    Json?            // flexible: colors, BPM, etc.
  contentPath String           // projects/armenian-reggae
  agentRuns   AgentRun[]
  analytics   AnalyticsSnapshot[]
  calendarEvents CalendarEvent[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@unique([orgId, slug])
  @@index([status])
}

enum ProjectStatus {
  DRAFT
  ACTIVE
  PAUSED
  ARCHIVED
}

model Agent {
  id          String   @id          // e.g. music-producer
  name        String
  description String
  configPath  String               // config/agents/music-producer.json
  specPath    String?              // agents/music-producer.md
  isEnabled   Boolean  @default(true)
  sortOrder   Int      @default(0)
  runs        AgentRun[]
}

model AgentRun {
  id               String   @id @default(cuid())
  agentId          String
  agent            Agent    @relation(fields: [agentId], references: [id])
  projectId        String?
  project          Project? @relation(fields: [projectId], references: [id])
  status           AgentRunStatus @default(PENDING)
  input            Json                 // user prompt + context params
  output           Json?                // structured agent response
  logs             Json?                // stream events, timestamps
  proposedChanges  Json?                // FileChange[]
  approvedChanges  Json?                // subset applied
  cursorRunId      String?              // external Cursor run id
  cursorAgentId    String?
  errorMessage     String?
  startedAt        DateTime?
  completedAt      DateTime?
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  @@index([agentId, createdAt])
  @@index([projectId, createdAt])
  @@index([status])
}

enum AgentRunStatus {
  PENDING
  RUNNING
  AWAITING_APPROVAL
  APPROVED
  REJECTED
  FAILED
  CANCELLED
}

model FileChange {
  // Stored inside proposedChanges JSON, documented here:
  // path: string
  // action: 'create' | 'update'
  // previousContent?: string
  // newContent: string
  // diff?: string
}

model AnalyticsSnapshot {
  id         String   @id @default(cuid())
  projectId  String?
  project    Project? @relation(fields: [projectId], references: [id])
  platform   Platform
  metricDate DateTime @db.Date
  metrics    Json     // views, retention, saves, streams, etc.
  source     String   @default("manual") // manual | api
  createdAt  DateTime @default(now())

  @@index([projectId, metricDate])
}

enum Platform {
  TIKTOK
  YOUTUBE
  INSTAGRAM
  SPOTIFY
}

model CalendarEvent {
  id          String   @id @default(cuid())
  projectId   String
  project     Project  @relation(fields: [projectId], references: [id])
  title       String
  eventType   String   // release | post | research | analytics
  platform    Platform?
  scheduledAt DateTime
  status      String   @default("planned")
  metadata    Json?
  createdAt   DateTime @default(now())

  @@index([projectId, scheduledAt])
}

model UserSettings {
  id        String @id @default(cuid())
  userId    String @unique   // Phase 2 auth
  locale    String @default("ru")
  theme     String @default("system")
  preferences Json?
}
```

### Scale notes (1000+ projects)

- Paginate `Project` list with cursor pagination
- `AgentRun` partitioned by `createdAt` or archived after 90 days
- Full-text search: PostgreSQL `tsvector` on `output` + content index table
- Optional `ContentIndex` table mirroring markdown paths for fast tree API

---

## 4. Agent Config Schema

Each agent: `config/agents/{id}.json` + optional spec `agents/{id}.md`.

```json
{
  "$schema": "../agent-config.schema.json",
  "id": "music-producer",
  "version": "1.0.0",
  "name": {
    "en": "Music Producer Agent",
    "ru": "Агент Music Producer",
    "hy": "Music Producer գործակալ"
  },
  "description": {
    "en": "Creates track concept, structure, Suno/Udio prompts",
    "ru": "Создаёт концепцию трека, структуру, Suno/Udio промпты",
    "hy": "Ստեղծում է տrekի կoncepcia, Suno/Udio prompt-ներ"
  },
  "model": {
    "id": "composer-2.5",
    "fallback": "claude-4.6-sonnet-medium-thinking"
  },
  "runtime": {
    "mode": "cloud",
    "timeoutMs": 300000,
    "maxTokens": 8192
  },
  "permissions": {
    "readPaths": [
      "MUSIC_GUIDE.md",
      "knowledge/suno.md",
      "knowledge/udio.md",
      "projects/{projectSlug}/concept.md",
      "projects/{projectSlug}/lyrics.md",
      "RULES.md"
    ],
    "writePaths": [
      "projects/{projectSlug}/concept.md",
      "projects/{projectSlug}/suno-prompt.md",
      "projects/{projectSlug}/songs/**"
    ],
    "denyActions": ["delete", "shell", "env", "package.json"]
  },
  "systemPromptTemplate": "agents/music-producer.md",
  "outputSchema": {
    "type": "object",
    "required": ["summary", "proposedChanges"],
    "properties": {
      "summary": { "type": "string" },
      "trackConcept": { "type": "object" },
      "sunoPrompt": { "type": "object" },
      "udioPrompt": { "type": "object" },
      "proposedChanges": {
        "type": "array",
        "items": { "$ref": "#/definitions/FileChange" }
      },
      "risks": { "type": "array" },
      "nextActions": { "type": "array" }
    }
  },
  "ui": {
    "icon": "music",
    "color": "amber",
    "inputFields": [
      { "name": "brief", "type": "textarea", "required": true },
      { "name": "genre", "type": "select", "options": ["trap", "reggae", "emotional"] },
      { "name": "bpm", "type": "number" }
    ]
  }
}
```

### Agent registry summary

| ID | Name | Read (key) | Write (after approval) |
|----|------|------------|------------------------|
| `market-research` | Market Research | MARKET_RESEARCH, knowledge/tiktok, competitors, trends | MARKET_RESEARCH, competitors, trends/, analytics |
| `music-producer` | Music Producer | MUSIC_GUIDE, suno, udio, concept, lyrics | concept, suno-prompt, songs/ |
| `lyrics-writer` | Lyrics Writer | lyrics.txt, concept, MUSIC_GUIDE | lyrics.md |
| `video-director` | Video Director | VIDEO_GUIDE, viral-patterns, concept, lyrics, video-prompt | video-prompt, videos/ |
| `content-strategist` | Content Strategist | CONTENT_STRATEGY, tiktok, shorts, spotify, publish-plan | CONTENT_STRATEGY, publish-plan, analytics |
| `prompt-engineer` | Prompt Engineer | PROMPTS/, suno, udio, guides | PROMPTS/, suno-prompt, video-prompt |
| `analytics` | Analytics Agent | analytics/, publish-plan | analytics/, CONTENT_STRATEGY |
| `project-manager` | Project Manager | projects/, WORKFLOW | projects/, WORKFLOW |
| `brand-strategist` | Brand Strategist | MARKET_RESEARCH, CONTENT_STRATEGY, concept, competitors | MARKET_RESEARCH, CONTENT_STRATEGY, concept |
| `spotify-growth` | Spotify Growth | knowledge/spotify, concept, lyrics, publish-plan | publish-plan, analytics |

All agents inherit global rules from `RULES.md` injected into system prompt.

---

## 5. API Endpoints

### Agents

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/agents` | List all agents + enabled status |
| `GET` | `/api/agents/[id]` | Agent config + spec metadata |
| `POST` | `/api/agents/[id]/run` | Start agent run (body: `{ projectId?, input }`) |

### Agent Runs

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/agent-runs` | List runs (filter: agentId, projectId, status) |
| `GET` | `/api/agent-runs/[runId]` | Run detail + logs + proposedChanges |
| `POST` | `/api/agent-runs/[runId]/approve` | Apply approved file changes |
| `POST` | `/api/agent-runs/[runId]/reject` | Mark rejected, discard changes |
| `DELETE` | `/api/agent-runs/[runId]` | Cancel if RUNNING (soft cancel) |

### Projects

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/projects` | List projects (paginated) |
| `POST` | `/api/projects` | Create project + scaffold folders |
| `GET` | `/api/projects/[slug]` | Project detail + file index |
| `PATCH` | `/api/projects/[slug]` | Update metadata/status |
| `GET` | `/api/projects/[slug]/files` | List project markdown files |

### Markdown / Content

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/markdown` | Content tree (roots: knowledge, agents, projects, docs) |
| `GET` | `/api/markdown/[...path]` | Read file (returns `{ meta, content, html }`) |
| `POST` | `/api/markdown/[...path]` | **Blocked** — only via approval flow |

### Analytics

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/analytics` | Aggregated KPI (query: projectId, range) |
| `POST` | `/api/analytics` | Manual snapshot entry |
| `GET` | `/api/analytics/[projectId]` | Project-specific series |

### Response conventions

```typescript
// Success
{ ok: true, data: T }

// Error
{ ok: false, error: { code: string, message: string } }
```

---

## 6. UI Pages

| Page | Route | Key components |
|------|-------|----------------|
| **Dashboard** | `/[locale]` | KPI cards, active projects, today's calendar, recent runs, quick agent launch |
| **Projects** | `/[locale]/projects` | Project cards/table, status filters, create project |
| **Project Detail** | `/[locale]/projects/[slug]` | Tabs: Overview, Lyrics, Prompts, Video, Calendar, Analytics, Runs |
| **Agents** | `/[locale]/agents` | 10 agent cards, last run status, enable/disable |
| **Agent Detail** | `/[locale]/agents/[id]` | Spec viewer, input form, run button, history |
| **Agent Runs** | `/[locale]/agent-runs` | Table: agent, project, status, date, duration |
| **Run Detail** | `/[locale]/agent-runs/[runId]` | Logs stream, output JSON, **ProposedChanges diff**, Approve/Reject |
| **Knowledge Base** | `/[locale]/knowledge` | File tree + markdown viewer |
| **Knowledge Doc** | `/[locale]/knowledge/[...path]` | TOC, breadcrumb, edit link (future) |
| **Trends** | `/[locale]/trends` | Watchlist, analyses list, new analysis CTA |
| **Content Calendar** | `/[locale]/calendar` | Month/week grid, filter by project |
| **Analytics** | `/[locale]/analytics` | Charts, manual entry form, per-platform tabs |
| **Settings** | `/[locale]/settings` | Theme, locale, Cursor model defaults, content paths |

### AppShell layout

```
┌──────────────────────────────────────────────────────────────┐
│ Header: Breadcrumb · Search · Lang · Theme · User           │
├────────────┬─────────────────────────────────────────────────┤
│ Sidebar    │  Main content                                   │
│            │                                                 │
│ Dashboard  │                                                 │
│ Projects   │                                                 │
│ Agents     │                                                 │
│ Agent Runs │                                                 │
│ Knowledge  │                                                 │
│ Trends     │                                                 │
│ Calendar   │                                                 │
│ Analytics  │                                                 │
│ Settings   │                                                 │
└────────────┴─────────────────────────────────────────────────┘
```

### UI stack

- **shadcn/ui** + Radix — components
- **Tailwind CSS** — styling
- **next-themes** — light / dark / system
- **next-intl** — ru / hy / en
- **react-markdown** + remark-gfm — knowledge viewer
- **react-diff-viewer** or similar — approval diffs
- **@tanstack/react-table** — runs, analytics tables
- **cmdk** — ⌘K global search (projects, docs, agents)

---

## 7. Agent Run Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Dashboard
    participant API as POST /api/agents/[id]/run
    participant ORCH as Orchestrator
    participant DB as PostgreSQL
    participant SDK as cursor-client.ts
    participant CUR as Cursor Cloud Agent
    participant FS as Content Service

    U->>UI: Fill form + Run Agent
    UI->>API: { projectId, input }
    API->>DB: Create AgentRun (PENDING)
    API->>ORCH: startRun(runId)
    ORCH->>DB: status = RUNNING
    ORCH->>FS: read allowlisted context files
    ORCH->>SDK: Agent.create + send(prompt)
    SDK->>CUR: Cloud agent with repo context
    CUR-->>SDK: stream events
    SDK-->>ORCH: logs + final output
    ORCH->>ORCH: parse output → proposedChanges
    ORCH->>DB: output, logs, proposedChanges, AWAITING_APPROVAL
    UI->>U: Show run complete + diff preview

    alt User Approves
        U->>UI: Approve (select changes)
        UI->>API: POST /agent-runs/[id]/approve
        API->>FS: write only approved paths (path-guard)
        API->>DB: status = APPROVED, approvedChanges
        API->>FS: optional git commit hook (future)
    else User Rejects
        U->>UI: Reject
        UI->>API: POST /agent-runs/[id]/reject
        API->>DB: status = REJECTED
    end
```

### Status flow

```
PENDING → RUNNING → AWAITING_APPROVAL → APPROVED | REJECTED
                  ↘ FAILED
                  ↘ CANCELLED
```

### Approval UI requirements

1. Side-by-side diff per file (`previousContent` vs `newContent`)
2. Checkbox per file change (partial approve)
3. Path badge showing target file
4. Warning if path outside agent `writePaths`
5. **Approve** / **Reject all** buttons
6. Immutable audit: `approvedChanges` stored forever

### Cursor SDK integration (server-only)

```typescript
// src/lib/agents/cursor-client.ts — ONLY import @cursor/sdk here

// Pattern: Agent.create + agent.send + run.stream()
// Runtime: CLOUD on Vercel (local cwd not suitable for serverless)
// Model: composer-2.5 or configured per agent
```

**Prompt assembly:**

1. Load `RULES.md` + agent spec `.md`
2. Inject read-files content (truncated if > context limit)
3. Append structured output JSON schema instruction
4. Append user `input` from form
5. Explicit: «Return proposedChanges array; do not write files directly»

---

## 8. Vercel Deployment

### Architecture on Vercel

| Component | Vercel service |
|-----------|----------------|
| Next.js app | Vercel Serverless / Node runtime |
| PostgreSQL | **Supabase** or **Vercel Postgres** |
| Long agent runs | Cursor **Cloud** agents (not local SDK on lambda) |
| Optional cache | Vercel KV (run status polling) |
| Cron | Vercel Cron → reindex markdown, cleanup old runs |
| Files | Git repo deployed with app; writes persist via git commit (Phase 2) or Supabase Storage |

### Critical Vercel constraints

| Constraint | Solution |
|------------|----------|
| Serverless timeout (max 300s Pro) | Cursor cloud agent async; poll run status |
| Ephemeral filesystem | Don't rely on local writes persisting — commit to git via GitHub API or store drafts in DB until approve |
| SDK local runtime | Use **cloud** runtime only on Vercel |
| Large markdown repo | RSC + cache content index at build |

### Recommended `vercel.json`

```json
{
  "functions": {
    "app/api/agents/[id]/run/route.ts": { "maxDuration": 300 }
  },
  "crons": [
    { "path": "/api/cron/reindex", "schedule": "0 */6 * * *" }
  ]
}
```

### Deploy flow

```
git push → Vercel build → prisma migrate deploy → seed agents → production
```

### File persistence strategy (important)

**Phase 1 (MVP):** Approved changes write to filesystem in dev; on Vercel production, write to DB `ContentDraft` table + manual export OR GitHub API commit.

**Phase 2:** GitHub App integration — approve triggers PR or direct commit to repo.

---

## 9. Environment Variables

```bash
# .env.example

# App
NEXT_PUBLIC_APP_URL=https://music-factory.vercel.app
NODE_ENV=production

# Database (Supabase or Vercel Postgres)
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...          # Prisma migrate

# Cursor SDK — SERVER ONLY, never NEXT_PUBLIC_
CURSOR_API_KEY=...
CURSOR_DEFAULT_MODEL=composer-2.5
CURSOR_RUNTIME=cloud                 # cloud | local (local dev only)
CURSOR_CLOUD_REPO=...                # GitHub repo URL for cloud agent

# Content
CONTENT_ROOT=./                       # repo root
CONTENT_MAX_READ_BYTES=512000        # per file context limit

# Optional: GitHub commit on approve
GITHUB_TOKEN=...
GITHUB_REPO=owner/music-factory

# Optional: Supabase
NEXT_PUBLIC_SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...        # server only

# Optional: Vercel KV (run polling)
KV_REST_API_URL=...
KV_REST_API_TOKEN=...

# Auth (Phase 2)
# AUTH_SECRET=...
```

**Never expose:** `CURSOR_API_KEY`, `DATABASE_URL`, `GITHUB_TOKEN`, `SUPABASE_SERVICE_ROLE_KEY`.

---

## 10. Limitations & Risks

| Risk | Severity | Mitigation |
|------|----------|------------|
| **Vercel ephemeral FS** — approved writes lost | High | DB drafts + GitHub API commit |
| **Cursor cloud run latency** (1–5 min) | Medium | Async UI, polling, status badges |
| **Agent hallucinates file paths** | High | path-guard allowlist; reject invalid paths |
| **Overwrite without preview** | High | Mandatory AWAITING_APPROVAL state |
| **Context window overflow** | Medium | Smart truncation; summarize long docs |
| **Cost: Cursor API + Vercel + Supabase** | Medium | Rate limits per user; run quotas |
| **Single-tenant MVP → multi-tenant later** | Medium | orgId in schema from day 1 |
| **Markdown + DB drift** | Medium | Reindex job; canonical path in Project |
| **No auth in MVP** | High | Deploy behind Vercel password / IP allowlist |
| **SDK beta API changes** | Medium | Pin SDK version; adapter layer in cursor-client.ts |
| **Armenian text in diffs** | Low | Noto Sans Armenian font; UTF-8 everywhere |
| **Agent runs up to 300s timeout** | Medium | Cloud async + webhook/poll pattern |
| **Destructive agent behavior** | Critical | denyActions enforced in code, not prompt-only |

### Explicit prohibitions (enforced in code)

- ❌ Delete files
- ❌ Write without approval record
- ❌ Modify `.env`, `package.json`, `prisma/schema.prisma` without admin flag
- ❌ Shell execution from agent output
- ❌ Cursor SDK in `"use client"` components

---

## 11. First 5 Agents to Implement (MVP)

Priority based on daily studio workflow and existing content:

| Priority | Agent | Why first |
|----------|-------|-----------|
| **1** | **Music Producer** | Core value — Suno/Udio prompts; unlocks production |
| **2** | **Lyrics Writer** | Direct output to `lyrics.md`; pairs with Producer |
| **3** | **Content Strategist** | Calendar + publish-plan; daily posting workflow |
| **4** | **Video Director** | Shorts-first strategy requires video prompts |
| **5** | **Market Research** | Trends + competitors; feeds all other agents |

**Defer to Phase 2:** Prompt Engineer, Analytics, Project Manager, Brand Strategist, Spotify Growth — these enhance but aren't blocking first release cycle.

### MVP milestone definition

- [ ] Dashboard + Projects list + Project detail tabs
- [ ] Knowledge markdown viewer (all existing 31+ files)
- [ ] 5 agents runnable via API
- [ ] Agent Runs list + detail + logs
- [ ] Approve/Reject diff UI
- [ ] PostgreSQL persistence
- [ ] i18n (ru/hy/en) + theme (light/dark/system)
- [ ] Vercel deploy with Supabase

---

## Appendix A: Mapping existing files → UI

| Existing path | UI section |
|---------------|------------|
| `projects/armenian-reggae/*` | Projects → Sevan Sun |
| `agents/*.md` | Agents specs |
| `knowledge/*.md` | Knowledge Base |
| `knowledge/trends-log.md`, `analyses/` | Trends |
| `docs/30-DAY-PLAN.md`, `content-calendar-30d.md` | Calendar |
| `PROMPTS/lyrics.txt` | Project workspace / Lyrics Writer context |
| `RULES.md` | Injected into all agents |

---

## Appendix B: Server Actions vs Route Handlers

| Use case | Mechanism |
|----------|-----------|
| Trigger agent run (form) | Route Handler `POST /api/agents/[id]/run` (long running) |
| Approve/reject | Server Action `approveRun(runId, changeIds)` |
| Create project | Server Action `createProject(data)` |
| Analytics entry | Server Action `saveAnalyticsSnapshot` |
| Read markdown tree | RSC direct call `content/indexer` (no client fetch) |

---

## Appendix C: Tech libraries summary

| Library | Purpose |
|---------|---------|
| Next.js 15+ | Framework |
| TypeScript | Types |
| Tailwind CSS | Styles |
| shadcn/ui | UI components |
| next-intl | i18n |
| next-themes | Theme |
| Prisma | ORM |
| @cursor/sdk | Agent execution (server only) |
| react-markdown + remark-gfm | MD viewer |
| zod | Validation |
| date-fns | Calendar |

---

## Next step after approval

1. Scaffold Next.js in `music-factory/` root
2. Prisma schema + Supabase connection
3. Content reader + markdown API
4. Agent registry + cursor-client.ts
5. UI: AppShell + Knowledge viewer + first agent (Music Producer)

---

**Awaiting confirmation before any code is written.**

Questions for sign-off:

1. **File writes on Vercel:** GitHub API commit on approve vs DB-only drafts?
2. **Auth:** Vercel password protection for MVP or build auth now?
3. **Cursor runtime:** Cloud-only confirmed for production?
4. **Default locale:** `ru` / `hy` / `en`?
5. **Normalize** `projects/armenian-reggae/` to new file schema now or migrate gradually?
