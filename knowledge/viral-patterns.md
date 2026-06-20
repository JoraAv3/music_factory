# Viral Patterns — база знаний

> Паттерны вирусности для music-factory: что повторяется, что масштабировать, что тестировать.
> Связанные файлы: `knowledge/tiktok.md`, `knowledge/spotify.md`, `MARKET_RESEARCH.md`

---

## Как использовать этот файл

1. Перед каждым релизом — выбери **1 audio pattern** + **1 video pattern**.
2. После каждого релиза — запиши результат в `knowledge/trends-log.md`.
3. Раз в 2 недели — обнови «Active patterns» ниже по analytics.

**Правило:** паттерн > удача. Viral = repeatable format + strong hook, не случайность.

---

## Anatomy of viral music content

```
VIRAL = Hook (0-2s) × Emotion × Loop × Share trigger × Platform fit
```

| Layer | Question | Fail = scroll |
|-------|----------|---------------|
| **Audio hook** | Запоминается с 1 раза? | Generic beat |
| **Visual hook** | Первый кадр останавливает? | Slow intro |
| **Emotion** | Feel something in 5 sec? | No connection |
| **Loop** | Хочется пересмотреть? | Awkward ending |
| **Share trigger** | Есть reason to send/save? | Entertainment only |
| **Platform fit** | Format matches platform? | Wrong length/style |

---

## Audio patterns (музыка)

### Pattern A: Earworm chorus (≤ 8 words)
```
Structure: [Build 4 sec] → [Chorus hit] → [Repeat 2x in 15 sec]
Example hook: «Չեմ կանգնի, չեմ հանձնվի»
Works on: TikTok, Shorts, Spotify
Suno tags: catchy hook, simple chorus, earworm, 120-130 bpm
Success signal: sound uses (UGC) > 100
```

### Pattern B: Drop-first (no intro)
```
Structure: [808 hit at 0:00] → [Vocal hook] → [Loop point at 15 sec]
Works on: TikTok (trap), Reels
Suno tags: dark trap, 140 bpm, tiktok ready, aggressive
Success signal: 3-sec retention > 75%
```

### Pattern C: Emotional punchline
```
Structure: [Quiet 3 sec] → [One devastating line] → [Silence/pause] → [Chorus]
Works on: TikTok POV, Instagram saves
Suno tags: emotional, piano, intimate, 75-85 bpm
Success signal: save rate > 3%
```

### Pattern D: Contrast (rap verse → melodic chorus)
```
Structure: [Aggressive verse 8 sec] → [Melodic chorus switch]
Works on: TikTok, Spotify (full track)
Suno tags: melodic rap, emotional chorus, dark trap
Success signal: full track streams + short clip views
```

### Pattern E: Bilingual hook (Armenian + English/Russian)
```
Structure: [Armenian hook] + [1 English line for global reach]
Works on: TikTok global FYP, diaspora
Example: «Չեմ կանգնի / I won't stop»
Success signal: comments from non-Armenian users
```

### Pattern F: Loop trap (seamless audio loop)
```
Structure: Last bar flows into first bar (same key, no fade)
Works on: TikTok (rewatch), Reels
Production: cut outro, align beat loop in DAW
Success signal: avg watch time > 100% (rewatches)
```

---

## Video patterns (визуал)

### Pattern 1: Text-first hook
```
0-2s: Bold text on dark background + beat hit
3-15s: B-roll or static art + lyric sync
Best for: Emotional, rap punchlines
Production: 20 min (CapCut)
Benchmark: 60%+ 3-sec retention
```

### Pattern 2: AI cinematic reveal
```
0-2s: Most dramatic AI frame (night city, rain)
3-20s: Scene progression synced to beat
25-30s: Fade + «🎧 Spotify»
Best for: Trap, ballad
Production: 2-4 hr (Runway/Kling)
Benchmark: high shares + «is this AI?» comments
```

### Pattern 3: Glitch drop
```
0-5s: Normal footage/build
5s: Glitch freeze on beat drop + flash cuts
Best for: Trap, hype tracks (June 2026 trend)
Production: 30 min (CapCut template)
Benchmark: trend-aligned boost week 1
```

