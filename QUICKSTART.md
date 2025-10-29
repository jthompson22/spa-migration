# 🚀 Quick Start Guide

## Step 1: Install Dependencies (1 minute)

```bash
# One command installs everything!
npm install
```

## Step 2: Run Both Apps Locally (30 seconds)

```bash
# One command runs both apps in parallel!
npm run dev
```

This starts:

- **Main SPA** on `http://localhost:5173`
- **Next.js Products** on `http://localhost:3001`

## Step 3: Test the Demo

**Option 1: Test the SPA (Main App)**

1. Open browser to `http://localhost:5173`
2. Click on **"Products"** link
3. Navigate to the products route

**Option 2: Test Next.js Directly**

1. Open browser to `http://localhost:3001/products`
2. See the Next.js products page directly
3. Or go to `http://localhost:3001` to see the Next.js root page

## What You'll See

- **Home Page** (Vite + React SPA) - Purple gradient background
- **Products Page** (Next.js) - Pink gradient background with product cards

## Deploy to Vercel (5 minutes)

### Option A: Using Vercel CLI

```bash
# Deploy SPA
cd apps/spa-main
vercel --prod

# Deploy Next.js
cd ../nextjs-products
vercel --prod
```

### Option B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Import `spa-main` project → Deploy
3. Import `nextjs-products` project → Deploy
4. In `spa-main` settings → Microfrontends tab → Link `nextjs-products`

## 🎉 Done!

Your microfrontends demo is running. The main SPA handles most routes, while `/products` is independently served by Next.js.

---

## 📦 Monorepo Benefits

This demo uses **npm workspaces** for a monorepo structure:

- ✅ Single `npm install` for everything
- ✅ Run both apps with one `npm run dev` command
- ✅ Share dependencies and reduce duplication
- ✅ Easier to manage related applications

## 🏗️ How It Works

**Local Development:**

- SPA runs on `http://localhost:5173`
- Next.js runs on `http://localhost:3001`
- Navigate between them manually

**Production (Vercel):**

- Vercel reads `microfrontends.json` from `spa-main`
- Automatically routes `/products/*` to Next.js
- All other routes go to the SPA
- Users see one seamless application!

**⚠️ Important:** In development, clicking "Products" navigates to `localhost:3001` (different port). In production on Vercel, everything is on a single domain!

**Pro tip**: See `DEV_VS_PROD.md` for detailed explanation of how this works.
