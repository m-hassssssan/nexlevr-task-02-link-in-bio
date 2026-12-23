# Nexlevr link-in-bio page

Nexlevr AI-Native Full Stack internship, Beginner, Task 02: one page with every Nexlevr link (website, WhatsApp channel, Instagram, LinkedIn, GitHub) in the Nexlevr look: dark background, red accent, bold type. Works on mobile.

## What's on the page

- Nexlevr mark with a spinning red ring, the wordmark animating in letter by letter, and the studio line.
- Five link buttons, the website first in solid red. Each lifts, gets a red edge and a light sweep on hover, and the arrow turns.
- Soft red glow and a faint grid behind everything. Motion turns off for people who ask their device for reduced motion.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS v4, `next/font` (Inter Tight, JetBrains Mono). No client JavaScript is needed for the page itself; all motion is CSS.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. To try it on your phone on the same Wi-Fi, run `npm run dev -- -H 0.0.0.0` and open `http://<your-computer's-local-IP>:3000`.

## Files

- `components/links.tsx`: the five links and their icons
- `app/page.tsx`: the page
- `app/globals.css`: colours, fonts and animations

Brand name and copy belong to Nexlevr. Made for the internship task.
