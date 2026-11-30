#!/bin/bash
# Sube la build (www/) a un bucket S3 configurado como web estática.
# AWS_ENDPOINT_URL apunta a LocalStack, así que nada sale a AWS real.
set -euo pipefail
BUCKET="${BUCKET:-logitrack-express}"
echo ">> Endpoint AWS (emulador): ${AWS_ENDPOINT_URL}"

# 1) Crear el bucket (si ya existe, seguimos)
aws s3 mb "s3://${BUCKET}" 2>/dev/null || echo ">> El bucket ${BUCKET} ya existía"

# 2) Configurarlo como sitio web estático (fallback SPA a index.html)
aws s3 website "s3://${BUCKET}" --index-document index.html --error-document index.html

# 3) Política de lectura pública para servir la web
aws s3api put-bucket-policy --bucket "${BUCKET}" --policy "{
  \"Version\": \"2012-10-17\",
  \"Statement\": [{\"Effect\": \"Allow\", \"Principal\": \"*\",
    \"Action\": \"s3:GetObject\", \"Resource\": \"arn:aws:s3:::${BUCKET}/*\"}]
}"

# 4) Sincronizar los ficheros compilados
aws s3 sync "${WWW_DIR:-/www}" "s3://${BUCKET}" --delete --no-progress

# 5) Comprobación
aws s3 ls "s3://${BUCKET}" --recursive --human-readable --summarize | tail -n 5
echo ">> Desplegado en ${AWS_ENDPOINT_URL}/${BUCKET}/index.html"
