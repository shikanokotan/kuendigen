#!/bin/sh
# Give every JS/CSS URL a new ?v= so browsers fetch the new files after a deploy
# (GitHub Pages lets browsers cache them for 10 minutes).
# Usage: sh tools/bump-version.sh   (run from the repository root before committing)
set -e
V=$(date +%Y%m%d%H%M)
for f in index.html js/*.js; do
  sed -i '' -E "s/\?v=[0-9a-z]+/?v=$V/g" "$f"
done
echo "version $V"
