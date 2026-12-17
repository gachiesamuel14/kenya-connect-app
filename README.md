# Kenya Connect

Location-based online dating platform for people in Kenya.

## Features (MVP Demo)

- User registration/login UI
- Profile setup with county, interests, tribe, religion
- GPS location request
- Swipe/like matching interface with mock users from Kenyan cities
- Matches list
- Real-time style chat demo
- Safety/report UI
- Responsive design with Kenyan vibes

## Tech

- Next.js (App Router) + TypeScript + Tailwind CSS
- Deployable to Netlify
- Mock data for demo (ready for Supabase/Firebase/Netlify Functions + DB)

## Local Development

```bash
npm install
npm run dev
```

## Deployment

Connect this repo to Netlify. Build command: `npm run build`. The Netlify Next.js plugin is included.

Future: Add real auth (e.g. NextAuth), database (PostgreSQL with PostGIS for locations), real-time chat (Socket.io or Supabase realtime), M-Pesa for premium.
