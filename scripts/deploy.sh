#!/usr/bin/env bash
set -euo pipefail

DEPLOY_DIR=$(mktemp -d)
trap 'rm -rf "$DEPLOY_DIR"' EXIT

cp -R dist/. "$DEPLOY_DIR"/
touch "$DEPLOY_DIR/.nojekyll"

(
  cd "$DEPLOY_DIR"
  git init -b gh-pages
  git add -A
  git commit -m "Deploy Kachcha Chittha x Jhatpat Finance to GitHub Pages"
  git remote add origin https://github.com/saurabhharak/kachcha-chittha.git
  git push -f origin gh-pages
)

echo "✓ Deployed live to https://saurabhharak.github.io/kachcha-chittha/"
