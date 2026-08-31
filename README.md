# Workshoply

## Live Demo
https://workshoply-five.vercel.app/

A paid workshop registration platform built with Next.js, Auth.js, PostgreSQL/Prisma, Stripe Checkout, and SMTP email.
## Included flows

- Google and GitHub OAuth sign-in; passwords are never collected.
- Stripe Checkout in test mode for a single workshop ticket.
- Signed Stripe webhook verification before a registration becomes `PAID`.
- Idempotent confirmation-email delivery after successful payment.
- Database-backed roles; addresses in `ADMIN_EMAILS` are promoted to `ADMIN` at sign-in.
- Server-protected `/admin` page and `/api/admin/registrations` endpoint.

## Run locally

1. Copy `.env.example` to `.env` and fill in the OAuth, Stripe, PostgreSQL, and optional SMTP credentials.
2. Install packages: `npm install`
3. Create the database schema: `npm run prisma:migrate -- --name init`
4. Start the app: `npm run dev`
5. Forward Stripe events while testing: `stripe listen --forward-to localhost:3000/api/stripe/webhook`; copy the provided signing secret to `STRIPE_WEBHOOK_SECRET`.

For Stripe test checkout, use card number `4242 4242 4242 4242`, any future expiry, and any CVC.

## OAuth redirect URLs

Configure both providers with `http://localhost:3000/api/auth/callback/<provider>` while developing:

- Google: `/api/auth/callback/google`
- GitHub: `/api/auth/callback/github`

Set the equivalent production URL before deploying. In production, configure the Stripe webhook endpoint as `https://your-domain/api/stripe/webhook` and subscribe to `checkout.session.completed`.

## Security notes

The browser never receives the Stripe secret key. Checkout creation checks the authenticated server session. The webhook is verified using Stripe’s raw request body and signing secret. The administrator list is enforced both in the UI route and the API route; don’t rely on hiding the link in the page.
