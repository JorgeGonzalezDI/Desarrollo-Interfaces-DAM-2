# =============================================================================
# LogiTrack Express - Imagen Docker multi-etapa (Actividad 2, DI 0488)
# Autor: Jorge González Gómez (2º DAM, Nebrija)
#
# Etapa 1 "build":     compila Angular/Ionic con Node (genera la carpeta www/).
# Etapa 2 "s3-deploy": AWS CLI + www/ -> sube la web a un bucket S3 del emulador
#                      (LocalStack). La usa el servicio "s3-deploy" del compose.
# Etapa 3 "runtime":   Nginx sirve www/ (imagen final, ~50 MB, sin Node).
# =============================================================================

# ---------- Etapa 1: compilación ----------
FROM node:22-alpine AS build
WORKDIR /app
# Primero solo package*.json: si no cambian, Docker reutiliza la capa de npm ci (caché)
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
# Después el resto del código y build de producción (sale en /app/www)
COPY . .
RUN npm run build

# ---------- Etapa 2: despliegue al emulador de AWS ----------
FROM amazon/aws-cli:2.22.35 AS s3-deploy
COPY --from=build /app/www /www
COPY scripts/deploy-s3.sh /usr/local/bin/deploy-s3.sh
RUN chmod +x /usr/local/bin/deploy-s3.sh
ENTRYPOINT ["/usr/local/bin/deploy-s3.sh"]

# ---------- Etapa 3: servidor web de producción ----------
FROM nginx:1.27-alpine AS runtime
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/www /usr/share/nginx/html
EXPOSE 80
# Docker comprueba cada 30 s que la web responde
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
