# Next.js Products App

This is a **microfrontend** - a standard Next.js app.

## Key Points

- ✅ This is a **normal** Next.js app - no special microfrontends code!
- ✅ Runs on port 3001 in development
- ✅ In production, Vercel routes `/products/*` here automatically
- ✅ Can be deployed independently from the main SPA

## Deploy to Vercel

```bash
cd apps/nextjs-products
vercel
```

After deploying, link it to the `spa-main` app in Vercel dashboard:
1. Go to `spa-main` project settings
2. Navigate to "Microfrontends" tab
3. Link this `nextjs-products` application

Vercel handles all the routing automatically!

