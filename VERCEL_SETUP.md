# Deploy NihonPath to Vercel

This is a static Vercel deployment with Supabase email/password authentication. The existing Node/SQLite backend remains available locally and with Docker Compose; its data and accounts are separate and are not automatically migrated.

1. Upload all the project files to the root of the GitHub repository. Remove the old root `Dockerfile` from GitHub: its replacement is `deploy/Dockerfile`.
2. In Vercel project settings, set Framework Preset to Other, Root Directory to `./`, and disable any dashboard build/output overrides that conflict with `vercel.json`. Redeploy the latest commit. The output is `vercel-output` and the build command is `node scripts/build-vercel.mjs`. The deployed website should no longer show the container build log.
3. Supabase Authentication > URL Configuration: set Site URL to `https://nihonpath-flame.vercel.app` and add `https://nihonpath-flame.vercel.app/login.html` to Redirect URLs. Add any other active domain and its login callback separately. Keep signup confirmation enabled. The sign-in page can request a fresh confirmation email; old or already used links cannot be reused.
4. Configure custom SMTP in Supabase Authentication for emails to real users. Before that, the default email service is for testing and has restrictions. No Resend environment variables are needed in Vercel for this static deployment.
5. Visit the site, create an account, confirm the email, and sign in with email and password. Existing SQLite users cannot sign in until they create a Supabase account.

Limitations: course progress remains in browser storage and does not sync between devices. Profile photos, admin roles and the old account dashboard are not migrated. Subscriptions and payments are not implemented. Lesson locks are a preview UI, not secure access control; paid material ships in public files. Do not accept payments or claim paid access is protected until server-side entitlements and protected content are implemented. No migration SQL is required for this version's login.

## Enable user profiles

Run the complete `supabase/profile-setup.sql` in the SQL Editor of the NihonPath Supabase project. It creates the profile table, a private avatar bucket, and per-user access policies. Deploy the updated files to Vercel. Signed-in users can then save their display name and upload or remove a JPEG, PNG or WebP profile photo (up to 5 MB). Existing login accounts do not need to be recreated. Test with two users before release. Learning progress, payments and administrator features remain separate work.

## Enable learning progress backup

Run `supabase/progress-setup.sql` in the NihonPath project's SQL Editor, then deploy the updated app. In My account, use Save progress to account on the first device and Restore from account on another device. Sync is manual; existing guest/browser progress is included only if the user chooses Save. Restore replaces this browser's learning data after confirmation and retains a local backup. If a newer account copy exists, saving is stopped to prevent overwriting it; resolve differences before restoring. Test with two accounts and devices before public use. This does not implement subscription access or secure premium lessons.

## Subscription foundation (not live)

`supabase/entitlements-foundation.sql` prepares an owner-readable entitlement table and a protected lesson table. It does not connect payments or move existing lesson content. The static website still publishes lesson content; running this SQL does not secure it. Do not accept payments until content is moved behind access checks and a tested, signature-verified payment integration manages entitlements. The SQL can be reviewed and applied in a test project; it does not grant subscriptions.

## Payment provider preview

Checkout lets visitors select Cashfree or Razorpay as a preview. Both remain disabled: there are no provider integrations, orders, subscriptions, webhooks, or payment collection. To activate either provider, provision merchant accounts and test credentials privately, implement server-side order/subscription creation, verify signed payment and webhook events, enforce idempotency, store entitlements server-side, secure lesson content, and validate the complete test-mode flow. Never put provider secret keys in the browser or repository.
