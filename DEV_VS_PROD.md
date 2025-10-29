# Development vs Production

## 🔧 Local Development

In development, the apps run on **separate ports** and are **completely independent**:

```
┌─────────────────────────────────────┐
│  http://localhost:7970              │
│  SPA Main (Vite + React)            │
│  - Serves: /, /about, etc.          │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  http://localhost:3001              │
│  Next.js Products                   │
│  - Serves: /products                │
└─────────────────────────────────────┘
```

### How to Navigate Between Apps Locally:

1. **From SPA to Next.js**: Click "Products" link → Navigates to `localhost:3001/products`
2. **From Next.js to SPA**: Click "← Back to Main SPA" → Navigates to `localhost:7970`

**Why separate ports?**

- Each app runs its own dev server
- Hot reload works independently
- Easier debugging and development
- No build configuration needed

---

## 🚀 Production (Vercel)

In production, Vercel's edge network makes them appear as **one unified application**:

```
┌─────────────────────────────────────────────┐
│  https://your-app.vercel.app                │
│                                             │
│  Vercel Edge Network                        │
│  (reads microfrontends.json)                │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  /          → SPA Main              │   │
│  │  /about     → SPA Main              │   │
│  │  /products  → Next.js Products      │   │
│  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

### How it Works in Production:

1. User visits `https://your-app.vercel.app/products`
2. Vercel reads `microfrontends.json` from `spa-main`
3. Vercel routes `/products/*` to the `nextjs-products` deployment
4. User sees the Next.js page seamlessly
5. All other routes go to the SPA

**Key Benefits:**

- ✅ Single domain for users
- ✅ No CORS issues
- ✅ Seamless navigation (no page reloads)
- ✅ Each app deploys independently
- ✅ Zero downtime deployments

---

## 📝 Configuration

### `apps/spa-main/microfrontends.json`

This file tells Vercel how to route requests:

```json
{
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

- **spa-main**: Default app (catches all unmatched routes)
- **nextjs-products**: Explicitly handles `/products` and `/products/*`

### `apps/spa-main/vite.config.js`

Uses the Vercel microfrontends Vite plugin:

```js
import { microfrontends } from "@vercel/microfrontends/experimental/vite";

export default defineConfig({
  plugins: [react(), microfrontends()],
});
```

This plugin:

- Enables microfrontends support in Vite
- Only used in production builds
- No impact on local development

---

## 🧪 Testing Locally

### Test the SPA:

```bash
# Visit in browser
http://localhost:7970
```

### Test Next.js:

```bash
# Visit in browser
http://localhost:3001/products
```

### Test Both Together:

1. Run `npm run dev` from root
2. Open `http://localhost:7970` (SPA)
3. Click "Products" → Navigates to Next.js on port 3001
4. Click "Back" to return to the SPA on port 7970

---

## 🌐 Testing Production Routing

To test production-like routing locally, you would need to:

1. Build both apps
2. Deploy to Vercel preview environments
3. Link them in Vercel dashboard
4. Test the preview URL

OR use Vercel CLI:

```bash
# In spa-main
vercel

# In nextjs-products
vercel

# Link them in Vercel dashboard
```

---

## 💡 Key Takeaways

| Aspect              | Development                | Production            |
| ------------------- | -------------------------- | --------------------- |
| **Ports**           | 7970 (SPA), 3001 (Next.js) | Single domain         |
| **Navigation**      | Different ports            | Seamless routing      |
| **Routing**         | None - separate apps       | Vercel edge network   |
| **Config Used**     | Standard dev servers       | `microfrontends.json` |
| **User Experience** | Developer focused          | Single unified app    |

**Remember:** The magic happens on Vercel! Locally, they're just two independent apps. 🎉
