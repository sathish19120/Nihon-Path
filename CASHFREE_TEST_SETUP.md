# Cashfree sandbox setup — no real payments

This is a one-time sandbox checkout prototype; it is not a Cashfree Subscriptions integration. It cannot activate a subscription. The Cashfree API endpoint and browser SDK are hard-coded to sandbox. Prices include an illustrative 18% tax estimate and must be reviewed before any real billing.

1. Deploy this version to Vercel. In Cashfree's test dashboard find the Payment Gateway test App ID and test secret. Never paste secrets in chat or commit them.
2. Under Vercel Project Settings > Environment Variables, add these to the environment serving the intended test deployment:
   - `CASHFREE_TEST_ENABLED` = `1`
   - `CASHFREE_TEST_APP_ID` = your Cashfree test App ID
   - `CASHFREE_TEST_SECRET` = your Cashfree test secret, marked sensitive
   - `SUPABASE_URL` = your project URL
   - `SUPABASE_PUBLISHABLE_KEY` = your Supabase publishable key
   - `APP_ORIGIN` = exact site origin, e.g. `https://nihonpath-flame.vercel.app` with no trailing slash
3. Redeploy after adding settings. If using a Vercel Preview deployment, its origin must exactly match APP_ORIGIN and Cashfree/Supabase redirect allowlists; use a stable URL.
4. Sign in with a verified email, open the plan page, choose Cashfree, enter an Indian mobile number used for the test, and click Try Cashfree test checkout. Use only Cashfree's documented sandbox payment methods. On return, the app checks status with the sandbox API; browser return alone is not proof of payment.
5. Test pending, failure and success, different users, changing devices and return URL behavior. This prototype stores the test order reference in this browser session; a different browser cannot verify it. The phone is sent to Cashfree for test order creation; it is not saved in NihonPath's database by this code.

No webhook, durable order ledger, auto-renewal, refunds, or entitlement updates are implemented. No premium content is protected yet. Never accept live payments until those features, appropriate privacy notices, reliable payment reconciliation, rate limits, and independent security review are complete. The sandbox-only code must be redesigned and reviewed for live usage.
