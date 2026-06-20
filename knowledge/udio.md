# Udio — база знаний

> Актуально: Udio 2026 (post-UMG settlement). Для music-factory: beats, stems, финальный микс в DAW.
> Связанные файлы: `knowledge/suno.md`, `MUSIC_GUIDE.md`

---

## Когда использовать Udio

| Задача | Udio | Suno |
|--------|------|------|
| Instrumental / type beat | ✅ Лучший | ⚠️ OK |
| Trap / hip-hop beat | ✅ Отлично | ✅ OK |
| Stems export → DAW | ✅ Да (paid) | ❌ Нет |
| Полная песня с вокалом | ⚠️ OK | ✅ Лучше |
| Rap vocals (armenian) | ❌ Слабо | ⚠️ Лучше |
| Emotional ballad vocals | ⚠️ OK | ✅ Лучше |
| Classical / metal | ❌ Слабо | ❌ Слабо |
| Licensing clarity | ✅ UMG settlement | ⚠️ Проверяй ToS |

**Правило music-factory:** Udio = 20% задач (beats, stems, DAW finish). Suno = 80% (full songs).

---

## Лучшие практики

### 1. Brick Method (официальный формат Udio)

Порядок **строго**:
```
Genre → Vocalist → Mood → Instrumentation → What/How/Where
```

**Формат:** слова через пробел, multi-word bricks через underscore:
```
dark_trap male vocal melancholic 808_bass hi-hat_triplets song_layered_track
```

| Brick | Примеры |
|-------|---------|
| Genre | `dark_trap`, `boom_bap`, `pop_synthwave` |
| Vocalist | `male vocal`, `female vocal`, `no vocal` |
| Mood | `bold_happy`, `melancholic`, `dark_aggressive` |
| Instrumentation | `808_bass`, `piano`, `synth_drums`, `vinyl_chops` |
| What/How/Where | `song_layered_track`, `beat_simple_loop`, `instrumental_minimal` |

### 2. Negative prompts

Udio поддерживает `[no: ...]` — критично для чистого звука:
```
[no: orchestral, strings, acoustic folk, bad quality, noise, off-key, vocals]
```

Для trap без вокала:
```
[no: vocals, singing, melodic, orchestral]
```

### 3. BPM — указывай явно

| Жанр | BPM |
|------|-----|
| Boom bap | 85–95 |
| Dark trap | 130–145 (half-time feel) |
| Pop | 110–128 |
| Reggae/dancehall | 90–100 |
| Lo-fi | 75–90 |

### 4. Workflow: Udio beat + Suno vocals

```
1. Udio → instrumental (stems export)
2. Suno → vocal version (или acapella если возможно)
3. DAW → align, mix, master -14 LUFS
4. Shorts cut из финального микса
```

### 5. Inpainting (paid)

- Замена 32-сек секции без перегенерации всего трека
- Используй для: слабый bridge, плохой outro, артефакт в куплете

### 6. Extend

- Udio генерирует 32-сек клипы → Extend до 3+ мин
- Extend **по секциям**, не случайно

---

## Рабочие промпты (copy-paste)

### Dark Trap Instrumental (type beat)
```
dark_trap no vocal aggressive 808_bass hi-hat_triplets ominous_synths beat_simple_loop 140 BPM
[no: vocals, singing, orchestral, acoustic, bad quality, noise]
```

### Boom Bap Beat
```
boom_bap no vocal raw vinyl_chops punchy_snare deep_808_bass beat_layered_track 90 BPM
[no: vocals, EDM, synth pop, bad quality]
```

### Trap Beat for Suno overlay
```
dark_trap no vocal cinematic 808_bass minor_key atmospheric_pads beat_minimal_loop 142 BPM
[no: vocals, orchestral, country, bad quality]
```

### Emotional Piano Instrumental
```
pop_ballad no vocal melancholic piano strings intimate instrumental_cinematic 78 BPM
[no: drums heavy, trap, 808, bad quality]
```

### Reggae Instrumental
```
reggae no vocal warm guitar bass_line summer_groove beat_simple_track 95 BPM
[no: trap, 808, metal, bad quality]
```

### Full Hip-Hop Song (если тестируешь Udio vocals)
```
hip-hop boom_bap male vocal confident punchy_snare vinyl_chops deep_808_bass song_layered_track 90 BPM
[no: acoustic folk, bad quality, noise, off-key, orchestral]
```
> ⚠️ Для армянского вокала — предпочитай Suno.

---

## Stems workflow (Pro/Standard)

```
1. Generate track
2. Export stems: vocals / drums / bass / other
3. DAW:
   - EQ на 808 (sub 40-80 Hz)
   - Compress vocals если overlay с Suno
   - Sidechain pads под kick
4. Master -14 LUFS
5. Export: full + 15sec + 30sec + 60sec cuts
```

---

## Ограничения

