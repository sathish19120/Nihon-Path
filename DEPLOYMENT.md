# Deployment preparation — not activated

The Docker configuration runs one Node application with a persistent SQLite volume behind Caddy HTTPS. It is a standalone deployment, not Sites static hosting. No hosting account, domain, sender or owner has been provisioned by creating these files.

## Required decisions

- Which email address belongs to Sathish's owner account?
- Which domain/subdomain should host the app?
- Which verified domain and sender should deliver email?
- Which server/hosting account should run the containers, and what budget is approved?

Do not paste passwords, email API keys or server credentials into chat. Enter them through the host's private secret configuration or a permission-restricted `.env` on the server. Do not commit that file.

## Configure on your server

Install Docker with Compose, point the chosen domain to the server, and privately configure:

```dotenv
APP_DOMAIN=learn.your-domain.example
RESEND_API_KEY=enter-privately
MAIL_FROM=NihonPath <accounts@your-verified-domain.example>
```

These are placeholders. The email sending domain must first be verified with the email provider. SMTP credentials are not interchangeable with the configured Resend API key. Only ports 80 and 443 should be public; the app and database have no published ports. Ensure outbound access for email delivery and certificate issuance.

```sh
docker compose config --quiet
docker compose up --build -d
docker compose exec app node server/owner.mjs
```

The last command prompts for the owner email and hidden password. Do not include a password as a command-line argument. Finish email verification, then sign in as `sathish` and check Admin → Users. Never create an admin by editing browser storage or matching a public registration email alone.

## Acceptance checks before inviting learners

1. Confirm HTTPS and a healthy app container.
2. Register an ordinary test user and receive its verification email.
3. Verify the link is single-use and that password-reset emails arrive.
4. Confirm ordinary users cannot access `/api/admin/users`.
5. Confirm progress saved on one device appears on a second device after verification.
6. Confirm restart preserves accounts, photos and progress.
7. Verify a database backup can be restored to a separate test instance.

The container build has not been executed unless separately reported. Do not treat configuration files as proof of a deployed service.

## Backups and maintenance

Use SQLite's online backup API, or stop the application before taking a consistent copy of the entire account-data volume, including WAL files where present. Encrypt backups, restrict access, and test restores. Never run `docker compose down -v` against the live stack: it deletes persistent volumes. Deployment source archives intentionally exclude all runtime data and secrets.

The compose file uses major Node/Caddy image tags. Resolve and record tested image digests as part of the actual deployment. Arrange security updates, monitoring, email failure handling, retention policies, and an independent review before launch. Paid hosting/domain purchases and public launch still require the user's choice and approval.
