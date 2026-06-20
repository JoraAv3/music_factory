# Система поиска трендов — music-factory

> Еженедельный ритуал: 45–60 мин. Результат: 3–5 записей в `trends-log.md`, 0–1 тренд → музыкальный проект.
> Шаблон анализа: `knowledge/trend-analysis-template.md`

---

## Обзор системы

```
ИСТОЧНИКИ (45 мин) → ФИЛЬТР (15 мин) → SCORING (10 мин) → РЕШЕНИЕ (5 мин) → ПРОЕКТ (3–5 дней)
```

| Этап | Выход | Файл |
|------|-------|------|
| Сбор | 10–15 сырых сигналов | — |
| Фильтр | 3–5 кандидатов | trend-analysis-template |
| Scoring | 1–2 actionable | trends-log.md |
| Проект | Track + 3 videos | PROMPTS/lyrics.txt, WORKFLOW |

---

## 1. Источники для анализа

### Tier 1 — ежедневно / при каждом research (15 мин)

| Источник | URL / где | Что смотреть | Сигнал роста |
|----------|-----------|--------------|--------------|
| **TikTok Creative Center** | ads.tiktok.com/business/creativecenter | Trending Songs, Trending Hashtags | Sound в топе 7 дней, растущая кривая uses |
| **TikTok FYP (ручной)** | For You Page, 10 мин scroll | Форматы, повторяющиеся sounds | Один sound в 3+ роликах за сессию |
| **TikTok Search** | `#armeniantrap` `#armenianmusic` `#trap` | Sort by relevance + date | Рост views у новых постов |
| **YouTube Trending** | youtube.com/feed/trending | Music category, filter region AM/RU/US | Новые армянские релизы в топе |

### Tier 2 — еженедельно (20 мин)

| Источник | Что смотреть | Сигнал |
|----------|--------------|--------|
| **TokChart / Chartmetric** | TikTok sound charts, velocity | Sound climbing rank 7 days |
| **Spotify Search** | «armenian», «armenian trap», New Releases | Playlist adds, release frequency |
| **Spotify Editorial** | New Music Friday, RapCaviar (adjacent) | Жанровые смежные тренды |
| **YouTube Search** | «armenian music 2026», sort by upload date | SEO titles that repeat |
| **Instagram Reels** | `#armenianmusic`, Explore | Cross-platform confirmation |
| **Competitors (5–10)** | `knowledge/competitors.md` | Что выстрелило за 7 дней |

### Tier 3 — раз в 2 недели (10 мин)

| Источник | Что смотреть |
|----------|--------------|
| **Google Trends** | «armenian music», «armenian trap», «AI music» |
| **Reddit** | r/trap, r/TikTokMusic, diaspora communities |
| **Telegram** | Armenian music channels (если есть доступ) |
| **DistroKid / industry blogs** | Platform policy, format shifts |

### Tier 4 — контекст (не для chase, для понимания)

| Источник | Зачем |
|----------|-------|
| Billboard / Luminate reports | Macro music industry |
| Spotify Newsroom | AI remix, policy changes |
| OpusClip / creator blogs | Short-form format shifts |

---

## 2. Как определять растущие тренды

### 2.1. Четыре типа сигналов

| Тип | Описание | Пример |
|-----|----------|--------|
| **Sound** | Аудио растёт в uses | New trap beat, remix, sped-up version |
| **Format** | Визуальный шаблон копируется | POV text, glitch edit, AI cinematic |
| **Topic** | Тема в captions/comments | Diaspora, 3am, «never give up» |
| **Genre** | Жанр набирает в niche | Armenian trap Shorts растут |

### 2.2. Индикаторы роста (checklist)

Отметь «да» — чем больше, тем сильнее сигнал:

- [ ] Видишь **3+ ролика** с одним sound/format за 1 scroll-сессию
- [ ] Sound **поднимается** в Creative Center 3+ дней подряд
- [ ] **Мелкие creators** (1K–50K) получают непропорционально высокие views
- [ ] Формат **легко воспроизвести** за < 4 часов
- [ ] Есть **пробел** для армянского / diaspora twist
- [ ] Trend **cross-platform** (TikTok + Reels + Shorts)
- [ ] Комментарии: «what song», «need this on Spotify», «repeat»
- [ ] Lifecycle **Phase 1–2** (см. ниже)

