# Netlify Deployment Guide

This guide explains how to deploy Ministry Companion to Netlify with proper routing configuration.

## Prerequisites

- Netlify account (free at [netlify.com](https://netlify.com))
- GitHub repository with your code
- Supabase project configured

## Step 1: Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click "New site from Git"
3. Choose GitHub and authorize Netlify
4. Select your Ministry Companion repository
5. Click "Deploy site"

Netlify will automatically detect the `netlify.toml` file and use those settings.

## Step 2: Configure Environment Variables

1. In Netlify dashboard, go to Site Settings → Environment
2. Click "Add environment variables"
3. Add the following variables:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Get these values from your Supabase dashboard under Settings → API.

## Step 3: Trigger a Redeploy

1. Go to Netlify Dashboard
2. Click "Trigger deploy" → "Deploy site"
3. Wait for the build to complete (about 1-2 minutes)

Your site is now live at `your-site.netlify.app`

## How Routing Works

### Problem

Single Page Applications (SPAs) need special configuration because all routes should serve `index.html` to the browser, allowing React Router to handle the routing.

### Solution

The `netlify.toml` file handles this with a redirect rule:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This means:
- All requests (except static assets) are routed to `index.html`
- React Router then handles the route and displays the correct component
- No 404 errors for valid app routes

### Available Routes

All these URLs work correctly:

- `/` - Dashboard (home page)
- `/login` - Login page
- `/signup` - Sign up page
- `/ministry-time` - Ministry Time tracking
- `/return-visits` - Return Visits management
- `/bible-studies` - Bible Studies tracking
- `/monthly-report` - Monthly Report generator
- `/reminders` - Reminders settings

### How It Works

When you visit `https://your-site.netlify.app/ministry-time`:

1. Netlify receives the request
2. The redirect rule redirects to `/index.html`
3. Netlify serves `index.html` with status 200 (not a real redirect in the browser)
4. React Router in the browser reads the URL (`/ministry-time`)
5. React Router renders the correct component for that route
6. The page displays the Ministry Time section

## Cache Control

The `netlify.toml` also optimizes caching:

### HTML Files (1 hour)
```toml
[[headers]]
  for = "/*"
  Cache-Control = "public, max-age=3600"
```

HTML files are cached for 1 hour since they change frequently.

### Assets (1 year)
```toml
[[headers]]
  for = "/assets/*"
  Cache-Control = "public, max-age=31536000, immutable"
```

Assets (CSS, JS) have a long hash in their filename. They're cached for 1 year and never change since filenames change when content changes.

### Service Worker (No cache)
```toml
[[headers]]
  for = "/service-worker.js"
  Cache-Control = "public, max-age=0, must-revalidate"
```

Service worker is never cached so it can be updated immediately for PWA functionality.

## Deploying Changes

Every time you push to your GitHub repository:

1. Netlify automatically detects the change
2. Builds the site with `npm run build`
3. Deploys the `dist` folder to production
4. Your updates are live in ~1-2 minutes

No manual deployment needed!

## Troubleshooting

### 404 Errors on Refresh

**Problem:** You visit `/ministry-time`, it works, but refreshing the page shows 404.

**Solution:** This means the `netlify.toml` redirect isn't working. Check:
1. The file exists in your repository root
2. Netlify detected it (check Build & Deploy settings in dashboard)
3. Clear browser cache and try again

### Routes Not Working

**Problem:** Clicking a link works, but entering the URL directly shows 404.

**Solution:** Same as above - the redirect rule isn't being applied.

### Build Fails

**Problem:** Netlify shows "Build failed" in the dashboard.

**Solution:**
1. Check the build logs (click "Deploying" section)
2. Common issues:
   - Missing environment variables (add them in Site Settings → Environment)
   - TypeScript errors (run `npm run typecheck` locally)
   - Missing dependencies (check `package.json`)

### Environment Variables Not Working

**Problem:** App works but says "Supabase not configured."

**Solution:**
1. Verify variables are set in Site Settings → Environment
2. Redeploy the site (Netlify doesn't reload env vars automatically)
3. Clear browser cache
4. Check variable names match exactly (case-sensitive)

## Custom Domain

To use your own domain (e.g., `ministry-companion.com`):

1. In Netlify dashboard, go to Domain Settings
2. Click "Add custom domain"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Netlify provides free HTTPS certificate automatically

## Performance Tips

1. **Netlify Edge Functions** - For advanced caching rules
2. **Prerendering** - Cache static pages for faster load times
3. **CDN** - Netlify uses a global CDN for fast content delivery
4. **Build Optimization** - The `netlify.toml` already optimizes this

## Next Steps

1. Deploy to Netlify
2. Test all routes work correctly
3. Configure custom domain (optional)
4. Monitor performance in Netlify Analytics

## Support

- [Netlify Docs](https://docs.netlify.com/)
- [React Router Docs](https://reactrouter.com/)
- [Netlify Community](https://community.netlify.com/)

---

Your app is now ready to deploy to Netlify with proper routing!
