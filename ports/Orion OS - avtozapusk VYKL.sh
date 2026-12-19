#!/bin/bash
# Выключает автозапуск Орион OS и возвращает обычный EmulationStation при включении.
HERE="$(cd "$(dirname "$0")" && pwd)"
sudo -n bash "$HERE/orion/tools/autostart.sh" off || bash "$HERE/orion/tools/autostart.sh" off
