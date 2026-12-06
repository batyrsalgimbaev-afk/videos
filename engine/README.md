# Движок ежедневных роликов (TikTok ktara861)

> УСТАРЕЛО (2026-12-06): владелец утвердил новый формат — см. engine2/README.md. Этот движок больше не использовать.

Формат: вертикальные страшные истории «по правилам» на «ты», 60–80 с, 1080x1920 30fps.
Рабочая папка при рендере: /home/claude/work (скопируй сюда engine/*).

## Новая структура (с 2026-12-06)
- `web/lib.js` — общий код: person(), interior(), exterior(), phoneShot(), cardShot() (пустой title = карточка без плашки «ПРАВИЛО»),
  cam(), hand(), led() (LED-цифры), typed() (печать сообщения), rglow(), shade(), bgfill(), post()/captions()/render().
- `web/index.html` грузит data.js + lib.js + story.js. Для новой истории пиши только `web/story.js`:
  GL (глитчи), END_TXT (две строки под «ЧАСТЬ 2?»), scene(t), hud(t,i), по желанию window.BGDRAW (фон для размытия телефона/карточек).
  Помощник sub(t,[метки]) режет сегмент на планы. ВНИМАНИЕ: индексы wt(i,k) считаются без «—» (тире приклеено к слову).
- `story.py` рядом с imba.py: SEG, WH, GAP, PAN{idx:pan}, DUCK[idx], sfx(e) — звуковые события
  (e: starts, voc, boom, sting, heart, buzz, hiss, ding (лифт), rumble(a,b), tick).
- `mkdata.py` — собирает web/data.js из timing.json + story.py (запускать в папке истории).
- `rweb.py` работает из своей папки (можно держать несколько историй параллельно: work/a, work/b).
- Готовые истории: `stories/<имя>/story.py + story.js` (avtobus — старый монолит index_monolith.html).
- Speko: результат audio_synthesize сохраняется в tool-results как mcp-Speko-blob-*.wav — путь берётся из первого текстового блока.

## Конвейер
1. Сценарий: 14–18 коротких реплик, крючок в первой фразе, 3 «правила», поворот в конце, финал «Часть 2?».
   Отметь шёпот ('w') в 4–5 самых жутких репликах.
2. Озвучка: Speko `audio_synthesize`, provider fishaudio, voice `b1c8757775ba439aaff8198457e68318`
   («Рассказчик», выбран владельцем). Шёпотные реплики начинай с `(whispering) `.
   Каждую реплику отдельно → seg/NN.wav, затем `ffmpeg -af atempo=0.95`.
3. Звук: imba.py (SEG = список (текст, 'n'|'w'), GAP = паузы). Выдаёт imba.wav и timing.json.
   Звуковые события (boom/sting/heart/buzz) привязаны к индексам сегментов — поправь под новую историю.
4. Субтитры: imba_v.py до строки "SKIN=" строит WT (тайминги слов) из TXT; затем data.js (см. сборку ниже).
5. Картинка: web/index.html (Canvas2D в Chrome). Функции person(), interior(), exterior(), phoneShot(), cardShot(),
   seatmap — переиспользуй; scene(t) переписывай под новую историю (по сегментам и wt(i,k)).
   Не используй ctx.filter внутри циклов — очень медленно.
6. Рендер: `python3 rweb.py check t1 t2 ...` (контактный лист check5.png — ОБЯЗАТЕЛЬНО посмотри),
   затем два процесса `rweb.py render A B qN.mp4`, concat + imba.wav → итоговый mp4 (crf 22, maxrate 8M).
7. Публикация: положи mp4 в корень репозитория batyrsalgimbaev-afk/videos, commit, push в main.
   Ссылка: https://raw.githubusercontent.com/batyrsalgimbaev-afk/videos/main/<файл>.mp4
   Metricool `createScheduledPost`, blogId 7641984, providers tiktok, PUBLIC_TO_EVERYONE, isAigc true,
   timezone Asia/Almaty. ВАЖНО: в tiktokData обязательно поле "title" (иначе ошибка "TikTok title is required").

## Сборка data.js
```
import json; src=open('imba_v.py').read().split("SKIN=")[0]; g={}; exec(src,g)
TM=json.load(open('timing.json'))
data={'S':TM['starts'],'LN':TM['lens'],'DUR':TM['dur'],'WT':[[[ [w,s] for w,s in c] for c in seg] for seg in g['WT']],'WH':[индексы шёпота]}
open('web/data.js','w').write('const D='+json.dumps(data,ensure_ascii=False)+';')
```
TXT и WH в imba_v.py и SEG в imba.py должны совпадать по текстам и порядку.

## Уже вышло
- avtobus_01.mp4 — «Последний автобус» (2026-12-05 20:00)
- avtobus_02.mp4 — «Последний автобус. Часть 2: Отражение» (маршрут 0, отражение в окне, остановка 0) (2026-12-06 15:00)
- lift_01.mp4 — «Лифт» (13-й этаж, босые ноги, женщина в красном шарфе в зеркале) (2026-12-06 20:00)
