#!/usr/bin/env bash
# Beobachtet den neuesten GitHub-Pages-Deploy-Run und endet bei Erfolg (Exit 0).
# Bei Fehlschlag wird bis zu 3x ein manueller Re-Run getriggert.
# Aufruf: bash scripts/watch-deploy.sh [max_minuten]   (Default: 45)
set -u
cd "$(dirname "$0")/.."
MAX_MIN=${1:-45}
END=$((SECONDS + MAX_MIN * 60))
RETRIES=0
while [ "$SECONDS" -lt "$END" ]; do
  line=$(gh run list --workflow deploy.yml --limit 1 --json databaseId,status,conclusion \
    --jq '.[0] | "\(.databaseId) \(.status) \(.conclusion // "-")"' 2>/dev/null)
  echo "$(date +%H:%M:%S) latest: $line"
  id=$(echo "$line" | awk '{print $1}')
  status=$(echo "$line" | awk '{print $2}')
  conclusion=$(echo "$line" | awk '{print $3}')
  if [ "$status" = "completed" ]; then
    if [ "$conclusion" = "success" ]; then
      echo "DEPLOY ERFOLGREICH (Run $id)"
      exit 0
    fi
    if [ "$RETRIES" -lt 3 ]; then
      RETRIES=$((RETRIES + 1))
      echo "Run $id: $conclusion – manueller Re-Run ($RETRIES/3) ..."
      gh workflow run deploy.yml 2>&1 | tail -1
      sleep 15
      continue
    fi
    echo "Run $id: $conclusion – warte auf naechsten Push."
  fi
  sleep 20
done
echo "Watcher-Zeitlimit ($MAX_MIN min) erreicht."
exit 1
