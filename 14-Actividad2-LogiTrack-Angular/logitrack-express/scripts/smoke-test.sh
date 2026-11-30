#!/bin/bash
# Prueba de humo: la web responde (Nginx y S3 emulado) y es la app correcta.
set -euo pipefail
check() {
  local url="$1"
  for i in $(seq 1 20); do
    if curl -sf "$url" -o /tmp/page.html; then
      grep -q "<app-root" /tmp/page.html && { echo "OK  $url"; return 0; }
    fi
    sleep 2
  done
  echo "FAIL $url"; return 1
}
check "http://localhost:8080/"
check "http://localhost:8080/home"            # ruta SPA -> fallback a index.html
check "http://localhost:4566/logitrack-express/index.html"
