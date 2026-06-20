# Suno — база знаний

> Актуально: Suno v5.5 (2026). Для music-factory: основной инструмент полных песен с вокалом.
> Связанные файлы: `MUSIC_GUIDE.md`, `knowledge/udio.md`, `knowledge/viral-patterns.md`

---

## Когда использовать Suno

| Задача | Suno | Альтернатива |
|--------|------|--------------|
| Полная песня с вокалом | ✅ Да | Udio (если нужны stems) |
| Быстрый MVP hook (15 сек) | ✅ Да | — |
| Trap / rap / pop / ballad | ✅ Да | Udio для beat-only |
| Instrumental + DAW | ⚠️ OK | Udio лучше |
| Classical / metal | ❌ Слабо | AIVA, ручной продакшн |
| Армянский вокал | ⚠️ С осторожностью | Упрости текст |

**Правило music-factory:** Suno = default для 80% треков. Udio — когда нужен beat + stems.

---

## Лучшие практики

### 1. Формула Style (5–8 тегов, ≤200 символов)

Порядок важен: **genre → subgenre → BPM → vocals → mood → instruments → production → era**

```
armenian dark trap, 142 bpm, male vocals, aggressive rap,
emotional chorus, 808 bass, minor key, cinematic, 2020s
```

| Элемент | Плохо | Хорошо |
|---------|-------|--------|
| Genre | `hip hop` | `dark trap`, `boom bap hip hop` |
| Mood | `sad` | `melancholic`, `intimate`, `hype` |
| Production | _(пропуск)_ | `radio-ready`, `lo-fi`, `dry mix` |
| Era | _(пропуск)_ | `2020s`, `90s R&B` |

### 2. Lyrics — структура

- Всегда **Custom Mode** с метками `[Verse]` `[Chorus]` `[Bridge]`
- Строки **4–8 слогов** — критично для армянского
- Припев **≤ 8 слов** в главной строке, повтор 4 раза
- Intro **≤ 4 строк** или сразу verse

### 3. Итерации (экономия кредитов)

1. Один Lyrics → **2 разных Style** → выбрать по припеву
2. Extend только слабую секцию, не весь трек
3. Не более 5 генераций на один трек без смены подхода
4. Сохраняй удачные промпты в `PROMPTS/` с датой

### 4. Пост-обработка

- Export WAV → DAW или Audacity
- Мастер: **-14 LUFS** (Spotify standard)
- Вырезать Shorts cut: 15 / 30 / 60 сек из pre-chorus → chorus
- Убрать длинное intro для Shorts-версии

### 5. Жанры по tier (стабильность генерации)

| Tier | Жанры | Надёжность |
|------|-------|------------|
| **1 — Отлично** | Pop, synthwave, lo-fi, cinematic, trap, melodic rap | 80%+ |
| **2 — Хорошо** | Boom bap, R&B, EDM, indie pop, reggae | 60–80% |
| **3 — Сложно** | Metal, classical, reggaeton, orchestral | 30–50% |

Модификатор `cinematic` улучшает продакшн в любом жанре.

---

## Рабочие промпты (copy-paste)

### Armenian Dark Trap
**Style:**
```
armenian dark trap, 142 bpm, male vocals, melodic rap,
808 bass, minor key, emotional chorus, tiktok ready, 2020s
```
**Lyrics skeleton:**
```
[Intro]
Yeah

[Verse]
(4 строки, 4-8 слогов, конкретные образы)

[Pre-Chorus]
(2 строки, нарастание)

[Chorus]
(4 строки, одна мысль, повторяемая)

[Verse]
(4 строки, новый угол)

[Chorus]

[Bridge]
(контраст — тише или другой ритм)

[Final Chorus]
```

### Armenian Emotional Ballad
**Style:**
```
armenian pop ballad, 78 bpm, male vocals, piano, strings,
emotional, intimate, cinematic, heartfelt, 2020s
```

### TikTok Viral Hook (15 sec focus)
**Style:**
```
catchy pop trap, 128 bpm, male vocals, simple chorus,
meme energy, earworm hook, radio-ready, tiktok viral
```
**Lyrics:** только intro + chorus + outro (короткая структура)

### Boom Bap Rap (storytelling)
**Style:**
```
armenian hip hop, boom bap, 90 bpm, male vocals,
storytelling, raw, vinyl crackle, 90s hip hop, underground
```

### Reggae / Summer
**Style:**
```
armenian reggae, dancehall, 95 bpm, male vocals,
summer vibe, warm, guitar, feel-good, party, 2020s
```

### Lo-fi (фон / study — если нужен)
**Style:**
```
lo-fi hip hop, 85 bpm, no vocals, chill, vinyl crackle,
study beats, warm, sparse, background music
```

---

## Meta-теги в Lyrics (v5.5)

| Тег | Эффект |
|-----|--------|
| `[Verse]` `[Chorus]` `[Bridge]` | Структура |
| `[Pre-Chorus]` | Build-up перед drop |
| `[Outro]` | Fade / loop ending |
| `[Instrumental]` | Без вокала |
| `[Fade Out]` | Затухание |
| `[Build]` | Нарастание энергии |
| `[Drop]` | Максимальная энергия (EDM/trap) |

