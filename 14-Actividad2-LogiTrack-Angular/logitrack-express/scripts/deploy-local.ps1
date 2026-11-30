# Despliegue local en Windows (Docker Desktop abierto). Ejecutar desde esta carpeta:
#   powershell -ExecutionPolicy Bypass -File scripts\deploy-local.ps1
# Guarda toda la salida en evidencias\docker-local.log para la memoria.
$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Force evidencias | Out-Null
Start-Transcript -Path evidencias\docker-local.log -Force
docker --version
docker compose version
docker compose up -d --build web localstack
docker compose --profile deploy run --rm s3-deploy
docker compose ps
Invoke-WebRequest http://localhost:8080 -UseBasicParsing | Select-Object StatusCode
Invoke-WebRequest http://localhost:4566/logitrack-express/index.html -UseBasicParsing | Select-Object StatusCode
Write-Host "Web (Nginx):   http://localhost:8080"
Write-Host "Web (S3 emu):  http://localhost:4566/logitrack-express/index.html"
Stop-Transcript
