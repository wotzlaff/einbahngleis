#!/usr/bin/env bash
# Baut die Astro-Site und deployt sie auf den gh-pages-Branch.
# Pages-Quelle im Repo ist auf "Deploy from a branch" (gh-pages, Root) gestellt.
# Der Force-Push auf gh-pages ist Absicht: der Branch ist reiner Deploy-Output.
# .nojekyll ist wichtig, damit Jekyll das Asset-Verzeichnis _astro/ nicht ignoriert.
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=$(pwd)

echo "== build =="
npm run build

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

echo "== gh-pages-Branch vorbereiten =="
git clone --quiet "$ROOT" "$TMP/repo"
cd "$TMP/repo"
git remote set-url origin git@github.com:wotzlaff/einbahngleis.git
git checkout --quiet --orphan gh-pages
git rm -rf --quiet .
cp -r "$ROOT/dist/." .
touch .nojekyll
git add -A
git commit --quiet -m "deploy: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git push --quiet --force origin gh-pages
echo "== deployed: https://wotzlaff.github.io/einbahngleis/ =="
