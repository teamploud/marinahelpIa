# Subscription App

A simple subscription website with email/password authentication, Stripe payments, and subscription access control.

## What is included

- User registration and login
- Secure sessions with JWT cookies
- Free and premium plans
- Stripe subscription checkout with monthly/yearly billing
- Stripe customer portal support
- Protected API routes and private dashboard pages

## Install and run locally

1. Open Visual Studio Code and open the `subscription-app` folder.
2. Install Node.js and npm on your Mac.
   - Recommended: install `nvm` and use it to install Node.js LTS.

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \ . "$NVM_DIR/nvm.sh"
nvm install --lts
nvm use --lts
```

3. Copy `.env.example` to `.env`.

```bash
cp .env.example .env
```

4. Fill in your MongoDB connection string and Stripe credentials.
   - If you do not have a local MongoDB server yet, use MongoDB Atlas or install MongoDB Community Edition.
   - Example MongoDB URI:

```text
MONGODB_URI=mongodb://127.0.0.1:27017/subscription-app
```

5. Install dependencies:

```bash
npm install
```

6. Start the server:

```bash
npm run dev
```

7. Open the app in your browser:

```text
http://localhost:3000
```

## Stripe setup

1. Create a Stripe account at https://stripe.com.
2. In the Stripe Dashboard, create a Product named `Premium Plan`.
3. Add two Prices for that product:
   - Monthly recurring price
   - Yearly recurring price
4. Copy the generated price IDs and paste them into `.env` as `STRIPE_PRICE_MONTHLY` and `STRIPE_PRICE_YEARLY`.
5. In the Developers > Webhooks section, create a webhook endpoint for your local server:
   - URL: `http://localhost:3000/webhooks/stripe`
   - Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
6. Copy the webhook signing secret and paste it into `.env` as `STRIPE_WEBHOOK_SECRET`.

## Local webhook testing with Stripe CLI

If you use the Stripe CLI while running the server locally:

```bash
stripe listen --forward-to localhost:3000/webhooks/stripe
```

## Deployment notes

- Deploy this app to any Node.js host.
- Set the same environment variables in production.
- Configure your Stripe webhook endpoint to point to the deployed server URL.
- Use the production Stripe secret key in environment variables.
