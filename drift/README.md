# Ночной дрифт
Браузерная 3D-гонка с дрифтом (three.js, без сборки). Телефон и компьютер.

Запуск: `python3 -m http.server -d drift 8000`, открыть `http://localhost:8000`.

- `js/track.js` — карты и траектория, `js/world.js` — окружение и шейдеры, `js/car.js` — машины, `js/main.js` — физика, боты, интерфейс.
- Дрифт настраивается в `stepPlayer` (угол — `tgt`, плавность — `damp(P.slip…)`), характеристики машин — `CARS`.
- `tools/build-cars.mjs` собирает лёгкие модели из исходных GLB.

Модели: Ferrari 458 — vicent091036 (Sketchfab, из примеров three.js); Car Concept — Eric Chadwick / Darmstadt Graphics Group, CC BY 4.0, упрощена; маслкар — pmndrs/racing-game, MIT. Небо и текстуры — Poly Haven, CC0. Шрифт Sofia Sans Extra Condensed — OFL.
