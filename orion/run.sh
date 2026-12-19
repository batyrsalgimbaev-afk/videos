#!/bin/bash
# Орион OS — запуск. Перезапускается сам, если выбрать «Перезапустить Орион».
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR" || exit 1
export LANG=C.UTF-8 LC_ALL=C.UTF-8 PYTHONIOENCODING=utf-8 PYTHONDONTWRITEBYTECODE=1
mkdir -p data
PY="$(command -v python3 || command -v python)"
if [ -z "$PY" ]; then echo "python3 not found" > data/log.txt; exit 1; fi
# hide the text console behind us
sudo -n chmod 666 /dev/tty1 2>/dev/null
printf "\033[?25l" > /dev/tty1 2>/dev/null
sudo -n /usr/local/bin/perfmax 2>/dev/null >/dev/null   # ArkOS: full CPU speed (faster AI)
code=0
while true; do
  [ -f data/log.txt ] && mv -f data/log.txt data/log_prev.txt
  "$PY" -u core/main.py > data/log.txt 2>&1
  code=$?
  [ "$code" -eq 42 ] || break
done
sudo -n /usr/local/bin/perfnorm 2>/dev/null >/dev/null
printf "\033[?25h\033c" > /dev/tty1 2>/dev/null
sync
exit $code
