#!/bin/bash
# Запуск Орион OS (папка orion лежит рядом с этим файлом)
HERE="$(cd "$(dirname "$0")" && pwd)"
exec bash "$HERE/orion/run.sh"
