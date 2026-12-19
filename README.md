# Орион Офлайн для Android

ИИ, который работает прямо на телефоне. Он отвечает без интернета и без лимитов, понимает голос и фото и пишет игры на Python. Во вкладке Python можно запускать свой код, тоже без интернета.

**Скачать APK:** https://github.com/batyrsalgimbaev-afk/videos/releases/download/orion-apk-latest/OrionOffline.apk

Сайт-версия: https://batyrsalgimbaev-afk.github.io/videos/

## Что внутри

- `orion/web/`: само приложение (`index.html`, `py-worker.js`). Эта же версия выложена на сайт.
- `orion/android/`: Android-обёртка на Java.
  - WebView, который отдаёт файлы приложения с локального адреса с изоляцией COOP/COEP. Изоляция нужна для потоков ИИ и для `input()` в Python.
  - Камера и галерея для фото.
  - Распознавание речи для голосовых: сначала офлайн, потом обычное распознавание телефона.
  - Виджет «Спросить Орион» с кнопками микрофона и камеры.
- `.github/workflows/orion-apk.yml`: GitHub Actions встраивает в приложение wllama 4.0 (ИИ-движок), Pyodide 0.29 (Python) и KaTeX (формулы), собирает APK и выкладывает его в релиз `orion-apk-latest`.

Модель (Qwen3.5 0.8B, 2B или 4B в GGUF) скачивается из приложения один раз и дальше хранится на телефоне.
