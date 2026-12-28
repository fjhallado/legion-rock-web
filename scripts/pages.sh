#!/usr/bin/env bash
set -euo pipefail
mkdir -p _site
git archive HEAD:dist | tar -x -C _site
# GitHub Pages no ejecuta el Worker de visitas.
sed -i '/^if(\/\^https?:/,$d' _site/escuela.js
! grep -q '/api/visitas' _site/escuela.js || exit 1
node --check _site/escuela.js
test -s _site/index.html
test ! -e _site/server
