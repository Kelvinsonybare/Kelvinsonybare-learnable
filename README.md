# LearnAble

Inclusive learning web app for nursery and primary school children: letters, numbers,
memory and everyday words, with audio instructions, gentle feedback and no time pressure.

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Supabase (Auth, Postgres, RLS) · Vercel.

## Set up

1. Create a Supabase project. In **SQL Editor → New query**, paste `supabase/setup.sql` and run it.
2. Copy `.env.example` to `.env.local` and fill in the project URL and anon key
   (Supabase → Project Settings → API).
3. `npm install` then `npm run dev`.

For testing with families, you can turn off **Authentication → Providers → Email → Confirm email**
so new accounts can sign in straight away. Turn it back on before a public launch, and set
**Authentication → URL Configuration → Site URL** to the deployed address.

### Email before launch

Supabase's built-in email sender is for testing only: it sends a few emails an hour. Before real families sign up, connect your own sender and the branded LearnAble templates. See **[docs/EMAIL-SETUP.md](docs/EMAIL-SETUP.md)**.

## Deploy to Vercel

Import the repository, add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and
`NEXT_PUBLIC_SITE_URL` as environment variables, and deploy.

## Content

All activities live in `src/content/activities.ts` (one entry per activity; two kinds:
`choice` and `memory`). After changing them:

```bash
npm run validate:content   # checks every answer matches an option
npm run seed:sql           # regenerates supabase/seed.sql
```

Then run the new `supabase/seed.sql` in the SQL editor.

## Privacy and safety

Children's profiles hold only a nickname, a picture choice and a learning level. Row Level
Security (see `supabase/migrations/0001_init.sql`) means an adult account can only read or change
its own children and their progress. The app makes no diagnostic claims. See `/privacy`.

## Brand

The identity (Sunny the mascot, colour, type, voice, motion) is documented at `/brand`.