### Pattern 4: POV relatable
```
Format: «POV: [situation]» + text + emotional track
0-2s: POV text appears
Best for: Diaspora, breakup, 3am thoughts
Production: 15 min
Benchmark: save rate > shares
```

### Pattern 5: Before/After (AI process)
```
Format: «Text prompt → this video» split screen
Best for: Channel growth, trust, BTS
Production: 30 min
Benchmark: profile visits spike
```

### Pattern 6: Waveform + cover (YouTube SEO)
```
Format: Cover art + animated waveform + hook text
Best for: YouTube Shorts search
Production: 15 min
Benchmark: search traffic > FYP traffic
```

### Pattern 7: Nervous system contrast (2026 trend)
```
Format: «My brain thinking ___ / Reality: ___» + track
Best for: Relatable comedy + music
Production: 20 min
Benchmark: shares > 1%
```

---

## Platform-specific viral mechanics

### TikTok
| Mechanic | How to trigger |
|----------|----------------|
| Sound trend | Loop hook + seed 5–10 duets |
| Comment bait | «Is this AI?» / «Translate?» / question in caption |
| Stitch bait | Controversial POV text (careful: not offensive) |
| Duet bait | Leave space in frame for duet reaction |
| Trend lifecycle | Jump Phase 1–2 (7–14 day trends), not Phase 4 |

### YouTube Shorts
| Mechanic | How to trigger |
|----------|----------------|
| Search capture | Title = exact search query |
| Thumbnail CTR | Face/art + 3 words |
| Rewatch loop | Seamless end→start |
| Subscribe trigger | «Part 2» / series format |

### Spotify
| Mechanic | How to trigger |
|----------|----------------|
| Save cascade | Emotional track + TikTok POV |
| Playlist snowball | 10 similar tracks → algorithm clusters |
| Release velocity | Friday + 3-day TikTok push |
| Skip avoidance | Hook at 0:00, no 30-sec intro |

---

## Viral lifecycle (2026)

```
Day 0-1:   Upload → test audience (200-2000 views)
Day 1-3:   If retention > 60% → expanded push
Day 3-7:   Peak or plateau
Day 7-14:  Trend decay (if trend-based)
Day 14+:   SEO/long-tail (YouTube) or dead (TikTok)
```

**Action by phase:**
- Day 1: Engage all comments, post Version B
- Day 3: If rising → post Version C, Spark Ad ($20)
- Day 7: Log pattern in trends-log
- Day 14: Remake with new hook if failed; scale if succeeded

---

## Combination matrix (audio × video)

Best combos for music-factory:

| Audio | Video | Platform | Priority |
|-------|-------|----------|----------|
| Drop-first (B) | Glitch (3) | TikTok | 🔴 |
| Earworm (A) | Text-first (1) | TikTok + Shorts | 🔴 |
| Emotional (C) | POV (4) | TikTok + Reels | 🔴 |
| Contrast (D) | AI cinematic (2) | TikTok | 🟡 |
| Loop trap (F) | Glitch (3) | TikTok | 🟡 |
| Earworm (A) | Waveform (6) | YouTube Shorts | 🟡 |
| Bilingual (E) | Text-first (1) | TikTok global | 🟢 |
| Any | Before/After (5) | All (1/week) | 🟢 |

---

## Share & save triggers

### Share triggers (people send to friends)
```
«This is literally us»
«Send this to someone who...»
«Why is this so accurate»
«Armenian parents be like»
«3am mood»
Controversial hot take (safe: music opinions)
```

### Save triggers (people bookmark)
```
Lyric they relate to
«Playlist material»
Aesthetic / vibe
Tutorial / prompt (BTS)
«Need to find this song later»
```

### Comment triggers
```
«What language is this?»
«Is this AI?»
«Translation please»
«Drop on Spotify when?»
Question in caption
```

---

## Anti-patterns (what kills virality)

| Anti-pattern | Why it fails |
|--------------|--------------|
| 30-sec intro before music | Scroll at 2 sec |
| Generic «new song out now» | No emotion, no hook |
| Over-produced «ad» feel | TikTok 2026 penalizes polish without authenticity |
| Copy trend without niche twist | Lost in noise |
| Wrong trend phase (week 3+) | Algorithm saturated |
| Horizontal video | Immediate skip |
| No text on screen | 80% watch muted |
| Same hook 10 times | Audience fatigue |
| Genre hop daily | Algorithm confusion |

