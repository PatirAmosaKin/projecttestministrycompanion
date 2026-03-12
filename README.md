# Ministry Companion

A modern, user-friendly application for Jehovah's Witnesses to track and organize their ministry activities.

## Features

- **Dashboard** - Overview of your ministry activity
- **Ministry Time Tracking** - Log hours and minutes with notes
- **Return Visits Management** - Track return visits with scheduled dates
- **Bible Studies Tracking** - Manage Bible study progress with students
- **Monthly Reports** - Generate and share ministry reports
- **Browser Notifications** - Get reminded about upcoming activities
- **Works Offline** - PWA support for offline functionality
- **Secure Authentication** - Supabase-powered user accounts

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Native Apps**: Capacitor (iOS/Android)
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free at [supabase.com](https://supabase.com))

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ministry-companion
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

   Get these values from your Supabase dashboard:
   - Go to Settings → API
   - Copy the Project URL and Anon Key

4. **Run development server**
   ```bash
   npm run dev
   ```

   The app opens at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

## Deployment

### Web Deployment (Recommended for quick start)

Deploy to **Vercel** (free):
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and select your repo
4. Add environment variables
5. Click "Deploy"

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

### Mobile Apps

Convert to iOS/Android apps using Capacitor:

**iOS:**
```bash
npm run app:ios
```

**Android:**
```bash
npm run app:android
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for app store submission steps.

## Project Structure

```
src/
├── components/          # React components
│   ├── Auth/           # Login & Sign Up
│   ├── Dashboard/      # Main dashboard
│   ├── MinistryTime/   # Time tracking
│   ├── ReturnVisits/   # Return visits
│   ├── BibleStudies/   # Bible studies
│   ├── MonthlyReport/  # Report generator
│   ├── Reminders/      # Notifications
│   └── Layout/         # Navigation & layout
├── contexts/           # React Context (Auth)
├── lib/                # Utilities (Supabase client)
├── App.tsx             # Main app component
└── index.css           # Global styles

public/
├── manifest.json       # PWA manifest
└── service-worker.js   # Offline support
```

## Database Schema

### Tables

- **user_profiles** - User account information
- **ministry_logs** - Ministry time entries
- **return_visits** - Return visit tracking
- **bible_studies** - Bible study progress

All data is encrypted and protected with row-level security.

## Features Explained

### Dashboard
Shows your monthly ministry statistics, upcoming activities, and quick action buttons.

### Ministry Time
Log the hours and minutes you spent in ministry activities with optional notes.

### Return Visits
Keep track of people you plan to visit again. Set next visit dates to get reminders.

### Bible Studies
Track Bible studies with students including the publication and current lesson.

### Monthly Report
Automatically calculates your month's statistics and generates a report you can copy and share.

### Reminders
Enable browser notifications to get reminded about upcoming return visits and Bible studies.

## Authentication

The app uses Supabase Authentication:
- **Sign Up** - Create a new account with email and password
- **Sign In** - Access your account
- **Password Security** - Passwords are hashed and never stored in plain text

## Data Privacy

- All data is stored in Supabase's secure PostgreSQL database
- Row-level security ensures users only access their own data
- Data is automatically encrypted in transit (HTTPS)
- No data is shared with third parties

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Use the PWA** - Install on home screen for faster loading
2. **Enable Notifications** - Get reminders without opening the app
3. **Regular Backups** - Your data is automatically backed up by Supabase

## Troubleshooting

### App won't load
- Check your internet connection
- Clear browser cache
- Try a different browser
- Check that Supabase environment variables are correct

### Data not saving
- Ensure you're logged in
- Check browser console for errors
- Verify Supabase database connection

### Notifications not working
- Grant notification permission when prompted
- Check browser notification settings
- Enable notifications in the app's Reminders section

## Contributing

To contribute improvements:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is provided as-is for personal and ministry use.

## Support

For questions or issues:
1. Check the [DEPLOYMENT.md](./DEPLOYMENT.md) file
2. Review [Supabase documentation](https://supabase.com/docs)
3. Check [Capacitor documentation](https://capacitorjs.com)

## Future Enhancements

Potential features for future versions:
- Territory maps
- Contact management
- Offline data sync
- Multi-language support
- Dark mode
- Data export to CSV

---

**Ready to get started?** Run `npm run dev` to start building!
