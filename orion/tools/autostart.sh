#!/bin/bash
# Орион OS: автозапуск при включении. Использование: autostart.sh on | off
# Запускать от root (Орион делает это через sudo). Коды: 0 ок, 3 нет EmulationStation-сервиса.
DIR="$(cd "$(dirname "$0")/.." && pwd)"
UNIT=/etc/systemd/system/orion.service
ES=""
for u in emulationstation.service emustation.service essway.service; do
  if systemctl list-unit-files "$u" 2>/dev/null | grep -q "^$u"; then ES="$u"; break; fi
done
[ -f "$DIR/data/es_unit" ] && [ -z "$ES" ] && ES="$(cat "$DIR/data/es_unit")"

if [ "$1" = "on" ]; then
  [ -z "$ES" ] && exit 3
  RUNUSER="$(systemctl show -p User --value "$ES" 2>/dev/null)"
  [ -z "$RUNUSER" ] && RUNUSER=root
  RUNHOME="$(getent passwd "$RUNUSER" | cut -d: -f6)"
  [ -z "$RUNHOME" ] && RUNHOME=/root
  cat > "$UNIT" <<UNITEOF
[Unit]
Description=Orion OS
After=multi-user.target
Conflicts=$ES
OnFailure=$ES

[Service]
Type=simple
User=$RUNUSER
Environment=HOME=$RUNHOME
Environment=ORION_AUTOSTART=1
ExecStart=/bin/bash $DIR/run.sh
ExecStopPost=+/bin/sh -c 'systemctl start --no-block $ES'
Restart=no

[Install]
WantedBy=multi-user.target
UNITEOF
  echo "$ES" > "$DIR/data/es_unit"
  systemctl daemon-reload || exit 1
  systemctl disable "$ES" >/dev/null 2>&1
  systemctl enable orion.service >/dev/null 2>&1 || exit 1
  exit 0
fi

if [ "$1" = "off" ]; then
  systemctl disable orion.service >/dev/null 2>&1
  rm -f "$UNIT"
  systemctl daemon-reload
  [ -n "$ES" ] && systemctl enable "$ES" >/dev/null 2>&1
  exit 0
fi
echo "usage: $0 on|off"; exit 2