**Anti-pattern:** не ставь 10 meta-тегов подряд — модель путается.

---

## Ограничения

| Ограничение | Детали | Обход |
|-------------|--------|-------|
| **Армянский вокал** | AI «жуёт» длинные/редкие слова | Короткие слова, 4–8 слогов |
| **Длина Style** | ≤200 символов | Приоритет genre + BPM + vocals |
| **Rap diction** | Иногда mumbling | Упрости текст, добавь `clear vocals` |
| **Структура** | Может пропустить bridge | Явные метки + Extend |
| **Intro vocals** | v5 иногда добавляет «weird intro» | Extend без intro или обрезка в DAW |
| **Кредиты** | Free tier ограничен | 2 Style на 1 Lyrics, не 10 полных |
| **Commercial rights** | Зависит от плана | Pro/Premier для монетизации — проверь ToS |
| **Stems** | Нет export stems | Udio для stems → DAW |
| **Consistency** | Каждая генерация уникальна | Persona / Custom Models (Pro) |

---

## Частые ошибки

| # | Ошибка | Результат | Fix |
|---|--------|-----------|-----|
| 1 | Style = `hip hop` без subgenre | Generic pop-rap | `dark trap 142 bpm` |
| 2 | Длинный припев (4+ строк разных мыслей) | Не запоминается | 1 мысль, 4 повтора |
| 3 | 10+ генераций одного промпта | Сжёг кредиты | Смени Style, не Lyrics |
| 4 | Сложные армянские слова | AI искажает | Замени на простые синонимы |
| 5 | Нет меток секций | Хаотичная структура | `[Verse]` `[Chorus]` |
| 6 | Длинное intro | Scroll на Shorts | Intro ≤ 4 сек или cut |
| 7 | Оценка по куплету, не припеву | Выбрал слабый трек | Всегда выбирай по chorus |
| 8 | Без пост-мастера | Тихо/громко на Spotify | -14 LUFS |
| 9 | Один промпт на все жанры | Непредсказуемо | Шаблоны по жанрам (выше) |
| 10 | Не сохраняет удачные промпты | Теряешь формулу | `PROMPTS/` + дата + метрики |

---

## Кейсы (паттерны, не гарантии)

> Цифры — industry patterns. Конкретные метрики проверяй сам.

### Кейс 1: TikTok hook → Spotify (industry pattern)
**Паттерн:** 15-сек hook на drop → 3+ видео → Add to Music App → Spotify saves.
**Механика:** Conversion 0.5–2% views→streams. Работает когда hook ≤ 8 слов и loop-friendly.
**Урок для нас:** генерируй трек вокруг одной фразы, не вокруг «красивой песни».

### Кейс 2: Lo-fi / study AI channels (YouTube)
**Паттерн:** Suno lo-fi без вокала → 1 track/day → SEO «lofi hip hop study».
**Механика:** Tier-1 жанр для Suno, минимум итераций, длинный SEO-хвост.
**Урок:** для music-factory — не core, но формат «instrumental type beat Shorts» работает аналогично.

### Кейс 3: Micro-niche language content
**Паттерн:** Музыка на minority language + modern production → loyal core audience.
**Механика:** Меньше конкуренции, выше engagement rate в нише.
**Урок:** армянский trap = micro-niche с global trap appeal. Не конкурируй с Drake — конкурируй в «armenian trap».

### Кейс 4: AI + cinematic visual
**Паттерн:** AI-generated song + AI video (Runway) → «how is this AI?» engagement.
**Механика:** BTS / before-after контент + основной clip.
**Урок:** 1 из 10 постов — «AI process» для trust и shares.

---

## Рекомендации 2026

1. **v5.5 + Custom Models** — если Pro, создай persona для consistent sound.
2. **Hook-first workflow** — сначала chorus text + Style, потом verse.
3. **Suno + Udio split** — Suno vocals, Udio beat stems → DAW mix.
4. **Shorts cut в DAW** — не полагайся на Extend для 15-сек версии.
5. **Prompt library** — каждый релиз = запись Style + retention метрика.
6. **Persona для бренда** — один vocal style на 70% треков (узнаваемость).
7. **Не гонись за perfect** — 2 итерации + publish > 10 итераций + zero releases.
8. **Проверяй ToS** — commercial rights и licensing меняются; перед монетизацией — актуальные условия Suno.

---

## Decision Checklist

Перед генерацией:
- [ ] Жанр = Tier 1 или 2?
- [ ] Style ≤ 200 символов, 5–8 тегов?
- [ ] Lyrics с метками секций?
- [ ] Припев ≤ 8 слов?
- [ ] Строки 4–8 слогов (armenian)?

После генерации:
- [ ] Припев цепляет с первого раза?
- [ ] Intro ≤ 8 сек?
- [ ] -14 LUFS?
- [ ] Shorts cut 15/30/60 sec готов?
- [ ] Промпт сохранён?

---

## Быстрая справка

```
Suno = полные песни, trap/pop/ballad, быстрые итерации
Style: genre → bpm → vocals → mood → instruments → production
Lyrics: [Verse] [Chorus], короткие строки, повторяемый hook
Limit: армянский вокал, нет stems, ≤200 char style
Fix: упрости текст, 2 Style/1 Lyrics, Extend точечно
```
