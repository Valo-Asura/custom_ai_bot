#!/bin/bash
# For a dedicated Debian 12 VM. Run from the unpacked release directory.
set -euo pipefail
host=${1:?Provide the public DNS name for TLS}
[[ $EUID -eq 0 && $host =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ ]]
test -f static/dist/app.js && test -f backend/database/schema.sql || exit 1
export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y python3-venv caddy curl libgomp1
if ! id ragbot >/dev/null 2>&1; then
  useradd --system --home-dir /var/lib/ragbot --shell /usr/sbin/nologin ragbot
fi
install -d -m 700 -o ragbot -g ragbot /var/lib/ragbot
# Allow for temporary memory spikes while loading FastEmbed on a small VM.
if [[ ! -e /ragbot.swap && $(awk '/SwapTotal:/ {print $2}' /proc/meminfo) -eq 0 ]]; then
  install -m 600 /dev/null /ragbot.swap
  dd if=/dev/zero of=/ragbot.swap bs=1M count=1536 status=none
  mkswap /ragbot.swap
  swapon /ragbot.swap
  echo '/ragbot.swap none swap sw 0 0' >> /etc/fstab
fi
if [[ ! -e /etc/ragbot.env ]]; then
  (umask 077
   python3 - <<'PY' > /etc/ragbot.env
import secrets, base64
print("PROVIDER_ENCRYPTION_KEY=" + base64.urlsafe_b64encode(secrets.token_bytes(32)).decode())
print("APP_SECRET_KEY=" + secrets.token_hex(32))
print("ADMIN_PASSWORD=" + secrets.token_urlsafe(24))
PY
   cat >> /etc/ragbot.env <<'ENV'
ADMIN_EMAIL=admin@example.com
DATABASE_PATH=/var/lib/ragbot/app.db
UPLOAD_FOLDER=/var/lib/ragbot/uploads
FASTEMBED_CACHE_DIR=/var/lib/ragbot/fastembed
DEFAULT_EMBEDDING_PROVIDER=fastembed
DEFAULT_EMBEDDING_MODEL=BAAI/bge-small-en-v1.5
VECTOR_BACKEND=sqlite
SESSION_COOKIE_SECURE=true
CHAT_STREAM_ENABLED=true
BACKGROUND_INGESTION=true
INGESTION_MAX_CONCURRENCY=1
EMBEDDING_BATCH_SIZE=4
OMP_NUM_THREADS=1
OPENBLAS_NUM_THREADS=1
ENV
  )
fi
install -d /opt/ragbot
cp -R app.py backend static /opt/ragbot/
chown -R root:root /opt/ragbot
chmod -R a+rX,go-w /opt/ragbot
python3 -m venv /opt/ragbot/venv
/opt/ragbot/venv/bin/pip install --no-cache-dir -r requirements.txt -r requirements-local.txt
for service in api worker; do
  args='backend.workers.ingestion'
  if [[ $service == api ]]; then
    args='uvicorn app:app --host 127.0.0.1 --port 8000 --proxy-headers'
  fi
  cat > "/etc/systemd/system/ragbot-$service.service" <<UNIT
[Unit]
Description=RAG Bot $service
After=network-online.target
Wants=network-online.target

[Service]
User=ragbot
WorkingDirectory=/opt/ragbot
EnvironmentFile=/etc/ragbot.env
ExecStart=/opt/ragbot/venv/bin/python -m $args
Restart=on-failure
RestartSec=5
UMask=0077
PrivateTmp=true
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=/var/lib/ragbot

[Install]
WantedBy=multi-user.target
UNIT
done
cat > /etc/caddy/Caddyfile <<CADDY
$host {
    encode gzip
    reverse_proxy 127.0.0.1:8000
}
CADDY
systemctl daemon-reload
systemctl enable ragbot-api ragbot-worker caddy
systemctl restart ragbot-api
curl --retry 20 --retry-connrefused --retry-delay 2 -fsS http://127.0.0.1:8000/healthz
systemctl restart ragbot-worker caddy
systemctl is-active ragbot-worker caddy