| Ограничение | Детали | Обход |
|-------------|--------|-------|
| **Free credits** | ~10/day vs Suno ~50 | Suno для MVP, Udio для final |
| **Rap vocals** | Diction часто unclear | Suno для vocals |
| **Armenian language** | Почти не работает | Suno only |
| **Generation speed** | 30–90 сек, медленнее Suno | Batch в off-hours |
| **Over-production** | Добавляет orchestral к minimal genres | `[no: orchestral, strings]` |
| **Classical/metal** | Слабые жанры | Другие tools |
| **Commercial rights** | Standard/Pro plans | Проверь ToS перед release |
| **Learning curve** | Brick Method не intuitive | Шаблоны выше |

---

## Частые ошибки

| # | Ошибка | Результат | Fix |
|---|--------|-----------|-----|
| 1 | Word pile вместо Brick Method | Random output | Genre → Vocalist → Mood → ... |
| 2 | `female_vocal` с underscore | Склеенный brick | `female vocal` (пробел) |
| 3 | Нет negative prompt | Orchestral на trap beat | `[no: orchestral, strings]` |
| 4 | Нет BPM | Непредсказуемый tempo | Явный `90 BPM` / `140 BPM` |
| 5 | Udio для армянского rap | Mumbled vocals | Suno для vocals |
| 6 | Перегенерация всего трека | Сжёг credits | Inpainting / Extend |
| 7 | Не export stems | Нельзя микшировать | Paid plan для DAW workflow |
| 8 | `hip hop` без subgenre | Generic | `boom_bap` или `dark_trap` |
| 9 | Default melodic rap | Не rap, а singing | `rap vocals`, `[no: melodic, singing]` |
| 10 | Один tool для всего | Suboptimal quality | Suno vocals + Udio beat |

---

## Кейсы (паттерны)

### Кейс 1: Type beat producer (YouTube SEO)
**Паттерн:** Udio trap instrumentals → Shorts «[Genre] Type Beat 2026» → BeatStars/Kits sales.
**Механика:** Stems + consistent visual (waveform) + daily Shorts.
**Урок:** для music-factory — Shorts SEO «Armenian Type Beat» с Udio instrumentals.

### Кейс 2: Producer + AI vocals hybrid
**Паттерн:** Udio beat (stems) → Suno melody/vocal demo → human mix in DAW.
**Механика:** Best audio quality, legal clarity post-UMG.
**Урок:** наш premium workflow для ключевых релизов.

### Кейс 3: Electronic/hip-hop instrumental channels
**Паттерн:** Udio `[no: vocals]` → 2-min beats → Spotify playlist «Beats to study/chill».
**Механика:** Udio силён в texture и mix depth.
**Урок:** secondary revenue stream — instrumental album раз в квартал.

### Кейс 4: Inpainting fix
**Паттерн:** 80% трек отличный, bridge слабый → inpaint 32 sec → release.
**Механика:** Экономит полную перегенерацию.
**Урок:** не выбрасывай «почти хорошие» генерации.

---

## Рекомендации 2026

1. **UMG settlement** — Udio legally cleaner для commercial release; verify ToS.
2. **Split workflow** — Suno sketch → Udio beat → DAW final (best quality).
3. **Negative prompts always** — `[no: bad quality, noise, off-key]` в каждом промпте.
4. **Stems on Pro** — invest если выпускаешь 4+ треков/месяц.
5. **Instrumental Shorts** — 1 type beat Short/нед для YouTube SEO (parallel to Suno songs).
6. **Не конкурируй с Suno на vocals** — используй сильные стороны каждого.
7. **Bulk download** (Pro) — batch export для content calendar.
8. **Brick templates** — сохрани 5 проверенных промптов по жанрам (выше).

---

## Decision Checklist

Использовать Udio когда:
- [ ] Нужен instrumental / type beat?
- [ ] Нужны stems для DAW?
- [ ] Suno beat слабый, но vocals OK?
- [ ] YouTube SEO type beat content?

Использовать Suno когда:
- [ ] Нужен армянский вокал?
- [ ] Нужна быстрая итерация (MVP)?
- [ ] Нужна полная песня за 1 tool?

---

## Suno vs Udio — матрица

| Критерий | Suno | Udio |
|----------|------|------|
| Full song speed | ⭐⭐⭐ | ⭐⭐ |
| Vocal quality | ⭐⭐⭐ | ⭐⭐ |
| Beat/instrumental | ⭐⭐ | ⭐⭐⭐ |
| Stems | ❌ | ✅ |
| Free credits | ⭐⭐⭐ | ⭐ |
| Armenian vocals | ⭐⭐ | ⭐ |
| Licensing 2026 | ⚠️ | ✅ |
| Learning curve | Low | Medium |

---

## Быстрая справка

```
Udio = beats, stems, DAW finish, type beats
Format: Brick Method + [no: ...] + explicit BPM
Limit: rap vocals, armenian, free credits, classical
Pair with: Suno vocals → Udio beat → DAW mix
```
