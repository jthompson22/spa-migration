# Vercel Microfrontends Demo

A simple demonstration of **Vercel Microfrontends** showing how to incrementally migrate from a legacy SPA (Vite + React) to a modern Next.js application.

## 📁 Monorepo Structure

```
spa-migration/
├── package.json        # Root package.json with npm workspaces
├── apps/
│   ├── spa-main/      # Legacy SPA (Vite + React) - Default Application
│   │   ├── microfrontends.json   # Microfrontends configuration
│   │   ├── src/
│   │   └── package.json
│   └── nextjs-products/  # Next.js Microfrontend - Products Section
│       ├── app/
│       ├── next.config.js  # With withMicrofrontends wrapper
│       └── package.json
└── README.md
```

**Why Monorepo?**

- Single `npm install` for all dependencies
- Run both apps with one command: `npm run dev`
- Easier to share code/configs between apps
- Better for teams working on related applications

## 🎯 Demo Purpose

This demo showcases:

- **Incremental migration** from SPA to Next.js
- **Path-based routing** between microfrontends
- **Independent deployments** for each application
- **Seamless navigation** between legacy and modern code

## 🚀 Quick Start

### 1. Install All Dependencies (One Command!)

```bash
# Install all dependencies for both apps
npm install
```

This installs dependencies for both `spa-main` and `nextjs-products` thanks to npm workspaces!

### 2. Run Both Apps (One Command!)

```bash
# Run both apps in parallel from the root
npm run dev
```

This starts:

- **Main SPA** on `http://localhost:5173` (Vite)
- **Next.js Products** on `http://localhost:3001`

**Or run individually:**

```bash
npm run dev:spa      # Just the SPA
npm run dev:nextjs   # Just Next.js
```

### 3. Test the Demo

1. Open browser to `http://localhost:7970`
2. Click **"Products"** in the navigation
3. See the Next.js microfrontend in action!

**Note**: In development, both apps run on different ports. Vercel's edge network handles routing seamlessly in production.

## 🌐 Deploy to Vercel

### Step 1: Deploy Both Apps

From the monorepo root, deploy each app:

```bash
# Deploy main SPA
cd apps/spa-main
vercel

# Deploy Next.js app
cd ../nextjs-products
vercel
```

### Step 2: Get Production URLs

After deployment, note your production URLs:

- SPA: `https://spa-main-xxx.vercel.app`
- Next.js: `https://nextjs-products-xxx.vercel.app`

### Step 3: Configure Microfrontends

In `apps/spa-main/microfrontends.json`, update the fallback URL if needed:

```json
{
  "applications": {
    "spa-main": {
      "development": {
        "fallback": "https://your-spa-main-url.vercel.app"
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

### Step 4: Link Applications

On Vercel dashboard:

1. Go to your `spa-main` project settings
2. Navigate to "Microfrontends" tab
3. Link the `nextjs-products` application

## 🎨 How It Works

### Default Application (spa-main)

- Serves as the **default application**
- Handles all routes except `/products/*`
- Contains `microfrontends.json` configuration
- Uses `@vercel/microfrontends/experimental/vite` plugin

### Microfrontend (nextjs-products)

- Handles **only `/products` routes**
- Standard Next.js 15 setup with App Router
- Can be deployed and updated independently
- Uses modern features like Server Components

### Routing

When a user navigates:

- `/` → Served by SPA (Vite)
- `/about` → Served by SPA (Vite)
- `/products` → **Routed to Next.js microfrontend**
- `/products/*` → **Routed to Next.js microfrontend**

## 📚 Key Concepts

### microfrontends.json

Located in the default application (`spa-main`), this file defines:

- Which paths route to which applications
- Development fallback URLs
- Application groupings

### Vercel Build Configuration

Each app needs a `basePath` matching the Vercel application name:

- SPA: `basePath: '/vc-ap-spa-main/'`
- Next.js: `basePath: '/vc-ap-nextjs-products/'`

### Independent Deployments

Each application can be:

- Developed by different teams
- Deployed independently
- Use different frameworks/versions
- Have separate CI/CD pipelines

## 🔄 Migration Strategy

1. **Start**: Keep existing SPA running (everything works as-is)
2. **Migrate one route**: Move `/products` to Next.js
3. **Test**: Verify routing and functionality
4. **Repeat**: Gradually migrate more routes
5. **Complete**: Eventually replace entire SPA (optional)

## 📖 Learn More

- [Vercel Microfrontends Docs](https://vercel.com/docs/microfrontends)
- [Path Routing Guide](https://vercel.com/docs/microfrontends/path-routing)
- [Vite Quickstart](https://vercel.com/docs/microfrontends/quickstart?framework=vite)
- [@vercel/microfrontends Package](https://www.npmjs.com/package/@vercel/microfrontends)
- See `ARCHITECTURE.md` for detailed architecture explanation

## 💡 Benefits

- ✅ **Zero downtime** migrations
- ✅ **Reduced risk** - migrate incrementally
- ✅ **Team autonomy** - work independently
- ✅ **Modern features** - use latest Next.js capabilities
- ✅ **Better performance** - SSR for critical routes
- ✅ **Flexibility** - mix different frameworks

---

**Note**: This is a simplified demo. In production, you'd also implement:

- Shared state management (if needed)
- Consistent styling/theming
- Authentication flows
- Error boundaries
- Analytics tracking
