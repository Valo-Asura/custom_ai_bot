# Single-host deployment on Compute Engine

This release targets a fresh Debian 12 e2-micro in us-east1-b. FastAPI and the ingestion worker share a SQLite database on a 20 GB standard boot disk. The VM runs without a service account. The setup assumes a default VPC with SSH access from Cloud Shell and permission to enable Compute Engine and create a network tag firewall rule for ports 80 and 443.

## Cost and prerequisites

Check [billing](https://console.cloud.google.com/billing) and [free tier eligibility](https://cloud.google.com/free/docs/free-cloud-features) first. The external IPv4 address is billable. Traffic, extra disks, and exceeding free quotas can also cost money. The script never upgrades billing. A small VM can slow down or use swap while embedding documents. Use this for light personal workloads.

## First deployment

Extract the release in Cloud Shell, or check out the repository there. From the release root, run the following only when ready for chargeable resources.

```sh
bash deploy/gce/create.sh YOUR_PROJECT_ID --create-with-public-ip
```

The script sends only runtime files. It uses an ephemeral IP and the public sslip.io DNS service for a temporary hostname, with Caddy serving HTTPS. For long-term use, point your domain at the VM and replace the hostname in /etc/caddy/Caddyfile. If the IP changes after stopping the VM, update DNS and Caddy. Avoid sharing the temporary URL or using sensitive data. The app has open signup and provider keys are stored in SQLite.

Access /etc/ragbot.env privately as root on the VM for the generated admin password. Keep this file private. Configure a chat key in Providers. The first upload downloads the embedding model. Confirm a TXT upload reaches Ready and check the chat response. The health endpoint alone cannot verify the worker.

## Operations

The install script is for a dedicated VM. It writes the Caddy configuration and adds swap on a host without swap. Logs are available through `sudo journalctl -u ragbot-api -u ragbot-worker -u caddy`. If provisioning stops partway through, inspect the VM, firewall rule and disk in Compute Engine before retrying. Created resources can still accrue charges.

Back up /var/lib/ragbot/app.db with SQLite's backup command and protect /etc/ragbot.env separately. Deleting the VM leaves the boot disk in place for recovery. After backing up, separately remove any unwanted retained disk and the ragbot-web rule when retiring the deployment.
