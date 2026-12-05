# Движок ежедневных роликов (TikTok ktara861)

Формат: вертикальные страшные истории «по правилам» на «ты», 60–80 с, 1080x1920 30fps.
Рабочая папка при рендере: /home/claude/work (скопируй сюда engine/*).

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
   timezone Asia/Almaty.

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
