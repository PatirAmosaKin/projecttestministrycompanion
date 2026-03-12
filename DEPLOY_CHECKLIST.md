# Netlify Deployment Checklist

Use this checklist to ensure everything is ready before deploying.

## Pre-Deployment ✅

### Code Preparation
- [ ] All code committed to GitHub
- [ ] No uncommitted changes (`git status` shows clean)
- [ ] Branch is `main` (or your default branch)

### Local Testing
- [ ] App builds locally: `npm run build` ✅ PASSED
- [ ] No TypeScript errors: `npm run typecheck` ✅ PASSED
- [ ] No linting errors: `npm run lint` ✅ PASSED

### Configuration Files
- [ ] `netlify.toml` exists in project root ✅ EXISTS
- [ ] `package.json` has proper build commands ✅ CONFIGURED
- [ ] `.env` file has local Supabase credentials ✅ CONFIGURED

### Documentation
- [ ] Read QUICK_START_NETLIFY.md ✅ AVAILABLE
- [ ] Read ROUTING.md for understanding ✅ AVAILABLE
- [ ] Understand how routes work ✅ DOCUMENTED

## Netlify Setup ✅

### Account & Project
- [ ] Netlify account created (netlify.com)
- [ ] GitHub account connected to Netlify
- [ ] Repository selected for deployment

### Environment Variables
In Netlify Site Settings → Environment, add:

```
VITE_SUPABASE_URL     = [Your Supabase URL]
VITE_SUPABASE_ANON_KEY = [Your Supabase Anon Key]
```

- [ ] VITE_SUPABASE_URL added
- [ ] VITE_SUPABASE_ANON_KEY added
- [ ] Both values copied from Supabase correctly (no extra spaces)

### Build Settings
- [ ] Build command: `npm run build` ✅ CONFIGURED
- [ ] Publish directory: `dist` ✅ CONFIGURED
- [ ] Auto-deploy on GitHub push enabled ✅ ENABLED

## Route Testing ✅

### All Routes Working
Test after deployment is complete:

- [ ] `/` loads Dashboard
- [ ] `/login` shows Login page
- [ ] `/signup` shows Sign up form
- [ ] `/ministry-time` accessible
- [ ] `/return-visits` accessible
- [ ] `/bible-studies` accessible
- [ ] `/monthly-report` accessible
- [ ] `/reminders` accessible

### Route Behavior
- [ ] Clicking navigation links works
- [ ] Typing URL directly works (no 404)
- [ ] Page refresh keeps same page (no 404)
- [ ] Back/forward buttons work
- [ ] Unknown routes redirect to home (`/`)
- [ ] Protected routes redirect to login if not authenticated

## Authentication Testing ✅

### Login/Signup
- [ ] Signup creates new account
- [ ] Login with correct credentials works
- [ ] Login with wrong credentials shows error
- [ ] Logout redirects to login page

### Protected Routes
- [ ] Protected routes redirect to `/login` when not authenticated
- [ ] Protected routes load after logging in
- [ ] User data loads correctly

## Performance Testing ✅

### Load Times
- [ ] First page load completes in < 3 seconds
- [ ] Navigation between pages is instant
- [ ] No visual lag or stalling

### Browser Console
- [ ] No JavaScript errors in console
- [ ] No 404 errors for any resources
- [ ] No warnings (other than minor ones)

### Caching (DevTools → Network)
- [ ] `index.html` has Cache-Control: max-age=3600
- [ ] `/assets/*.js` has Cache-Control: max-age=31536000
- [ ] `/assets/*.css` has Cache-Control: max-age=31536000
- [ ] `service-worker.js` has Cache-Control: max-age=0

## Deployment Verification ✅

### Site Status
- [ ] Netlify shows "Published" status
- [ ] Build logs show successful completion
- [ ] No errors in build output

### URL & Access
- [ ] Site accessible at `https://your-site.netlify.app`
- [ ] HTTPS working (green lock in browser)
- [ ] Site loads in Chrome
- [ ] Site loads in Firefox
- [ ] Site loads in Safari
- [ ] Site responsive on mobile

### Supabase Connection
- [ ] App connects to Supabase database
- [ ] Authentication works
- [ ] Data loads from database
- [ ] New data can be created

## Post-Deployment ✅

### Final Checks
- [ ] All team members can access the site
- [ ] No console errors on any page
- [ ] No database errors
- [ ] Authentication state persists

### Documentation
- [ ] Team knows how to make changes
- [ ] Team knows how to redeploy (just push to GitHub)
- [ ] Team knows where to check logs (Netlify dashboard)

### Monitoring
- [ ] Netlify analytics enabled
- [ ] Error tracking set up (if using Sentry, etc.)
- [ ] Performance monitored

## Optional Enhancements

### Customization
- [ ] Custom domain configured (if applicable)
- [ ] Custom domain DNS pointing correctly
- [ ] SSL certificate auto-renewed (Netlify default)

### Analytics
- [ ] Netlify Analytics enabled
- [ ] Google Analytics configured (if desired)
- [ ] Custom event tracking set up (if needed)

### Backups & Security
- [ ] Supabase automated backups enabled
- [ ] Database RLS policies configured
- [ ] API keys secured (never in code)

## Troubleshooting Checklist

### If you see 404 errors:
- [ ] Check that netlify.toml exists in repo
- [ ] Redeploy the site in Netlify
- [ ] Clear browser cache
- [ ] Try incognito/private mode
- [ ] Check build logs for errors

### If environment variables aren't working:
- [ ] Verify variable names are exact (case-sensitive)
- [ ] Check values don't have extra spaces
- [ ] Redeploy after adding variables
- [ ] Clear browser cache
- [ ] Check browser console for errors

### If site won't build:
- [ ] Check build logs in Netlify
- [ ] Run `npm run build` locally to verify
- [ ] Check TypeScript: `npm run typecheck`
- [ ] Look for missing dependencies in package.json
- [ ] Verify Node version matches locally and on Netlify

### If authentication doesn't work:
- [ ] Verify Supabase URL is correct
- [ ] Verify Anon Key is correct (not Secret Key)
- [ ] Check browser console for errors
- [ ] Verify Supabase auth is enabled
- [ ] Check RLS policies in Supabase

## Quick Deployment Flow

1. **Prepare** (5 min)
   - [ ] Code ready and tested locally
   - [ ] All changes committed to GitHub
   - [ ] netlify.toml in place

2. **Push** (1 min)
   - [ ] `git push origin main`
   - [ ] Push completes

3. **Setup Netlify** (5 min)
   - [ ] Create new site from Git
   - [ ] Select GitHub repository
   - [ ] Verify build settings
   - [ ] Add environment variables

4. **Deploy** (2 min)
   - [ ] Trigger deploy manually or wait for automatic
   - [ ] Monitor build progress
   - [ ] Verify deployment succeeds

5. **Test** (5 min)
   - [ ] Visit site URL
   - [ ] Test all routes
   - [ ] Verify no 404 errors
   - [ ] Test authentication

**Total time: ~20 minutes**

## Emergency Contacts

### Need Help?
- Netlify Support: https://support.netlify.com
- Netlify Community: https://community.netlify.com
- React Router Docs: https://reactrouter.com
- Supabase Docs: https://supabase.com/docs

## Deployment Sign-Off

**Developer Name:** ________________

**Date:** ________________

**All Checks Passed:** YES ☐ / NO ☐

**Notes:**

_________________________________

_________________________________

---

**Ready to Deploy!** 🚀

Your Ministry Companion app is configured and ready for Netlify deployment.

Follow QUICK_START_NETLIFY.md for step-by-step instructions.
