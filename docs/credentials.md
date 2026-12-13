# Saved provider credentials

The API encrypts saved chat and embedding keys with Fernet before writing them to SQLite or MongoDB. Decryption checks the account and credential field. The browser receives saved-state indicators only. Saving a different provider clears the old key for that field unless you supply a replacement. Changing only the model keeps the existing key.

## Local SQLite

Run `.venv/bin/python -m backend.credentials` after configuring the database and before starting the API and worker. This creates an owner-only key at `~/.config/custom-ai-bot/provider.key` if needed. It encrypts existing credentials in a transaction, validates existing encrypted fields and can be rerun. An explicit `PROVIDER_ENCRYPTION_KEY` takes precedence.

Back up the key securely and separately from the database. Losing the key prevents recovery of saved credentials. A database copy made before migration may contain plaintext. Protect older backups and rotate provider keys if exposure is suspected. Environment variables, uploads and chat history are outside this field encryption.

## Hosted or shared databases

1. Back up the durable database. Pause writes from old builds during migration. Verify that the configured connection targets the intended persistent database.
2. Create a dedicated Fernet key using `cryptography.fernet.Fernet.generate_key()`. Supply its URL-safe text value through a secrets manager as `PROVIDER_ENCRYPTION_KEY` to the API, migration process and worker. Keep it independent from the session secret. Never commit this key.
3. From a trusted environment with the same database configuration, run `python -m backend.credentials`. MongoDB updates are conditional per field. A repeat run should report zero fields changed.
4. Start the updated services together. Confirm readiness and verify settings with a test account. Keep the original encryption key available during any planned key migration. Changing the environment value alone does not rotate encrypted data.

The migration refuses to write credentials to a fallback SQLite database when MongoDB was requested. For the cryptographic API see the [Fernet documentation](https://cryptography.io/en/latest/fernet/).
