# Portfolio v1 — Retro Pixel Developer Portfolio

The original v1 portfolio of **Yumn Gauhar**, preserved as a standalone Next.js site. A dark-first, retro CRT/pixel interface with terminal-style cards, an MDX blog, and a cursor-chasing Oneko cat.

> This is the old `/v1` portfolio from `yumngauhar.fyi`, extracted to its own root-level app. It is published as an archive of the original design and code.

![Home page](docs/screenshots/home.png)

## Screenshots

| Projects | Blog |
| --- | --- |
| ![Projects page](docs/screenshots/projects.png) | ![Blog listing](docs/screenshots/blog.png) |

| Blog post | About |
| --- | --- |
| ![Blog post](docs/screenshots/blog-post.png) | ![About page](docs/screenshots/about.png) |

| Contact | 404 |
| --- | --- |
| ![Contact page](docs/screenshots/contact.png) | ![404 page](docs/screenshots/404.png) |

## Features

- **Retro pixel UI** — CRT scanline overlay, pixel-corner cards, hard drop shadows, pixel display font, and monospace terminal typography.
- **Dark-first theme** — light/dark toggle with `next-themes` (defaults to dark, follows system when unset).
- **MDX blog** — 11 posts with frontmatter, tag filtering, search, featured/regular cards, reading time, related posts, syntax highlighting, embedded images, share buttons, and a reading progress bar.
- **Oneko companion** — a pixel cat that chases your cursor; use the cat button in the navbar to pick a sprite variant (Classic, Tora, Maia, Vaporwave, or disable).
- **Portfolio pages** — home (hero, experience, skills, projects), full projects grid, about bento grid with a cat gallery popup, contact terminal form, plus custom 404 and error pages.
- **SEO plumbing** — Open Graph/Twitter metadata, JSON-LD for posts, `sitemap.xml`, `robots.txt`, and `rss.xml`.
- **Responsive** — mobile navigation and layouts tuned from small phones up to desktop.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 19 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) with `@tailwindcss/typography` and `@tailwindcss/forms`
- [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) + `gray-matter` + `rehype-highlight`
- [Framer Motion](https://www.framer.com/motion/)
- [next-themes](https://github.com/pacocoursey/next-themes)
- Fonts via `next/font/google` (Inter, Space Grotesk, Press Start 2P, JetBrains Mono)

## Quick Start

Requires **Node.js 20+** and npm.

```bash
git clone <your-repo-url>
cd Portfoliov1
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint via `next lint` |
| `npm run typecheck` | Run `tsc --noEmit` |

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_URL` | Recommended in production | Canonical site URL used for metadata, sitemap, RSS, and share links. Defaults to `https://yumngauhar.fyi`. |

Copy `.env.example` to `.env.local` for local development.

## Project Structure

```text
Portfoliov1/
├─ app/
│  ├─ layout.tsx             # Fonts, theme provider, navbar/footer/Oneko chrome, metadata
│  ├─ page.tsx               # Home: Hero + Experience + Skills + featured Projects/Blog
│  ├─ about/page.tsx         # About bento grid
│  ├─ projects/page.tsx      # All projects
│  ├─ blog/page.tsx          # Blog listing with search + tag filters
│  ├─ blog/[slug]/page.tsx   # MDX post renderer, related posts, share, reading progress
│  ├─ contact/page.tsx       # Terminal-style contact form
│  ├─ error.tsx              # Custom 500 error page
│  ├─ not-found.tsx          # Custom 404 page
│  ├─ 404/page.tsx           # /404 demo route
│  ├─ [...missing]/page.tsx  # Catch-all that renders not-found
│  ├─ test-500/page.tsx      # Test route that deliberately throws
│  ├─ rss.xml/route.ts       # RSS feed
│  ├─ sitemap.ts             # Sitemap
│  ├─ robots.ts              # robots.txt
│  └─ globals.css            # Theme tokens, pixel/CRT utilities, syntax highlighting styles
├─ components/
│  ├─ Navbar.tsx             # Desktop/mobile nav, theme toggle, Oneko toggle
│  ├─ Hero.tsx               # Home hero and social links
│  ├─ Experience.tsx         # Expandable experience timeline
│  ├─ Skills.tsx             # Marquee skill directory
│  ├─ Projects.tsx           # Project cards (featured or all)
│  ├─ BlogCard.tsx           # Blog card with tag, date, excerpt, reading time
│  ├─ Footer.tsx             # Sitemap footer, socials, visitor count placeholder
│  ├─ Oneko.tsx              # Cursor-chasing cat + sprite picker
│  ├─ ReadingProgress.tsx    # Scroll progress bar for posts
│  └─ ShareButtons.tsx       # X / LinkedIn / Facebook / copy link
├─ content/blog/*.mdx        # Blog posts (Markdown/MDX with frontmatter)
├─ lib/
│  ├─ blog.ts                # Reads MDX posts, tags, related posts
│  ├─ experience.ts          # Experience timeline data
│  ├─ projects.ts            # Projects data
│  └─ utils.ts               # Date, reading time, class helpers
├─ public/
│  ├─ og-image.png           # Default social preview image
│  └─ images/…               # Project covers and post screenshots
├─ docs/screenshots/         # README screenshots
├─ next.config.mjs
├─ tailwind.config.ts
├─ postcss.config.mjs
└─ eslint.config.mjs
```

## Customizing Content

### Blog posts

Add a `.mdx` file under `content/blog/`. The filename becomes the slug.

```mdx
---
title: "Your Post Title"
date: "2026-01-15"
tags: ["Web", "TypeScript"]
excerpt: "Short summary shown on cards and in metadata."
summary: "Optional shorter blurb for home featured cards."
featured: true
homeFeatured: true
coverImage: "/images/example/cover.png"
related:
  - "another-post-slug"
---

# Your Post Title

Write your content here. Markdown, tables, code fences, images, and JSX all work.
```

Post images live in `public/images/` and are referenced with root-relative paths (e.g. `/images/example/cover.png`).

### Profile, experience, skills, and projects

| What | Where |
| --- | --- |
| Hero intro, resume/social buttons | `components/Hero.tsx` |
| Nav links and branding | `components/Navbar.tsx` |
| Experience entries and tech tags | `lib/experience.ts` |
| Skills marquee groups | `components/Skills.tsx` |
| Projects, links, covers, categories | `lib/projects.ts` |
| About cards and bio | `app/about/page.tsx` |
| Contact intro/constants | `app/contact/page.tsx` |
| Footer links and socials | `components/Footer.tsx` |
| Site title, description, metadata, socials | `app/layout.tsx` |

### Theme

Design tokens live at the top of `app/globals.css` (`--primary`, `--background-light`, `--background-dark`, surfaces, borders). Dark mode is class-based (`html.dark`), configured in `tailwind.config.ts`.

## Open-Source Changes from the Original `/v1`

Two personal integrations were intentionally removed for this standalone release:

1. **Visitor counter** — the original Supabase-backed `/api/views` endpoint and `@supabase/supabase-js` dependency were removed. `components/Footer.tsx` now renders `VISITOR_COUNT_PLACEHOLDER` (2,000) and includes a comment where a custom counter can be wired in.
2. **Resume download** — the original Google Drive link was removed from `components/Hero.tsx`. The button is rendered as a disabled placeholder with a comment; put your PDF in `public/` and restore the link to enable it.
3. **Contact form** — the original Formspree endpoint was removed from `app/contact/page.tsx`. The terminal form and validation UI remain, but submitting currently logs a warning and shows the error state until you connect your own backend and update the handler (see the comment there).

Everything else matches the archived `/v1` experience.

## Deployment

This is a standard Next.js App Router app and deploys cleanly to Vercel, Netlify, or any Node 20+ host.

```bash
npm run build
npm run start
```

Set `NEXT_PUBLIC_BASE_URL` to your production URL (for example `https://your-domain.com`) so metadata, RSS, sitemap, and share links resolve correctly.

## Credits & License

- **Code:** MIT — see [LICENSE](LICENSE).
- **Personal content and images:** © Yumn Gauhar. Bio, project writeups, blog posts, and screenshots are included as part of this personal portfolio archive; replace them for your own use.
- **Oneko:** sprites loaded from [kyrie25/spicetify-oneko](https://github.com/kyrie25/spicetify-oneko) (MIT), a fork of [oneko.js](https://github.com/adryd325/oneko.js).
- **Icons/fonts:** Font Awesome Free via CDN, Simple Icons, and Google Fonts (Inter, Space Grotesk, Press Start 2P, JetBrains Mono).
