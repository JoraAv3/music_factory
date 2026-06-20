# WORKFLOW — Полный цикл music-factory

Пошаговый процесс от идеи до аналитики. Один полный цикл = 3–5 дней.

---

## Фаза 0: Подготовка (один раз)

- [ ] Аккаунты: TikTok, YouTube, Instagram, Spotify for Artists
- [ ] Единый визуальный стиль (шрифт, цвет, watermark)
- [ ] Suno / Udio аккаунт с кредитами
- [ ] CapCut + Runway/Kling для видео
- [ ] 5 конкурентов в `knowledge/competitors.md`

---

## Фаза 1: Анализ ниши (30–60 мин)

**Вход:** общая тема или «следующий релиз»
**Выход:** выбранная ниша + обоснование

1. Открой `MARKET_RESEARCH.md` → выбери нишу по score.
2. Проверь `knowledge/trends-log.md` — есть ли активный тренд.
3. Запиши: аудитория, тема, жанр, язык текста.

**Stop rule:** если нет пробела у конкурентов — смени нишу, не форсируй.

---

## Фаза 2: Поиск конкурентов (30 мин)

1. Найди 3 ролика конкурентов с высоким engagement.
2. Выпиши: хук, длина, визуал, звук.
3. Обнови `knowledge/competitors.md`.

---

## Фаза 3: Поиск трендов (45–60 мин)

Полная система: `knowledge/trend-research-system.md`
Шаблон: `knowledge/trend-analysis-template.md`

1. Tier 1 sources: TikTok Creative Center, FYP, search (15 min).
2. Tier 2: Spotify, YouTube, competitors (20 min).
3. Velocity score top 3–5 candidates (10 min).
4. Полный анализ для velocity ≥16 → `knowledge/analyses/YYYY-MM-DD-name.md`.
5. Запиши итоги в `knowledge/trends-log.md`.
6. Решение: GO / MVP / WATCHLIST / SKIP.

---

## Фаза 4: Генерация идеи (20 мин)

Используй промпт из `PROMPTS/cursor-task.txt` или попроси AI:

- 10 идей → выбери 1 по Decision Framework из `RULES.md`
- Критерий: можно сделать за 3 дня + есть хук в одном предложении

**Выход:** название трека + hook-фраза + жанр

---

## Фаза 5: Создание текста (1–2 ч)

1. Структура из `MUSIC_GUIDE.md` или `PROMPTS/lyrics.txt`
2. Припев ≤ 8 слов, проверь на «подпеваемость» вслух
3. Сохрани текст в `PROMPTS/lyrics.txt` (перезаписывай под текущий трек)

---

## Фаза 6: Создание песни (1–3 ч)

1. Suno Custom Mode — Style + Lyrics (`MUSIC_GUIDE.md`)
2. 2–3 генерации → выбор по припеву
3. Extend слабых частей
4. Export WAV → мастер -14 LUFS
5. Shorts cut: 15 / 30 / 60 сек версии

---

## Фаза 7: Создание видео (2–4 ч)

1. Shot list (`VIDEO_GUIDE.md`)
2. Version A: lyric overlay (CapCut)
3. Version B: AI cinematic (Runway/Kling)
4. Version C: trend/POV format
5. Субтитры, 9:16, чеклист из VIDEO_GUIDE

---

## Фаза 8: Публикация (1 ч)

**Порядок:**
1. Spotify / дистрибьютор (DistroKid, TuneCore и т.д.)
2. TikTok Version A
3. YouTube Shorts + SEO title
4. Instagram Reels

**D+1, D+2:** Version B и C на TikTok

Расписание — `CONTENT_STRATEGY.md`

---

## Фаза 9: Аналитика (30 мин, D+3 и D+7)

| Метрика | Где смотреть |
|---------|--------------|
| 3-sec retention | TikTok Analytics |
| Avg watch time | YouTube Studio |
| Saves / shares | Instagram Insights |
| Streams | Spotify for Artists |

Запиши в `knowledge/trends-log.md` → блок «Итоги по неделям».

**Решение:**
- Retention > 70% → масштабируй формат
- Retention < 50% → меняй хук, не трек
- Saves высокие → больше emotional/lyric контента

---

## Фаза 10: Улучшение

- Удачные промпты Suno → сохрани в `PROMPTS/` с датой
- Провалившийся хук → не выбрасывай трек, сделай 4-ю версию видео
- Раз в 2 недели: обнови `MARKET_RESEARCH.md` scores

---

## Быстрый цикл (48 ч) — MVP тест

Когда нужно быстро проверить идею:

| Час | Действие |
|-----|----------|
| 0–1 | Идея + текст припева только |
| 1–3 | Suno 1 генерация |
| 3–5 | 1 lyric video 15 сек |
| 5 | Публикация TikTok |
| 48 | Смотри retention → решай делать full track или нет |

---

## Файлы по этапам

| Этап | Файл |
|------|------|
| Правила AI | RULES.md |
| Ниши | MARKET_RESEARCH.md |
| Конкуренты | knowledge/competitors.md |
| Тренды | knowledge/trends-log.md |
| Trend research | knowledge/trend-research-system.md |
| Trend template | knowledge/trend-analysis-template.md |
| Suno | knowledge/suno.md |
| Udio | knowledge/udio.md |
| Spotify | knowledge/spotify.md |
| TikTok | knowledge/tiktok.md |
| YouTube Shorts | knowledge/youtube-shorts.md |
| Viral patterns | knowledge/viral-patterns.md |
| Музыка (краткий) | MUSIC_GUIDE.md |
| Текст | PROMPTS/lyrics.txt |
| Видео (краткий) | VIDEO_GUIDE.md |
| Стратегия | CONTENT_STRATEGY.md |
| Задача для Cursor | PROMPTS/cursor-task.txt |
| Агенты | `agents/` — см. music-producer, lyrics-writer, trend-analyst, content-strategist, video-director, spotify-growth |
