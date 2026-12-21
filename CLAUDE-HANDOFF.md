# Harsh ki Baat — Claude Project Handoff

Use this file as background when continuing work on this website. Keep it
updated when significant project decisions or deployment status changes.

## Project and workspace

- Next.js website location: `D:\xampp\htdocs\harshkibaat\harshkibaat`
- Original Angular website: `D:\xampp\htdocs\harsh-ki-baat` (kept separate;
  do not modify it unless explicitly requested).
- Canonical website: <https://harshkibaat.com>
- Local development URL: <http://localhost:3000>
- Stack: Next.js 16, React 19, TypeScript, Node.js, CSS, Nodemailer.
- Use PowerShell and Windows paths for local commands.

## Product requirements and decisions

- Build an SEO-friendly Next.js replacement for the existing Angular site.
- Present videos from all three YouTube channels:
  - Harsh ki Baat Live: <https://www.youtube.com/@harshkibaatLIVE>
  - Global Harsh: <https://www.youtube.com/@GlobalHarsh>
  - Harsh Kumar: <https://www.youtube.com/@HarshKumarSingh>
- Include homepage, video library, About page, and Contact page.
- Video library supports channel filtering, search, and newest/oldest sorting.
- Use YouTube public feeds for recent videos; older-video pagination can be
  enabled with a private YouTube Data API key.
- Harsh's photo is `public/harsh-kumar-portrait.jpg` (matches his YouTube
  thumbnails); it is used large at the top of the homepage and in the header.
- WhatsApp chat link uses the provided number in its destination URL, but never
  display the number in visible page text.
- Current visual direction (client feedback, Oct 2026; references in `Extra/`):
  news/media-site look — navy masthead with tab navigation, bold Mukta
  headlines (supports Devanagari titles), Oswald for brand/badges. No
  "Make sense of what matters" tagline.
- Homepage: profile hero (large photo, name, Facebook/X/Instagram/YouTube
  icons, stats, channel badges), then one section per channel with the latest
  video large on the left and a vertical list on the right (stacked on mobile).
- Channel colours follow the thumbnail labels: Harsh ki Baat LIVE red, Global
  Harsh blue, Harsh Kumar purple (`accent` in `lib/channels.ts`). Sections,
  video cards, filters and the video popup are colour-coded by channel.
- Full design details, client feedback history and design rules are in
  `DESIGN-GUIDE.md`. Keep it updated when the design changes.
- Social icon paths and links live in `components/social-icon.tsx`; social
  links also appear in the shared site footer.

## Current pages and key files

- `app/page.tsx`, `components/channel-section.tsx`,
  `components/channel-badge.tsx` — homepage hero and per-channel video blocks.
- `components/main-nav.tsx` — header tab navigation with active state.
- `app/videos/page.tsx`, `components/video-library.tsx` — video library and
  channel/search/sort controls.
- `app/about/page.tsx` — About content and portrait.
- `app/contact/page.tsx`, `components/contact-form.tsx` — contact form UI.
- `app/contribute/page.tsx`, `lib/support.ts` — Contribute page (Harsh's UPI
  QR in `public/upi-qr.png`, UPI ID `harsh.ntimes-1@okaxis`, PayPal).
- `components/books-section.tsx`, `lib/books.ts`, `components/share-bar.tsx`,
  `components/support-band.tsx` — homepage/About additions (Dec 2026).
- `app/api/contact/route.ts` — validation and SMTP delivery.
- `app/api/videos/route.ts`, `lib/youtube.ts`, `lib/channels.ts` — video feeds
  and channel metadata.
- `app/layout.tsx` — metadata, shared header/navigation/footer.
- `app/globals.css` — site design, responsive layout, typography, and colors.
- `app/robots.ts`, `app/sitemap.ts` — SEO routes.
- `.env.example` — safe environment-variable template; secret values must stay
  blank.
- `.env.local` — local secrets/configuration; do not read out, copy, log,
  commit, or include any secret values in generated documentation.

## Contact email behavior

- Each website contact submission is sent to both:
  - `harsh-kumar@outlook.com`
  - `grade.mohit@gmail.com`
- The sender also receives an acknowledgement.
- Both the team notification and acknowledgement use branded red-and-white
  HTML email with a plain-text alternative.
- Sender address is configured by `MAIL_FROM_ADDRESS`; the expected Gmail
  configuration uses SMTP at `smtp.gmail.com`, port `587`, with TLS.
- Supported secret variable aliases include `MAIL_USERNAME` / `GMAIL_USER` and
  `MAIL_PASSWORD` / `GMAIL_APP_PASSWORD`. Keep credentials in `.env.local` or
  the hosting provider's private environment-variable settings only.
- The contact endpoint has input validation, HTML escaping, a honeypot, and a
  basic per-process rate limit.
- A Gmail App Password was exposed in previous conversation context. Do not
  reuse or repeat it. Revoke it and use a newly generated App Password.
- SMTP acceptance indicates the provider accepted the message, not guaranteed
  inbox delivery. Do not send a live test unless requested.

## Deployment status and next steps

- Vercel was chosen as the preferred host; deployment has **not** been
  completed.
- Vercel CLI was available through `npx vercel`, but it reported that the CLI
  was logged out. A Vercel dashboard session in Mozilla did not authenticate
  the local CLI.
- To deploy from PowerShell:

  ```powershell
  Set-Location D:\xampp\htdocs\harshkibaat\harshkibaat
  npx vercel login
  npx vercel
  ```

- After linking/creating the Vercel project, set production environment
  variables in Vercel project settings: `MAIL_HOST`, `MAIL_PORT`,
  `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_ENCRYPTION`, `MAIL_FROM_ADDRESS`,
  `MAIL_FROM_NAME`, `NEXT_PUBLIC_SITE_URL`, and `FACEBOOK_PAGE_ACCESS_TOKEN`
  (homepage Facebook posts; steps in `DESIGN-GUIDE.md`). Add `YOUTUBE_API_KEY` only if
  archive pagination is required. Never enter secrets in chat or commit them.
- Deploy production with `npx vercel --prod`. Add the custom domain in Vercel
  and configure DNS there if the site should use `harshkibaat.com`.
- `.gitignore` excludes `.env*` and generated build output. Do not weaken it
  to make deployment work.

## Validation and local development notes

- Most recent contact email changes passed `npm run lint` and `npm run build`.
- The visual theme update also passed lint/build; mobile header layout was
  checked for horizontal overflow.
- Run `npm run lint` and `npm run build` after relevant code changes.
- Only one Next.js dev server should run against this project at a time.
  “Another next dev server is already running” means a server/lock already
  exists; reuse it or stop it cleanly before starting another.
- Do not kill a process without confirming its exact PID and command.
- Testing the dev server from a phone on the Wi-Fi (e.g. `http://192.168.31.x:3000`)
  needs that address in `allowedDevOrigins` (`next.config.ts`, currently
  `192.168.*.*`); otherwise Next.js blocks the scripts and buttons/tabs do
  nothing. Restart `npm run dev` after changing it.
