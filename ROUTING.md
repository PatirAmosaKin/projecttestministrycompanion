# Routing Configuration

This document explains how routing is configured in Ministry Companion.

## Architecture

The app uses **React Router v6** for client-side routing and **Netlify** for server-side configuration.

### Technology Stack

- **Frontend Router:** React Router v6
- **Server Config:** netlify.toml
- **Hosting:** Netlify
- **Build Tool:** Vite

## How It Works

### 1. URL Request Flow

```
User visits: https://your-site.netlify.app/ministry-time

↓ (Request sent to Netlify server)

Netlify checks: Is this /assets/* or a static file?
  → Yes: Serve the file directly
  → No: Apply redirect rule

↓ (Redirect rule matches "/*")

Netlify serves: /index.html (with status 200)

↓ (Browser loads index.html)

JavaScript loads and React Router starts

↓ (React Router checks current URL)

React Router renders: MinistryTime component

↓ (User sees the page they requested)
```

### 2. React Router Configuration

File: `src/App.tsx`

Routes defined:
- `/` → Dashboard
- `/login` → Login page
- `/signup` → Sign up page
- `/ministry-time` → Ministry time tracking
- `/return-visits` → Return visits management
- `/bible-studies` → Bible studies tracking
- `/monthly-report` → Monthly report generator
- `/reminders` → Reminders settings
- `/*` → Redirect to `/` (unknown routes)

### 3. Navigation

The Layout component uses React Router's `Link` components for navigation:

```typescript
import { Link } from 'react-router-dom';

<Link to="/ministry-time">Go to Ministry Time</Link>
```

This triggers React Router to change the URL without a full page reload.

### 4. Protected Routes

All app routes (except `/login` and `/signup`) are protected by the `ProtectedRoute` component, which checks if the user is authenticated before showing the page.

## Directory Structure

```
src/
├── App.tsx                    # Main router configuration
├── components/
│   ├── Layout/
│   │   └── Layout.tsx        # Navigation with React Router Links
│   ├── Dashboard/
│   │   └── Dashboard.tsx     # Home page
│   ├── Auth/
│   │   ├── Login.tsx         # /login route
│   │   └── SignUp.tsx        # /signup route
│   ├── MinistryTime/
│   │   └── MinistryTime.tsx  # /ministry-time route
│   ├── ReturnVisits/
│   │   └── ReturnVisits.tsx  # /return-visits route
│   ├── BibleStudies/
│   │   └── BibleStudies.tsx  # /bible-studies route
│   ├── MonthlyReport/
│   │   └── MonthlyReport.tsx # /monthly-report route
│   └── Reminders/
│       └── Reminders.tsx     # /reminders route
│
netlify.toml                  # Server-side routing rules
```

## Netlify Configuration

File: `netlify.toml`

### Redirect Rule
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This rule tells Netlify to serve `/index.html` for all requests (except static assets).

The `status = 200` is important - it means the browser never knows about the redirect. To the browser, it looks like `/ministry-time` is a real file.

### Cache Headers

```toml
[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=3600"
```

HTML is cached for 1 hour (users see updates within 1 hour of deployment).

```toml
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

CSS/JS are cached for 1 year (safe because filenames include hashes that change when content changes).

## URL Patterns

All URLs in the app:

| URL | Page | Authentication Required |
|-----|------|------------------------|
| `/` | Dashboard | Yes |
| `/login` | Login | No |
| `/signup` | Sign up | No |
| `/ministry-time` | Ministry time tracking | Yes |
| `/return-visits` | Return visits | Yes |
| `/bible-studies` | Bible studies | Yes |
| `/monthly-report` | Monthly report | Yes |
| `/reminders` | Reminders settings | Yes |

## Adding New Routes

To add a new page:

1. Create a new component in `src/components/YourFeature/YourFeature.tsx`

2. Import it in `src/App.tsx`:
```typescript
import YourFeature from './components/YourFeature/YourFeature';
```

3. Add a route in `src/App.tsx`:
```typescript
<Route
  path="/your-feature"
  element={
    <ProtectedRoute>
      <Layout>
        <YourFeature />
      </Layout>
    </ProtectedRoute>
  }
/>
```

4. Add navigation link in `src/components/Layout/Layout.tsx`:
```typescript
const navigation = [
  // ... existing items
  { name: 'Your Feature', icon: YourIcon, path: '/your-feature' },
];
```

## Development vs Production

### Development (Local)
- Run `npm run dev`
- React Router handles all routing in the browser
- Vite dev server redirects unknown routes to index.html automatically

### Production (Netlify)
- Built with `npm run build`
- Creates optimized `dist` folder
- Netlify serves files from `dist`
- Netlify's redirect rule handles unknown routes
- React Router handles routing in the browser

## Common Issues

### Issue: 404 error on page refresh
**Cause:** Netlify redirect rule not working
**Fix:**
1. Check `netlify.toml` exists in repo root
2. Redeploy the site
3. Clear browser cache

### Issue: Route works when clicking link, not when typing URL
**Cause:** Same as above
**Fix:** Same solution

### Issue: CSS/JS not loading after navigation
**Cause:** Asset paths incorrect
**Fix:** Ensure all imports use relative paths correctly
```typescript
// ✓ Correct
import './style.css';
import Layout from '../../components/Layout/Layout';

// ✗ Incorrect
import './style.css';
import Layout from '../Layout/Layout'; // Wrong relative path
```

### Issue: Authentication state lost on page refresh
**Cause:** AuthContext not persisting session
**Fix:** Check AuthContext properly initializes from Supabase session

## Testing Routes

To verify routing works correctly:

1. **Click navigation:** Sidebar links should work
2. **Type URL directly:** `https://your-site.netlify.app/ministry-time` should work
3. **Refresh page:** Same URL should still work
4. **Unknown route:** `/unknown-page` should redirect to `/`
5. **Authentication:** `/ministry-time` should redirect to `/login` if not authenticated

## Performance Optimization

Routes are automatically code-split by Vite during build:
- Each route's components load only when needed
- Reduces initial page load time
- Improves navigation speed

This is configured in `vite.config.ts` with manual chunk splitting.

## Migration from Old Routing

The app previously used local state (`useState` + `currentPage`). This has been replaced with React Router because:

1. **URL Persistence:** Users can bookmark and share links
2. **Browser History:** Back/forward buttons work
3. **Standard Practice:** Industry standard for SPAs
4. **SEO Friendly:** Better for search engines
5. **Scalability:** Easier to add new routes

---

For more information, see:
- [React Router Docs](https://reactrouter.com/)
- [NETLIFY_SETUP.md](./NETLIFY_SETUP.md)
