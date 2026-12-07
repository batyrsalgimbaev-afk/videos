# Движок v2 — «истории в 3D-мире» (TikTok ktara861)

Формат утверждён владельцем 2026-12-06 по референсам из TikTok: плоские 2D-персонажи
(белые круглые головы, толстый контур, руки/ноги-палочки, шапки) в объёмном 3D-мире со светом,
тенями, туманом, водой; камера всё время летает; крупные «комиксовые» надписи-выноски;
субтитры по одному слову по центру (ключевые слова жёлтые); в конце вопрос + «пиши в комментариях 👇».
Пример: mayak_01.mp4 («Маяк»). Старый движок (engine/) — устаревший формат, не использовать.

## Жанр историй
Рассказ от третьего лица, как «реальная загадочная история»: крючок с годом и местом в первой фразе,
странное правило/условие, нарастание, жуткий поворот, финальный вопрос в зрителя (например «Кто зажигает огонь?»).
55–70 секунд, ~140–160 слов. Истории придумывай сам, не повторяй вышедшие (список ниже).

## Голос
Speko `audio_synthesize`: provider **cartesia**, voice **1e4176b1-3db9-44d6-a601-4fe68b041942** («Сергей», выбран владельцем),
`intent.language: "ru"`. Весь текст ОДНИМ вызовом (так интонация естественнее). Шёпота нет — жуть делаем паузами и звуком.
Результат сохраняется в tool-results: путь к wav — в первом текстовом блоке (`saved to …wav`), подписанный URL — во втором (JSON, поле url).
Затем сразу (URL живёт 15 мин) `audio_transcribe` с `language: "ru"`, `word_timestamps: true` → слова с start_ms/end_ms.
Запиши их в words_raw.json как `[[слово,start_ms,end_ms],…]` (числа словами пиши в тексте озвучки: «тысяча девятьсот первом»).

## Конвейер (работай в /home/claude/work/<история>, скопировав туда engine2/*)
1. `python3 -c` — распечатай слова с индексами, спланируй планы (смена каждые 2–3 с).
2. `sound.py`: PAUSE {индекс_слова: доп.пауза} — драматические паузы; музыка (пиано-арпеджио + пэд), море, шторм (rain/wind/thunder),
   sfx: boom, whoosh (на склейках), pop (выноски), knock, step, horn, heart, sting. Привяжи к wt(i). Выдаёт mix.wav и web/words.js.
3. `web/world.js`: библиотека локаций — остров с маяком/домом/пирсом/морем (группа 'isl', y=0 вода), интерьер дома (x=100, 'int'),
   винтовая лестница в башне (x=200, 'st'). Геометрия через класс G: box, cyl, rock, quad, grid; текстуры канвасом.
   Для новой истории ДОБАВЛЯЙ новые локации в свои координаты (x=300, 400…) со своей группой, переиспользуй старые где можно.
   Делай богато: пропсы, текстуры, светящиеся окна (emission = 4-й компонент цвета hex('#…',e)).
4. `web/chars.js`: персонажи CH{…} (coat, hat: cap/beanie/captain/bowler, mustache, beard, scarf, vest, shadow) и
   состояния {mood: neutral/happy/laugh/smug/tired/sleep/scared/worried/sick, pose: down/wave/hold/table/shrug/point/up/face,
   obj: mug/cards/lantern/paper, walk, tilt, zzz, sweat, look:[x,y]}. `spr(id,ch,state,pos,height)` — биллборд в 3D (отбрасывает тень).
5. `web/shots.js`: верх файла — хелперы (PRE пресеты света sunset/day/storm/dawn/night, sky, callout, caption, coins, rain, birds, smoke,
   dust, bolt, bloom, grade, punch). Перепиши `mkShots()` (список склеек по wt(i)) и ветки `scene(t)` под новую историю,
   KEY (жёлтые слова) и финальную карточку (post.end). Камера: camMove(eye0,eye1,at0,at1,U,fov,shake,t).
6. Проверка: `python3 rr.py check t1 t2 …` → check.png (контактный лист) — ОБЯЗАТЕЛЬНО посмотри глазами:
   персонаж в кадре, не в стене, текст не обрезан, выноски не налезают, свет не пересвечен. Исправь и проверь снова.
7. Рендер (1080x1920, ~0.75 с/кадр): два процесса в фоне `nohup python3 rr.py render 0 N/2 q1.mp4 &` и `… N/2 N q2.mp4 &`
   (N = DUR*30 из words.js), каждый ~12 мин — жди через sleep ≤ 110 с за вызов. Затем
   `ffmpeg -f concat -i l.txt -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart <имя>.mp4`.
8. Нужен Chrome с WebGL: rr.py запускает /usr/bin/google-chrome с --use-angle=swiftshader (уже прописано).

## Доп. локации и ассеты (добавлено с «Метеостанцией»)
- `web/mt.js` — горы Алатау (группа 'mt', x=300): рельеф mtH(x,z), снежные пики, ёлки tree(), метеостанция (домик с вывеской,
  записка на двери NOTE, мачта с анемометром W.anem, будка Стивенсона, осадкомер, снегомерная рейка, дрова, бочки, тропа с колышками),
  следы W.prints, вертолёт heliG()/heliAt(); в интерьере (x=100): вешалка + куртки coatG (W.coat1..3), рация с экраном (drawRadio),
  шахматы W.chess, внутренняя дверь W.idoor (открывается RY) с метелью снаружи W.outs; snowfall(t,a,wind,big) — 2D-снег/метель.
  Подключение: в index.html `<script src="mt.js">` после world.js и `buildMt()` после buildWorld(). mt.js переопределяет drawView/drawLog и
  ставит NO_RING (убирает спасательный круг из интерьера маяка).
- chars.js: шапки `ushanka`, `helmet`; персонажи oleg, samat, fake (тень в ушанке), rescuer, rescuer2, found.
- `web/shots_meteo.js` — сценарий «Метеостанции» (пресеты snow/blizz/dusk, tag() — подпись над точкой мира) как пример.

## Публикация
mp4 в корень репозитория batyrsalgimbaev-afk/videos, commit + push в main.
Metricool `createScheduledPost`: blogId 7641984, providers tiktok, tiktokData {privacyOption: PUBLIC_TO_EVERYONE, isAigc: true,
**title обязателен**}, timezone Asia/Almaty, media = https://raw.githubusercontent.com/batyrsalgimbaev-afk/videos/main/<файл>.mp4.
Слоты: 15:00 и 20:00. Перед публикацией `getScheduledPosts` на нужный день — не ставь второй пост в занятый слот.

## Уже вышло (v2)
- mayak_01.mp4 — «Маяк» (1901, три смотрителя, правило «всегда двое», журнал «теперь нас снова двое») — 2026-12-07 15:00
- meteo_01.mp4 — «Метеостанция» (1974, Алатау, Олег и Самат, правило «считайте куртки — их должно быть две», третья мокрая куртка, стук голосом Самата, спасатели нашли одного без имени, «Не открывай. Это не я») — 2026-12-07 20:00