### 2.3. Lifecycle тренда (TikTok 2026)

```
Phase 0: Emergence     — 1–2 creators, < 100K uses
Phase 1: Early growth  — 5–20 creators, растущие views     ← OPTIMAL ENTRY
Phase 2: Peak growth   — mass adoption, FYP saturation     ← STILL OK (niche twist)
Phase 3: Saturation    — everyone doing it, declining CTR  ← CAUTION
Phase 4: Decline       — «cringe», ironic usage            ← SKIP
```

**Как определить phase:**
1. Search sound name → sort by date
2. Если 80% top videos за последние 3 дня → Phase 2–3
3. Если top videos spread over 2 weeks with growing daily count → Phase 1
4. If meme/mockery videos dominate → Phase 4

### 2.4. Velocity score (быстрая оценка)

Запиши для каждого кандидата (1–5):

| Метрика | 1 | 3 | 5 |
|---------|---|---|---|
| **Uses growth** (sound) | Flat | +20%/week | +50%/week |
| **Format copies** | 1–2 | 5–10 | 20+ |
| **Cross-platform** | TikTok only | +1 platform | 3 platforms |
| **Niche fit** (armenian) | None | Adaptable | Native |
| **Production speed** | > 1 week | 3–5 days | 1–2 days |

**Velocity ≥ 18** → заполни полный `trend-analysis-template.md`
**Velocity 12–17** → watchlist в trends-log
**Velocity < 12** → skip

---

## 3. Временный хайп vs долгосрочный тренд

### Матрица решений

| Признак | 🎈 Хайп (1–14 дней) | 📈 Долгосрочный (месяцы+) |
|---------|---------------------|---------------------------|
| **Привязка** | Один meme, celebrity moment, news | Жанр, эмоция, формат |
| **Копируемость** | Только с exact context | Адаптируется к нишам |
| **Sound lifecycle** | Spike → cliff за 5–7 дней | Plateau или slow growth |
| **Audience** | General FYP | Community / genre fans |
| **Repeatability** | Одноразовый joke | 10+ variations possible |
| **Spotify signal** | No streaming lift | Search volume grows |
| **Year-over-year** | New this week | Same format last season too |

### Правило 72 часов

Перед инвестицией full track:
1. **MVP test** — 15 sec clip + lyric overlay за 2 часа
2. Публикуй → смотри retention через 72 часа
3. Retention > 60% → full project
4. Retention < 50% → хайp, skip full track

### Что делать с каждым типом

| Тип | Действие | Ресурс |
|-----|----------|--------|
| **Хайп Phase 1–2** | Quick remix / trend video на existing track | 2–4 hr |
| **Хайп Phase 3+** | Skip или ironic/meta version | 0 |
| **Долгосрочный genre** | Full track + content system | 3–5 days |
| **Долгосрочный format** | Adopt format for all releases | Permanent |
| **Seasonal** (summer reggae) | Prepare 4–6 weeks ahead | Batch |

### Red flags — это хайп, не trend

- Привязан к одному viral video (>10M) без copies
- Title/content only works with specific celebrity name
- Comments mostly «what is this» without «I need this song»
- Sound uses declining 3 days in a row
- Requires expensive production to replicate
- Off-brand for music-factory (comedy skit without music hook)

### Green flags — долгосрочный потенциал

- Format works across 3+ niches (fitness, beauty, music, POV)
- Same emotional theme in top comments across videos
- Spotify/search autocomplete suggests growing queries
- Competitors in niche adopting similar approach
- You can imagine 10 track variations on same pattern

---

## 4. Как превращать тренд в музыкальный проект

### Pipeline (5 шагов)

```
TREND → ANGLE → TRACK → VIDEO → RELEASE
```

### Шаг 1: Trend → Angle (15 мин)

Ответь на 3 вопроса:
1. **Что именно trending?** (sound / format / topic / genre)
2. **Какой наш twist?** (armenian hook, diaspora POV, AI visual)
3. **Какой probel у конкурентов?** (нет Shorts, слабый hook, no Spotify)

