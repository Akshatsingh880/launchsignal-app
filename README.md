# LaunchSignal
## Framework
- Next.js (React): files in app/ are pages; app/api holds server code.
- Supabase (Postgres): stores products and claims.
- Vercel: hosts the app.
## Setup
1. Create a Supabase project and run supabase/schema.sql in its SQL Editor.
2. Copy .env.example to .env.local and fill it in. Keep the secret key private.
3. npm install, then npm run dev.
4. Push to GitHub, import the repo in Vercel, add the same variables, deploy.
