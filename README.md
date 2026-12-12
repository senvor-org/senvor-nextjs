# Senvor with Next.js

Export SENVOR_API_KEY in the server environment. Use a fresh test key (sv_test_…) from your project. Never commit a real key.

Copy app/api/welcome/route.ts into your existing Next.js project. Use a local development environment.

Send from the server only: a Route Handler, a Server Action or an API route. Never import your key into a client component. POST JSON containing email, name and userId to /api/welcome. The example route requires a test key.

POST JSON with email, name and userId to /api/welcome in your local Next.js app.

Check Deliveries for the test message. No email should arrive in the recipient inbox. For HTTP samples, reuse an idempotency key only for identical retries.

Before production, authenticate callers, validate input, choose a verified sender, and derive the recipient from trusted account data.

https://www.usesenvor.com/docs/send-with-nextjs/
