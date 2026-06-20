# Deploy Music Factory to Vercel

Руководство по деплою **music-factory** на Vercel с **Supabase (PostgreSQL)**.

## Архитектура на production

| Компонент | Решение |
|-----------|---------|
| Frontend + API | Vercel (Next.js 15) |
| Database | Supabase PostgreSQL |
| Agent runs | Cursor SDK **cloud only** |
| Approved changes | **Только PostgreSQL** (`ContentDraft`) — без записи на диск |
| Markdown контент | Читается из git repo at build/runtime (read-only) |

> Vercel serverless filesystem **эфемерен**. Файлы проекта не изменяются на production.

---

## 1. Создать Supabase проект

1. [supabase.com](https://supabase.com) → **New project**
2. Запишите пароль БД
3. **Project Settings → Database**:
   - **Connection string → URI** (direct, port `5432`) → `DIRECT_URL`
   - **Connection pooling → Transaction mode** (port `6543`) → `DATABASE_URL`

Пример:

```bash
DATABASE_URL="postgresql://postgres.[ref]:[PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[ref]:[PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:5432/postgres"
```

---

## 2. Подключить GitHub репозиторий к Vercel

1. [vercel.com/new](https://vercel.com/new) → Import `music-factory`
2. **Framework Preset:** Next.js
3. **Root Directory:** `music-factory` (если monorepo)
4. Build command берётся из `vercel.json`: `node scripts/vercel-build.mjs`

---

## 3. Environment Variables (Vercel)

**Settings → Environment Variables** — добавить для **Production** (и Preview при необходимости):

| Variable | Required | Example / Notes |
|----------|----------|-----------------|
| `DATABASE_URL` | ✅ | Supabase pooler URL (6543) |
| `DIRECT_URL` | ✅ | Supabase direct URL (5432) — для migrations |
| `CURSOR_API_KEY` | ✅ | [Cursor Dashboard → Integrations](https://cursor.com/dashboard/integrations) |
| `CURSOR_CLOUD_REPO` | ✅ | `https://github.com/owner/music-factory` |
| `CURSOR_DEFAULT_MODEL` | ⬜ | `composer-2.5` (default) |
| `CURSOR_RUNTIME` | ⬜ | `cloud` (forced on Vercel anyway) |
| `CONTENT_MAX_READ_BYTES` | ⬜ | `512000` |
| `NODE_ENV` | auto | Vercel sets `production` |

**Никогда не добавляйте как `NEXT_PUBLIC_`:**
`CURSOR_API_KEY`, `DATABASE_URL`, `DIRECT_URL`

---

## 4. Deploy

```bash
# Локально (опционально)
git push origin main
```

Vercel автоматически:

1. `npm install` → `postinstall` → `prisma generate` (PostgreSQL schema на Vercel)
2. `node scripts/vercel-build.mjs`:
   - `prisma generate --schema=prisma/schema.postgresql.prisma`
   - `prisma migrate deploy`
   - `next build`

---

## 5. Миграции (вручную)

Миграции запускаются **на build** через `prisma migrate deploy`.

Для ручного запуска (локально с production DB):

```bash
export DATABASE_URL="postgresql://..."
export DIRECT_URL="postgresql://..."

npm run prisma:migrate
```

Создать новую миграцию (dev):

```bash
npm run db:migrate:pg -- --name your_migration_name
```

---

## 6. Seed (первый deploy)

Seed **не** запускается автоматически на Vercel. После первого deploy:

```bash
# Локально с production env
export DATABASE_URL="postgresql://..."
export DIRECT_URL="postgresql://..."

npm run prisma:seed
```

Seed создаёт: org `music-factory`, project `armenian-reggae`, 5 agents, demo runs.

---

## 7. Vercel Password Protection (MVP auth)

1. Vercel Dashboard → **Project → Settings → Deployment Protection**
2. Enable **Password Protection** для Production
3. Задайте пароль команде

Полная auth — Phase 7+.

---

## 8. Проверка после deploy

### Smoke checklist

- [ ] `https://your-app.vercel.app/ru` — Dashboard загружается
- [ ] `/ru/projects` — проект `armenian-reggae` (из seed или FS)
- [ ] `/ru/agents/music-producer` — форма Run
- [ ] Run agent → status `RUNNING` → polling → `AWAITING_APPROVAL`
- [ ] Approve → `ContentDraft` status `APPROVED` в Supabase Table Editor
- [ ] **Файлы в repo не изменились** (только DB)

### API check

```bash
curl -s https://your-app.vercel.app/api/agents | jq '.agents | length'
curl -s https://your-app.vercel.app/api/agent-runs | jq '.runs | length'
```

### Supabase

Table Editor → проверить таблицы: `AgentRun`, `ContentDraft`, `Project`, `Agent`.

---

## 9. Локальная разработка vs Production

| | Local | Vercel |
|---|-------|--------|
| Database | SQLite `prisma/dev.db` | Supabase PostgreSQL |
| Prisma schema | `prisma/schema.prisma` | `prisma/schema.postgresql.prisma` |
| Cursor runtime | `cloud` or `local` | **cloud only** |
| Mock agent (no API key) | ✅ allowed | ❌ blocked |
| File writes on approve | ❌ never (DB only) | ❌ never (DB only) |

### Local commands

```bash
cp .env.example .env
npx prisma db push          # SQLite
npm run prisma:seed
npm run dev
```

### Production scripts

```bash
npm run prisma:generate   # auto-detects schema
npm run prisma:migrate    # PostgreSQL migrate deploy
npm run prisma:seed       # after first deploy
npm run build             # local next build (Vercel uses vercel-build.mjs)
npm run lint
```

---

## 10. Troubleshooting

| Problem | Fix |
|---------|-----|
| Build fails on `migrate deploy` | Check `DATABASE_URL` + `DIRECT_URL` in Vercel env |
| `CURSOR_API_KEY is required` | Add key in Vercel env, redeploy |
| `CURSOR_CLOUD_REPO is required` | Add GitHub URL connected to Cursor |
| Agent timeout | Cloud run can take 1–5 min; route maxDuration=300s |
| Prisma client mismatch | Redeploy; `postinstall` regenerates for PostgreSQL on Vercel |

---

## Остановка перед Phase 7

Следующий этап: GitHub API commits для approved changes, полная auth, export drafts.
