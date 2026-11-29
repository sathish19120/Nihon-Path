# Supabase migration: foundation only

The supplied project URL and publishable key identify the intended dedicated project. A publishable key is designed for client use; protect every exposed table with RLS. Never add a secret/service-role key to a browser bundle, repository or chat.

The draft SQL under `supabase/migrations/` creates isolated profile and progress tables with owner-only RLS and a private admin mapping. It has NOT been applied or tested against the remote project. Before running it, review the project, test policies using two separate authenticated users, and decide how to bootstrap the owner's verified user ID through a privileged operator workflow. Do not grant owner by username or user-controlled metadata.

Remaining implementation: replace the local account frontend and SQLite session endpoints with Supabase Auth, implement secure sign-up/verification, password recovery, profile photos and isolated progress including concurrent update handling, implement server-authorized admin actions, wire Vercel's deployment runtime and email delivery, and test access end-to-end. The existing UI locks do not protect content; paid content must be served only after server-side entitlement checks.

The repository currently contains a Dockerfile and Vercel may select its container runtime automatically. Do not deploy the existing SQLite backend as a durable cloud database. Existing local accounts/progress are not automatically transferred. No configuration has been changed on Supabase or Vercel and no site has been deployed by this draft.
