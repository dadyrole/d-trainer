#!/usr/bin/env bash
# Manual deploy script — pushes ./out to gh-pages branch of origin.
# Used while gh auth token lacks 'workflow' scope; replace with a real
# GitHub Actions workflow once you run: gh auth refresh -s workflow
set -euo pipefail

cd "$(dirname "$0")/.."

GITHUB_ACTIONS=1 npm run build

cd out
touch .nojekyll

if [ ! -d .git ]; then
  git init -q -b gh-pages
  git config user.name "dadyrole"
  git config user.email "dadyrole@users.noreply.github.com"
  git remote add origin "$(cd .. && git remote get-url origin)"
fi

git add -A
if git diff --cached --quiet; then
  echo "Nothing new to deploy."
  exit 0
fi

git commit -q -m "deploy: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git push -f origin gh-pages
echo "Deployed. https://dadyrole.github.io/d-trainer/"
