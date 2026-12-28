#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
repo=fjhallado/legion-rock-web
test "$(gh api user --jq .login)" = fjhallado || { echo 'Selecciona la cuenta fjhallado'; exit 1; }
node tests/escuela.cjs
if ! gh repo view "$repo" --json visibility >/dev/null 2>&1; then
  gh repo create "$repo" --private
fi
test "$(gh repo view "$repo" --json visibility --jq .visibility)" = PRIVATE || { echo 'El destino debe ser privado'; exit 1; }
url="https://github.com/$repo.git"
g(){ git -c credential.helper= -c 'credential.helper=!gh auth git-credential' "$@"; }
refs=$(g ls-remote "$url")
test -z "$refs" || { echo 'El repositorio ya tiene contenido. Se cancela la subida.'; exit 1; }
test ! -e .git || { echo 'Usa una copia nueva del ZIP'; exit 1; }
git init -b main
git add scripts dist tests .github/workflows/validar.yml README.md instalar.sh
git -c user.name=fjhallado -c user.email=fjhallado@users.noreply.github.com commit -m 'Legión Rock y pruebas privadas'
git remote add origin "$url"
g push -u origin main
echo "Consulta las pruebas en https://github.com/$repo/actions"
