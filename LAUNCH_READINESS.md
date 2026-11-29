# Launch readiness — work in progress

## Admin setup
1. First apply `supabase/admin-setup.sql` in a test Supabase project. The private admins table must not be exposed to clients.
2. Find the intended owner's UUID in Supabase Authentication > Users and verify it belongs to the owner. In the SQL editor only, run the separate owner assignment command documented at the bottom of the SQL file, replacing its placeholder with the verified UUID. Never infer admin status from a username or editable metadata.
3. Deploy the app and test `admin.html`: an admin can see aggregate counts; a signed-out user and an ordinary account must be rejected. This is an initial read-only overview, not a user-management system. No owner is automatically assigned.
4. Before production, independently review the SECURITY DEFINER function and test role policies and direct RPC access. Application UI checks are not authorization. Do not grant client access to the private table.

## Support, privacy and terms
The published information pages are expressly drafts. Replace them before launch with accurate operator identity, verified support contact, handling and deletion requests, data processors, retention periods, payment and refund/cancellation rules and jurisdiction-specific requirements; obtain professional review. No support inbox was created.

## Backup and recovery
- Check Supabase plan backup availability and retention for the actual project. Arrange encrypted offsite backups and document who can restore them.
- Database backups are not a backup of Storage object bytes: plan and test a separate backup for private profile photos and other objects. See https://supabase.com/docs/guides/platform/backups.
- Keep backup secrets outside GitHub. Limit access and define retention; test a restore in a separate project, including users, profiles, learning progress and photo files. Record a successful restore before launch.
- The site's manual progress backup is not an operational database backup. Verify restore and conflicts across two devices.

## Security review: current findings
- BLOCKER: paid lesson files remain in the public static build; the lock is a removable interface overlay and is not authorization. Move private content to an access-controlled backend and test direct access.
- BLOCKER: payment providers are previews; implement secure server-created orders, verified webhooks, replay/idempotency protection, payment lifecycle handling and refunds before accepting money.
- BLOCKER: one-device behavior is best-effort; existing access tokens can remain valid until expiry, and client-side logout is bypassable. Enforce authorization for protected operations on the server.
- Verify RLS and storage policies on every exposed table/bucket with two users, anon, expired subscription and admin/non-admin tests. Review grants and security definer functions, and use Supabase Security Advisor.
- Set up custom SMTP, correct redirect URLs and authentication rate limits; live-test signup, confirmation, reset and profile photos without using production customer data.
- Review CDN supply-chain and content security policies, security headers, monitoring and incident response; keep service-role keys and payment secrets out of frontend and git. Protect admin and provider accounts with MFA.
- Verify data deletion and export, cookie/session behavior, dependencies, rate limits, logging, alerts, backups and legal notices. Arrange independent security and language review before inviting paying users.
