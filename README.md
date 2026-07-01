# SideQuest PK

A real-world quest app for Pakistan. Accept a quest ("try nihari from a new spot," "hike Margalla before sunrise," "fly a patang"), go do it, submit a photo, get it verified, earn XP, climb the leaderboard.

The whole UI is styled like a retro pixel TV screen — soft pastel sky, clouds, and grass, not a generic SaaS dashboard. Gamification is structural (RPG sidebar, XP bar, streaks, leaderboard), not just emojis bolted onto a list.

This repo is a **working frontend scaffold** (real components, real routes, mock data) plus a **documented backend plan** (schema + an edge function stub) — sized for a hackathon, built so it doesn't have to be thrown away after.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build       # type-check + production build → dist/
npm run preview     # serve the production build locally
npm run generate:assets   # regenerate the pixel-art SVGs + icon components
```

---

## Tech stack, and why

| Layer | Choice | Why |
|---|---|---|
| Build tool | **Vite** | Fast cold starts and HMR — matters when you're iterating live during a hackathon demo. |
| Framework | **React 18 + TypeScript** | Quest cards, the sidebar, and the leaderboard are all repeated, data-driven components — exactly what component frameworks are for. TypeScript catches "I renamed a field in `types/` and forgot a component" before it becomes a live-demo bug. |
| Styling | **Tailwind CSS** | The whole UI is one consistent design system (a handful of named colors, two font families, one border/shadow style repeated everywhere). Tailwind's config file (`tailwind.config.js`) *is* that design system, in code, instead of scattered across components. |
| Routing | **react-router-dom** | Four simple pages, no need for anything heavier (no Next.js SSR requirement here — this is a client app). |
| State | **Local component state** for now | There's no backend wired up yet (see below), so a real state-management library would be solving a problem you don't have yet. `zustand` is included in `package.json` for when you add auth/persistence — it's a few lines to introduce, unlike Redux. |
| Backend (planned, not built here) | **Supabase** (Postgres + Auth + Storage) + an **edge function** that calls a vision-capable AI model | Supabase gives you a database, login, and file storage for quest-proof photos without standing up your own servers — realistic for a hackathon timeline. The one genuinely custom piece is "does this photo plausibly complete this quest," which has to be a server-side function calling an AI model (so you're not exposing an API key in the browser). See `supabase/`. |

**What's real vs. a stub:** every page and component under `src/` runs and renders — `npm run dev` gives you a clickable app with mock quests and a simulated "AI is verifying…" flow (a 1.8s timeout standing in for the real call). `supabase/schema.sql` and `supabase/functions/verify-quest/index.ts` are **not connected to anything** — they're the documented next step: create a Supabase project, run the schema, deploy the function, swap `src/data/*.ts` for real queries.

---

## Project structure

```
sidequest-pk/
├── src/
│   ├── assets/pixel-art/
│   │   ├── icon-defs.json        ← single source of truth for every icon (pixel grid + colors)
│   │   ├── PixelIcons.tsx        ← auto-generated React components, one per icon
│   │   └── svg/*.svg             ← auto-generated standalone SVG files (use outside the app)
│   ├── components/               ← Navbar, Hero, RetroTV, QuestCard, Sidebar, Leaderboard, UrduBadge, ...
│   ├── pages/                    ← Landing, Explore, Submit, LeaderboardPage
│   ├── data/                     ← mock quests + leaderboard (swap for Supabase queries later)
│   ├── lib/xp.ts                 ← leveling-curve math
│   ├── types/index.ts            ← Quest, Player, category metadata
│   └── index.css                 ← fonts, design tokens, the CRT-scanline effect
├── scripts/generate-pixel-assets.mjs   ← regenerates SVGs + icon components from icon-defs.json
├── supabase/
│   ├── schema.sql                ← Postgres schema: users, quests, submissions, leaderboard view
│   └── functions/verify-quest/   ← edge function stub: photo + quest → AI verdict → XP award
└── tailwind.config.js             ← the design system, as code
```

---

## Design system

**Palette** (`tailwind.config.js`) — six named colors, each with a `DEFAULT` and a `deep` shade for borders/hover states:

| Token | Hex | Used for |
|---|---|---|
| `sky` | `#BFE3F5` | Page background, the "weather" behind everything |
| `cloud` | `#FBF4E4` | Card faces, section backgrounds |
| `leaf` | `#9FCB94` | Ground strips, success states, progress bars |
| `blossom` | `#F3C4D9` | Primary buttons, accent panels |
| `lavender` | `#C9C1E8` | The TV screen glow, culture-category tag |
| `marigold` | `#EFC15B` | XP pills, rewards, rank #1 — the "this matters" color |
| `ink` | `#454672` | All text and outlines, instead of pure black |

This is a deliberately **softer** palette than the original reference mockups — every color was desaturated a step so the UI reads as calm/pretty rather than loud/saturated, per the brief.

**Typography** — two faces, used for very different jobs:
- **Press Start 2P** (`font-pixel`) — headings, buttons, the TV screen, stat numbers, badges. Never body text: it's a true bitmap face and becomes unreadable below ~10px or across more than a few words.
- **Nunito** (`font-body`) — everything you're meant to actually read: descriptions, nav links, form labels. Bold/extra-bold weight, not the pixel face, because legibility matters more than theme purity for paragraph text.

**Signature element** — the retro pixel TV (`RetroTV.tsx`) isn't just hero decoration. It's reused as the literal "screen" for the AI-verification flow on the submit page (idle → "AI is verifying…" → "QUEST VERIFIED +XP"), so the gimmick is load-bearing, not just a logo.

**No emojis, anywhere** — every category icon, achievement mark, and decorative motif is a hand-built pixel-grid icon (see below), not an emoji character. This was an explicit ask and it's enforced by what's actually imported in the components, not just a style note.

---

## The Pakistani touch

Two design decisions here are worth being upfront about, because the easy version of both would have looked good and been wrong.

### 1. Truck art, used as a *touch*, not a theme

Pakistani truck art is loud, dense, and maximalist — gorgeous on an actual truck, overwhelming as a UI background. Per your own instinct in the brief, the truck-art elements here are intentionally restrained:

- `truck-art-strip` — a small pennant/bunting pattern used **only** as a thin divider between page sections (`TruckArtDivider.tsx`), never as a fill.
- `rosette` — a single truck-art floral mandala, reused as the icon for "skill" and "community" quest categories.

If you want more, the honest next step is *one* hero section with a fuller mural treatment, not scattering more motifs everywhere — density is what makes truck art feel cluttered in a UI, not the motifs themselves.

### 2. Urdu — a real font, not a fake pixel font

I didn't ship a "pixelated Urdu font," and you should know why, because it's a real constraint and not a corner I cut:

Urdu is written in Nastaliq, a cursive script where each letter's shape depends on its neighbors and the whole word relies on diagonal flow and overlap to stay legible. Pixelating that the way "PRESS START" works for Latin capitals breaks the joins between letters — there's no widely-used bitmap Nastaliq font, for the same reason there's no readable "pixel cursive" English font.

So the actual treatment (`UrduBadge.tsx`) is: render the Urdu in a real, correctly-shaped font — **Noto Nastaliq Urdu**, free and on Google Fonts — so it's legible and correct, then put it inside the same chunky-bordered, scanlined "screen" chrome as the rest of the pixel UI, so it still feels like it belongs to this world. The English meaning is always shown next to it, never hidden behind a tooltip (right now that's just "Welcome" in the footer — add more badges the same way: real phrase, real translation, retro frame).

### 3. Everything else

- **Pixel icon set** (`icon-defs.json`) swaps every generic emoji/icon for something specific: a chai cup for food quests, a patang (kite) for skill quests, the Minar-e-Pakistan silhouette for culture quests, a mango as a decorative motif, a crescent moon for the streak indicator.
- **Cities band** on the hero (Lahore, Karachi, Islamabad, Peshawar, Quetta) — grounds the app in actual places rather than a generic "near you."
- **Currency in Rs.**, not $, throughout quest cards.
- **Sindhi block-print–inspired geometric tile** — used as one thin footer accent, explicitly labeled as such (`title="Sindhi block-print inspired accent"`) rather than presented as generic "Pakistani pattern," because it's a specific regional textile tradition, not a national one.

---

## The pixel-art asset pipeline

Every icon comes from **one** file: `src/assets/pixel-art/icon-defs.json`. Each icon is a small grid of characters (`.` = transparent, any other character = a color in that icon's palette) — e.g. the chai cup is an 8×8 grid where `h` is the chai-brown liquid and `i` is the ink outline.

Running `npm run generate:assets` reads that file and writes:
1. **Standalone `.svg` files** in `src/assets/pixel-art/svg/` — drop these into a slide deck, a social post, or Figma; they don't depend on React at all.
2. **`PixelIcons.tsx`** — a React component per icon (`<ChaiCup />`, `<Kite />`, …) plus a generic `<PixelIcon name="chai-cup" />` for when the icon name is dynamic (e.g. driven by `CATEGORY_META` in `types/index.ts`).
3. **`public/favicon.svg`** — currently the rosette mark.

To add a new icon: add an entry to `icon-defs.json` (copy an existing one as a template, keep every row the same length), run `npm run generate:assets`, then use `<PixelIcon name="your-new-icon" />` anywhere.

---

## What's mock data vs. real right now

- `src/data/quests.ts` and `src/data/leaderboard.ts` are static arrays. Swap them for Supabase queries once `supabase/schema.sql` is applied.
- The "AI is verifying…" flow on `/submit` (`src/pages/Submit.tsx`) is a `setTimeout` standing in for a real call to `supabase/functions/verify-quest`.
- There is no auth yet. Supabase Auth (email or phone OTP — phone is probably the better call for this audience) is the natural next step; the schema already has a `users` table shaped for it.

## Backend plan (`supabase/`)

- **`schema.sql`** — `users`, `quests`, `quest_submissions`, and a `leaderboard` view that sums verified XP per user. Comments in the file explain each table's role.
- **`functions/verify-quest/`** — a Deno edge function stub showing the actual shape of the AI-verification call: take a quest description + a photo, ask a vision-capable model whether the photo plausibly completes the quest, return a verdict and XP delta. It is **not wired to a real API key or deployed** — treat it as a detailed sketch of the function you'll write, not a working endpoint.

## Honest limitations / next steps

- No tests yet — for a hackathon this is a reasonable trade, but add at least smoke tests on `lib/xp.ts` before this grows.
- No accessibility pass beyond basics (alt text on decorative images is empty/`aria-hidden` where appropriate, form labels are wired up) — a full pass (focus states, color contrast on the pixel font at small sizes) is worth doing before a public launch.
- The AI-verification function is unwritten by design — it needs a real model call, a real photo-storage bucket, and a fraud-prevention pass (rate limiting, duplicate-photo detection) before it's trustworthy for a leaderboard people care about.
