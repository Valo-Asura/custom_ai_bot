#!/bin/bash
# Run from an unpacked release in Cloud Shell, after checking billing and cost.
set -euo pipefail
project=${1:?Pass your Google Cloud project ID}
if [[ ${2:-} != --create-with-public-ip ]]; then
  echo 'This creates a VM, disk and billable public IPv4. Review costs first, then pass --create-with-public-ip.' >&2
  exit 2
fi
cd "$(dirname "$0")/../.."
test -f static/dist/app.js
if [[ $(gcloud billing projects describe "$project" --format='value(billingEnabled)') != True ]]; then
  echo 'Project billing is inactive.' >&2
  exit 1
fi
vm=ragbot
zone=us-east1-b
gcloud services enable compute.googleapis.com --project="$project"
gcloud compute instances create "$vm" --project="$project" --zone="$zone" \
  --machine-type=e2-micro --image-family=debian-12 --image-project=debian-cloud \
  --boot-disk-size=20GB --boot-disk-type=pd-standard --no-boot-disk-auto-delete \
  --no-service-account --no-scopes --tags=ragbot-web
gcloud compute firewall-rules create ragbot-web --project="$project" --network=default \
  --allow=tcp:80,tcp:443 --target-tags=ragbot-web --source-ranges=0.0.0.0/0
ip=$(gcloud compute instances describe "$vm" --project="$project" --zone="$zone" \
  --format='value(networkInterfaces[0].accessConfigs[0].natIP)')
host="ragbot.$ip.sslip.io"
echo "Deployment target https://$host"
archive=$(mktemp)
trap 'rm -f "$archive"' EXIT
tar -czf "$archive" app.py config.py runtime.py requirements.txt requirements-local.txt \
  controllers/*.py services/*.py database/*.py database/schema.sql static/dist/app.{js,css} \
  templates/react_page.html deploy/gce/install.sh
for attempt in {1..12}; do
  if gcloud compute scp --zone="$zone" --project="$project" "$archive" "$vm:ragbot.tar.gz"; then
    break
  fi
  if [[ $attempt == 12 ]]; then exit 1; fi
  sleep 5
done
gcloud compute ssh "$vm" --zone="$zone" --project="$project" \
  --command="set -e; mkdir -p release; tar xzf ragbot.tar.gz -C release; cd release; sudo bash deploy/gce/install.sh '$host'"
for attempt in {1..24}; do
  if curl -fsS --max-time 6 "https://$host/healthz" | python3 -c 'import json,sys; d=json.load(sys.stdin); sys.exit(any(d[k]["status"]!="ok" for k in ("database","pinecone")))'; then
    echo "Live at https://$host"
    exit 0
  fi
  sleep 5
done
echo 'HTTPS verification failed. Check Caddy logs and DNS. Resources remain provisioned.' >&2
exit 1
