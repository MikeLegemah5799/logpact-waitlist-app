# LogPact — early access waitlist

A standalone Next.js 16 (App Router) + Tailwind v4 site for the LogPact
waitlist, with a real signup flow: Appwrite stores entries and assigns
queue positions, Resend sends the confirmation email, and referral links
(`/r/[code]`) actually bump the referrer up the queue.

## Stack

- **Next.js 16.3.0** (App Router, Turbopack) — current stable, patched
  against CVE-2025-66478 (verify you're still on a patched version before
  deploying; check `npm view next dist-tags` for the latest)
- **React 19.2.8**
- **Tailwind CSS v4** (CSS-first config, no `tailwind.config.js` — tokens
  live in `app/globals.css` under `@theme`)
- **node-appwrite** for the server-side database client
- **Resend** for transactional email
- Self-hosted Inter via `@fontsource/inter` (avoids a build-time
  dependency on Google Fonts being reachable)

## Getting started

```bash
npm install
cp .env.local.example .env.local
# fill in .env.local — see below
npm run dev
```

Open http://localhost:3000.

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in:

| Variable | What it's for |
|---|---|
| `APPWRITE_ENDPOINT` | Your Appwrite instance URL, e.g. `https://cloud.appwrite.io/v1` |
| `APPWRITE_PROJECT_ID` | Your Appwrite project ID |
| `APPWRITE_API_KEY` | A server-side API key with database read/write scope — never expose this to the client; it's only used inside `lib/appwrite.ts`, which is only imported from the API route and the server-side `Header` component |
| `APPWRITE_DATABASE_ID` | The database containing the waitlist collection |
| `APPWRITE_WAITLIST_COLLECTION_ID` | The collection itself — see schema below |
| `RESEND_API_KEY` | From your Resend dashboard |
| `RESEND_FROM_EMAIL` | Must be a verified sending domain in Resend, e.g. `LogPact <hello@logpact.com>` |
| `NEXT_PUBLIC_SITE_URL` | Used to build referral links — set to your real domain once `logpact.com` is connected |

## Appwrite setup

1. Create a database (or use an existing one) and note its ID.
2. Create a collection called `waitlist` with these attributes:

| Attribute | Type | Required | Notes |
|---|---|---|---|
| `email` | string (255) | yes | Store lowercased — the code does this before writing |
| `referredBy` | string (16) | no | The referral code of whoever referred this person, if any |
| `referralCode` | string (16) | yes | This person's own unique referral code |
| `queuePosition` | integer | yes | Assigned at signup, decremented when someone uses this person's referral link |
| `createdAt` | datetime | yes | |

3. Add an index on `email` (unique, if Appwrite lets you enforce that at
   the index level — otherwise the app enforces one-entry-per-email
   itself before creating a document).
4. Add an index on `referralCode` (unique) — this is looked up on every
   signup that includes a `?ref=` param, so it should be indexed.
5. Set collection permissions so that only your server-side API key can
   read/write — do not grant `any`/`users` read or write access, since
   this collection isn't meant to be queried directly from the client.

## How the referral flow works

1. Someone signs up and gets a unique `referralCode` plus a link:
   `{NEXT_PUBLIC_SITE_URL}/r/{code}`.
2. When a friend opens that link, `/r/[code]/route.ts` redirects them to
   the homepage with `?ref={code}` attached.
3. The waitlist form (`WaitlistCard.tsx`) reads that `ref` param from the
   URL at submit time and includes it in the POST to `/api/waitlist`.
4. The API route looks up who owns that referral code and moves them up
   one position (`bumpReferrerPosition`).

## A known limitation, worth knowing about

`queuePosition` is assigned as `(current total + 1)` at signup time, and
referral bumps decrement a specific person's stored position directly.
This is simple and fine for normal traffic, but if you get a genuine burst
of truly simultaneous signups, there's a small race-condition window where
two people could be assigned overlapping positions. For a waitlist, that's
a cosmetic issue, not a data-integrity one — nobody's entry is lost or
overwritten, their displayed number might just be slightly off from the
"true" order for a moment. If that becomes a real concern at launch-day
volume, the fix is an atomic counter (Appwrite doesn't have a built-in
atomic increment on arbitrary attributes as of this writing, so that would
mean either a dedicated counter document with retry-on-conflict logic, or
moving position calculation to a scheduled job instead of real-time).

## Project structure

```
app/
  layout.tsx          Root layout, fonts, metadata
  page.tsx             Assembles all sections
  globals.css          Tailwind v4 + design tokens (@theme block)
  api/waitlist/route.ts   POST handler: validate, write, bump referrer, email
  r/[code]/route.ts    Referral link redirect
components/
  Header.tsx            Server component, live capacity badge
  Hero.tsx
  WaitlistCard.tsx       Client component, the actual form + success state
  TierGrid.tsx
  TeaserGrid.tsx
  FaqAccordion.tsx
  Footer.tsx
  SocialIcons.tsx
  BackgroundGlow.tsx
  icons.tsx             Inline SVG icons, no icon font dependency
lib/
  appwrite.ts            Server-only Appwrite client + queries
  resend.ts               Email sending
```

## Before deploying

- [ ] Confirm you're still on a patched Next.js version
      (`npm view next dist-tags` and compare against your installed
      version — a critical RCE, CVE-2025-66478, affected earlier 15.x/16.x
      releases)
- [ ] Set all environment variables in your hosting provider (Vercel,
      etc.) — the app degrades gracefully without them (the capacity badge
      just won't render, per `Header.tsx`), but signups will fail without
      Appwrite configured
- [ ] Adjust `TOTAL_BETA_CAPACITY` in `components/Header.tsx` to your real
      number — it's currently a placeholder constant, not a real business
      decision made on your behalf
- [ ] Verify your Resend sending domain, or emails will silently fail (the
      signup itself still succeeds even if the email fails — see the
      route handler's error handling — but you should confirm delivery
      actually works before relying on it)
- [ ] Test the referral loop end to end with two real email addresses
      before sending this to real traffic
