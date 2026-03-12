# Quick Start: Deploy to Netlify

Get your Ministry Companion app live on Netlify in 5 minutes.

## Step 1: Push to GitHub

Make sure your code is on GitHub (if not already):

```bash
git add .
git commit -m "Add Netlify routing configuration"
git push origin main
```

## Step 2: Go to Netlify

1. Visit [app.netlify.com](https://app.netlify.com)
2. Click "New site from Git"
3. Select "GitHub" and authorize Netlify
4. Find and select your Ministry Companion repository

## Step 3: Configure Build Settings

Netlify automatically detects your `netlify.toml` file. You should see:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** Will use the latest (or check your `.nvmrc`)

Click "Deploy site" to proceed.

## Step 4: Add Environment Variables

Once the site is created:

1. Go to **Site Settings** → **Environment**
2. Click **Add environment variables**
3. Add these variables (get values from your Supabase dashboard):

```
VITE_SUPABASE_URL     = https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY = your-anon-key-here
```

## Step 5: Trigger Redeploy

1. Go to **Deployments**
2. Click on the most recent deployment
3. Click **Trigger deploy** → **Deploy site**

Wait about 1-2 minutes for the build to complete.

## That's It!

Your app is now live! You'll get a URL like:

```
https://your-site.netlify.app
```

## Test It Works

Try these URLs to verify routing works:

- `https://your-site.netlify.app/` → Dashboard
- `https://your-site.netlify.app/login` → Login page
- `https://your-site.netlify.app/ministry-time` → Ministry time page
- `https://your-site.netlify.app/bible-studies` → Bible studies page

If these all work without 404 errors, routing is configured correctly!

## Automatic Deployments

Every time you push to GitHub, Netlify automatically:
1. Detects the change
2. Runs `npm run build`
3. Deploys the new version

No manual deployment needed!

## Troubleshooting

### 404 Errors on Page Refresh

If refreshing shows 404, the routing isn't working. Check:

1. **File exists:** Make sure `netlify.toml` is in your repo root
2. **Redeployed:** Did you trigger a redeploy after adding the file?
3. **Cache:** Try a hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Build Failed

Check the build log (Netlify shows error details). Common issues:

- Missing environment variables → Add them in Site Settings → Environment
- TypeScript errors → Run `npm run typecheck` locally
- Missing dependencies → Check `package.json`

### Environment Variables Not Working

If your app says "Supabase not configured":

1. Verify variables are in **Site Settings → Environment**
2. Redeploy the site
3. Clear browser cache
4. Check variable names are exact (case-sensitive)

### Performance Issues

Netlify automatically optimizes caching:
- HTML refreshes every 1 hour
- CSS/JS cached for 1 year (unless you update)
- Service worker never cached

If you need faster updates, adjust cache times in `netlify.toml`.

## Next Steps

### Custom Domain

To use your own domain:

1. **Site Settings** → **Domain Management**
2. **Add custom domain**
3. Follow DNS instructions
4. HTTPS is automatic (free)

### Analytics

Netlify provides analytics:
- **Analytics** tab in dashboard
- See page views, errors, performance
- Monitor user activity

### Continuous Deployment

Any push to GitHub triggers deployment:

```bash
git add .
git commit -m "Update feature"
git push origin main  # Netlify automatically deploys!
```

## Advanced: Custom Redirects

Need special routing rules? Edit `netlify.toml`:

```toml
# Redirect old URLs to new ones
[[redirects]]
  from = "/old-page"
  to = "/new-page"
  status = 301

# Proxy requests to external API
[[redirects]]
  from = "/api/*"
  to = "https://external-api.com/:splat"
  status = 200
```

## Advanced: Edge Functions

Add serverless functions without extra servers:

1. Create `netlify/functions/hello.js`
2. Deploy automatically with your app
3. Call from frontend at `/api/hello`

See [Netlify Functions docs](https://docs.netlify.com/functions/overview/) for examples.

## Links

- [Netlify Dashboard](https://app.netlify.com)
- [Netlify Docs](https://docs.netlify.com/)
- [Your Site Status](https://app.netlify.com) (check deployments)
- [Supabase Dashboard](https://app.supabase.com)

## Support

Having issues? Try:

1. Check the build logs in Netlify
2. Read error messages carefully
3. Search [Netlify Docs](https://docs.netlify.com/)
4. Ask in [Netlify Community](https://community.netlify.com/)

---

You're all set! Your app is live and auto-deploys with every GitHub push.