**Angle formula:**
```
[Trend format] + [Armenian/diaspora element] + [Our sonic brand]
```
Пример: `Glitch edit (trend) + Armenian trap hook (niche) + AI cinematic (USP)`

### Шаг 2: Angle → Track brief (20 мин)

| Поле | Заполнить |
|------|-----------|
| Название (working) | Hook phrase |
| Жанр | Из MARKET_RESEARCH score |
| Hook (1 фраза) | ≤ 8 слов |
| Эмоция | 1 word |
| Shorts fragment | Timestamp / lyrics |
| Suno/Udio | suno.md vs udio.md |
| Deadline | 3 days max for trend; 7 for long-term |

→ Запиши в `PROMPTS/lyrics.txt`

### Шаг 3: Track production (1–3 hr)

1. Suno prompt из `knowledge/suno.md` (или Udio beat + Suno vocal)
2. 2 генерации → выбор по припеву
3. Shorts cut 15/30/60 sec
4. Master -14 LUFS

### Шаг 4: Video (2–4 hr)

Выбери pattern из `knowledge/viral-patterns.md`:

| Trend type | Video pattern |
|------------|---------------|
| Sound trend | Earworm + Text-first |
| Format trend (glitch) | Drop-first + Glitch |
| Topic trend (POV) | Emotional + POV |
| Genre trend | AI cinematic |

**Minimum:** 3 versions (A/B/C) — см. `knowledge/tiktok.md`

### Шаг 5: Release cycle (7 days)

| Day | Action |
|-----|--------|
| D-1 | 3 videos ready |
| D0 | Spotify + TikTok A + Shorts + Reels |
| D+1 | TikTok B (different hook) |
| D+2 | YouTube C + SEO title |
| D+3 | Analytics → scale or kill |
| D+7 | Log in trends-log + trend-analysis archive |

### Decision gates

| Gate | Pass | Fail |
|------|------|------|
| Trend velocity ≥ 18 | Continue | Watchlist only |
| Phase 1–2 | Full project | MVP only or skip |
| Angle unique | Produce | Rework angle |
| MVP 72h retention > 60% | Full release | Archive |
| Post-release retention > 60% | Scale format | One-off, don't repeat |

---

## 5. Еженедельный ритуал (45–60 мин)

### Понедельник — Trend Research Day

| Мин | Действие |
|-----|----------|
| 0–15 | Tier 1 sources (TikTok CC, FYP, search) |
| 15–30 | Tier 2 (Spotify, YouTube, competitors) |
| 30–40 | Score 3–5 candidates (velocity) |
| 40–50 | Fill trend-analysis-template for top 1–2 |
| 50–60 | Update trends-log + decide this week's project |

### Output checklist

- [ ] 3+ entries in trends-log (raw signals)
- [ ] 1 full trend-analysis (if velocity ≥ 18)
- [ ] 1 decision: project / MVP / watchlist / skip
- [ ] Update «Active trends» table in trends-log
- [ ] If project: trigger PROMPTS/cursor-task.txt or lyrics.txt

---

## 6. Связь с файлами проекта

| Задача | Файл |
|--------|------|
| Система (этот документ) | `knowledge/trend-research-system.md` |
| Шаблон анализа | `knowledge/trend-analysis-template.md` |
| Журнал трендов | `knowledge/trends-log.md` |
| Viral patterns | `knowledge/viral-patterns.md` |
| Ниши | `MARKET_RESEARCH.md` |
| Suno prompts | `knowledge/suno.md` |
| TikTok publish | `knowledge/tiktok.md` |
| Shorts SEO | `knowledge/youtube-shorts.md` |
| Full workflow | `docs/WORKFLOW.md` |
| 30-day plan | `docs/30-DAY-PLAN.md` |

---

## 7. Быстрая справка

```
Sources: TikTok CC → FYP → competitors → Spotify/YouTube (weekly)
Growth: 3+ copies, Phase 1-2, cross-platform, niche gap
Hype vs trend: meme=skip, format/genre=adopt, MVP 72h test
Project: Angle → lyrics.txt → Suno → 3 videos → 7-day release
Score: Velocity ≥18 = full analysis, ≥60% retention = scale
```
