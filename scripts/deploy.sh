#!/usr/bin/env bash
# Builds the slides and publishes them to the gh-pages branch (served by GitHub Pages).
# Runs locally, so it works without GitHub Actions.
set -euo pipefail
cd "$(dirname "$0")/.."
repo="talk-oracle-12-2026"
out="$(mktemp -d)"
npx slidev build --base "/$repo/" --out "$out"
cd "$out"
touch .nojekyll
rm -f _redirects
git init -q -b gh-pages
git add -A
git commit -q -m "Build dos slides ($(date +%Y-%m-%d))"
git push -f "https://github.com/brenoepics/$repo.git" gh-pages
echo "Publicado: https://brenoepics.github.io/$repo/ (pode levar 1 minuto para atualizar)"
