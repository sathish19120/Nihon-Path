# NihonPath backend — local beta

The existing cream/coral website now has a standalone Node.js server and SQLite database. The static-only account demo is retained for reference; `npm start` serves the real backend account screens instead.

## Start locally

Install Node.js 24 LTS. No npm dependencies are required.

```sh
cd nihonpath
npm test
npm start
```

Open `http://127.0.0.1:4173/`. The server binds to loopback by default. Database files are created in `.data/`, never in the public `dist/` folder. Restarting the server preserves them; deleting the workspace does not. Production needs a persistent data volume and backups.

To customize configuration, copy `.env.example` to `.env`, edit the values privately, and run:

```sh
node --env-file=.env server/start.mjs
```

Do not upload `.env`, `.data`, databases, email outboxes, or API keys to a source repository or distribute them in a project ZIP.

## Email verification and recovery

In development, messages are written to `.data/dev-mail.ndjson` on the server. They are **not delivered by email**. Open that private file on your own server to follow verification/reset links. Never publish this file, paste it into chat, or add a browser route to it; its messages contain account tokens. Links have the token in a URL fragment, which is removed by the account screen and submitted by a same-origin POST. Verification lasts 24 hours; reset lasts 30 minutes. Tokens are single-use and hashed in the token table. Reset invalidates all sessions.

For real delivery, supply `RESEND_API_KEY` and a verified `MAIL_FROM` sender through the host's secret manager. The adapter sends through Resend's documented email endpoint. Unsent queue items retry up to three times; monitor pending/failed deliveries before inviting users. A queue success means accepted by the provider, not confirmed inbox delivery. Expired link messages should be replaced by requesting a fresh link.

## Create Sathish's owner account

No owner password, owner email, or live credentials are included. Browser-demo accounts are not trusted or migrated automatically. Public registration always creates an ordinary User and reserves `sathish`.

Run the operator-only setup in a private interactive terminal against the same `DATA_DIR`:

```sh
npm run owner
# With custom configuration: node --env-file=.env server/owner.mjs
```

Enter the owner's email and a new password at the prompts. The password is hidden and is not passed as a command-line argument. Verify the owner's email before opening Admin → Users. Running setup again cannot replace an existing owner. Password recovery is the recovery path.

Admin access is checked by database role on every admin API request. Changing a username, client role property, or browser storage cannot grant server admin access. The initial admin feature is a read-only user overview, not account deletion or impersonation.

## Progress, profile and privacy

- Verified users' course completion, practice results and interview drafts are stored per user on the server.
- Browser caches are namespaced by server user ID. Existing shared demo/guest progress is not imported automatically.
- Optimistic progress versions reject conflicting writes. On conflict, sync pauses and retains an unsynced device draft; refresh loads server progress. A guided conflict resolution/import UI is future work.
- Profile, preferences and resized JPEG avatars are stored in the database. Email-address changes are deliberately unavailable until a verified change-email flow is implemented.
- Export excludes password hashes, session secrets and recovery tokens. User deletion cascades through the user's progress, tokens and messages. Owner deletion is disabled.
- Notifications include account security events. Learning reminder preferences are saved, but scheduled reminders are not implemented.

## Before public launch

This is a tested local beta, not an audited authentication service. Obtain a security review and implement operational monitoring, restore-tested backups, privacy/terms/retention policies, bounce handling, and deployment controls before accepting public users or payments.

Production mode fails at startup without an HTTPS `APP_ORIGIN`, email credentials and sender. Run behind an HTTPS reverse proxy with the Node listener private; preserve the public `Origin` header. Set the exact public origin, a durable private `DATA_DIR`, `NODE_ENV=production`, and host-managed secrets. Secure HttpOnly SameSite cookies are used in production. This single-instance SQLite design needs a persistent filesystem; it is not a Cloudflare Worker or multi-instance database deployment. The current Sites static manifest does not deploy the Node backend: do not deploy `dist/` alone expecting authentication to work.

No public hosting, live email credentials, owner account, payments, or subscriptions have been activated by this change. A hosting account/domain and verified sending identity are the next configuration decisions. Cross-device use becomes available when this same server is deployed at a reachable HTTPS address.

## Checks and implementation references

`npm test` runs isolated API integration tests in temporary databases with fake email addresses and a private development outbox. No real email is sent. Coverage includes verification, CSRF/origin checks, reserved usernames, role enforcement, account isolation, optimistic progress conflicts, reset revocation, expired tokens, cookies and rate limits.

- Password hashing parameters follow the scrypt option in the [OWASP password storage guidance](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).
- Email adapter: [Resend Send Email API](https://resend.com/docs/api-reference/emails/send-email).
- Storage: Node.js 24's built-in `node:sqlite` API. Keep the runtime patched and retain the Node 24 constraint until a later runtime has been tested.
