# SPA Main App

This is the **default application** - a Vite + React SPA with Vercel microfrontends support.

## Key Points

- ✅ Uses `@vercel/microfrontends/experimental/vite` plugin
- ✅ Contains `microfrontends.json` to configure routing in production
- ✅ Runs on port 5173 in development
- ✅ Handles all routes EXCEPT `/products/*`

## Deploy to Vercel

```bash
cd apps/spa-main
vercel
```

When deploying, Vercel will:
1. Read `microfrontends.json`
2. Understand this is the default app
3. Route `/products/*` to the Next.js app
4. Serve everything else from this app