---

## Кейсы (documented patterns)

### Кейс 1: Sound-led growth (industry)
**Pattern:** 15-sec chorus → original TikTok sound → 1000+ UGC → Spotify chart entry.
**Keys:** Loop-friendly, ≤8 word hook, seeded duets.
**Apply:** Every trap release = sound seeding protocol.

### Кейс 2: POV + minority language (micro-niche)
**Pattern:** Relatable POV text + non-English emotional track → high save rate in community.
**Keys:** Specific cultural reference + universal emotion.
**Apply:** Diaspora POV series (1/week).

### Кейс 3: AI novelty cycle (2026)
**Pattern:** AI content gets boost while novel → engagement from debate → FYP.
**Keys:** Quality AI visual + «how did you make this?» BTS follow-up.
**Apply:** 1 AI cinematic + 1 BTS per release cycle.

### Кейс 4: SEO compound (YouTube)
**Pattern:** 90 daily Shorts → own search term → passive 1K+ views/day.
**Keys:** Consistent keyword + volume + patience.
**Apply:** Parallel Shorts SEO channel strategy.

### Кейс 5: Format repeat (TikTok 2026)
**Pattern:** Same visual format × 20 videos → audience recognition → higher baseline views.
**Keys:** Consistent font, colors, structure; variable hooks.
**Apply:** Lock visual brand (neon dark + bold subtitles).

---

## Active patterns tracker

> Обновляй после каждого weekly research.

| Pattern | Platform | Tested | Retention | Action |
|---------|----------|--------|-----------|--------|
| Drop-first + Glitch | TikTok | ⬜ | — | Test week 1 |
| Earworm + Text-first | TikTok | ⬜ | — | Test week 1 |
| Emotional + POV | TikTok | ⬜ | — | Test week 2 |
| Waveform SEO | YouTube | ⬜ | — | Test week 1 |
| AI cinematic | TikTok | ⬜ | — | Test week 2 |
| BTS Before/After | All | ⬜ | — | Test week 3 |

---

## Рекомендации 2026

1. **Format > single viral hit** — repeatable format beats one-off luck.
2. **Hook in 0–2 sec** — updated from 2024's 3-sec rule.
3. **60% original sounds** — build proprietary audio library.
4. **3 video versions per track** — pattern testing built-in.
5. **Trend lifecycle awareness** — 7–14 day window; act in Phase 1–2.
6. **Share trigger designed in** — not accidental; script it.
7. **Loop audio in DAW** — rewatch = algorithm gold.
8. **Separate patterns by platform** — TikTok emotion, YouTube SEO.
9. **Log everything** — pattern library compounds over months.
10. **Micro-niche advantage** — «armenian trap POV» less crowded than «trap POV».

---

## Decision framework

Before creating content, answer:

```
1. Audio pattern? (A-F above)
2. Video pattern? (1-7 above)
3. Platform primary? (TikTok / Shorts / both)
4. Share trigger? (what makes them send it)
5. Save trigger? (what makes them bookmark)
6. Loop designed? (yes/no — how)
7. Trend phase? (early OK / late skip)
8. 3 versions planned? (A/B/C hooks)
```

If < 5 «yes/good» → rework before production.

---

## Pattern selection by goal

| Goal | Audio | Video | Platform |
|------|-------|-------|----------|
| Max views | B Drop-first | 3 Glitch | TikTok |
| Max saves | C Emotional | 4 POV | TikTok/Reels |
| Max Spotify | A Earworm | 1 Text-first | TikTok |
| Max SEO | A or instrumental | 6 Waveform | YouTube |
| Max subs | Any | 5 BTS | YouTube |
| Diaspora reach | C or E | 4 POV | TikTok |
| Brand building | D Contrast | 2 AI cinematic | All |

---

## Быстрая справка

```
Viral = Hook (0-2s) + Emotion + Loop + Share trigger + Platform fit
Audio: earworm ≤8 words | drop-first | emotional punch | loop trap
Video: text-first | AI cinematic | glitch | POV | waveform SEO
Test: 3 versions/track, log in trends-log, scale winner
Anti: long intro, generic post, trend phase 4, genre hop
```
