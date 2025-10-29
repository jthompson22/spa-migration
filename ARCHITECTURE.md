# Microfrontends Architecture

## Overview

This demo uses **Vercel Microfrontends** for path-based routing between applications.

```
User Request
     ↓
Vercel Edge Network
     ↓
Reads microfrontends.json
     ↓
Routes based on path:
  • /products/* → Next.js App
  • everything else → SPA
```

## Configuration Files

### 1. `apps/spa-main/microfrontends.json`

This is the **routing configuration** read by Vercel:

```json
{
  "$schema": "https://openapi.vercel.sh/microfrontends.json",
  "applications": {
    "spa-main": {
      "development": {
        "fallback": "https://spa-main.vercel.app"
      }
    },
    "nextjs-products": {
      "routing": [
        {
          "group": "products",
          "paths": ["/products", "/products/:path*"]
        }
      ]
    }
  }
}
```

**Key points:**
- `spa-main` is the **default** (catches all unmatched routes)
- `nextjs-products` defines **explicit paths** it handles
- Only used in **production** by Vercel

### 2. `apps/spa-main/vite.config.js`

Uses the experimental Vite plugin:

```js
import { microfrontends } from "@vercel/microfrontends/experimental/vite";

export default defineConfig({
  plugins: [
    react(),
    microfrontends(), // Enables Vercel microfrontends support
  ],
});
```

### 3. `apps/nextjs-products/next.config.js`

Standard Next.js config - no special microfrontends setup needed!

```js
const nextConfig = {
  // Standard Next.js configuration
};
```

## Development vs Production

### Local Development

```
SPA Main:         http://localhost:5173
Next.js Products: http://localhost:3001
```

- Apps run independently on different ports
- Navigate between them manually
- Great for development and debugging

### Production (Vercel)

```
Your Domain: https://your-app.vercel.app

/              → SPA (spa-main)
/about         → SPA (spa-main)
/products      → Next.js (nextjs-products)
/products/123  → Next.js (nextjs-products)
```

- Single domain for users
- Vercel's edge network handles routing
- Seamless navigation between apps
- Each app deploys independently

## Deployment Flow

### 1. Deploy Both Apps Separately

```bash
# Deploy SPA
cd apps/spa-main
vercel --prod

# Deploy Next.js
cd apps/nextjs-products
vercel --prod
```

### 2. Link in Vercel Dashboard

1. Go to `spa-main` project settings
2. Click "Microfrontends" tab
3. Link `nextjs-products` application

### 3. Vercel Does the Magic

- Reads `microfrontends.json` from `spa-main`
- Configures edge routing
- Routes `/products/*` to `nextjs-products`
- Everything else goes to `spa-main`

## Benefits

### 🚀 Independent Deployments
- Deploy products without touching main app
- Rollback independently if issues arise
- Different deployment schedules

### 👥 Team Autonomy
- Frontend team owns SPA
- Products team owns Next.js app
- Work in parallel without conflicts

### 🔧 Technology Freedom
- Use different frameworks
- Different React versions possible
- Upgrade independently

### 📈 Incremental Migration
- Migrate one route at a time
- Low risk, gradual approach
- Keep legacy code running

### ⚡ Performance
- Next.js routes get SSR/SSG
- SPA routes stay client-rendered
- Best tool for each job

## Common Patterns

### Adding More Microfrontends

1. Create new app in `apps/` directory
2. Deploy to Vercel
3. Update `microfrontends.json` in `spa-main`:

```json
{
  "applications": {
    "spa-main": { ... },
    "nextjs-products": { ... },
    "new-app": {
      "routing": [
        {
          "group": "feature",
          "paths": ["/feature/*"]
        }
      ]
    }
  }
}
```

4. Link in Vercel dashboard

### Shared Dependencies

Use the monorepo to share code:

```
apps/
├── spa-main/
├── nextjs-products/
└── shared/
    ├── components/
    ├── utils/
    └── types/
```

Reference shared code in package.json:

```json
{
  "dependencies": {
    "shared": "workspace:*"
  }
}
```

## Learn More

- [Vercel Microfrontends Docs](https://vercel.com/docs/microfrontends)
- [Path Routing](https://vercel.com/docs/microfrontends/path-routing)
- [Vite Quickstart](https://vercel.com/docs/microfrontends/quickstart?framework=vite)

