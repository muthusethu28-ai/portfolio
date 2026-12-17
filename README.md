# Angular / Frontend Developer Portfolio

A complete, single-page portfolio for an Angular / Frontend Developer, built with **Angular 22**, **TypeScript**, semantic **HTML5**, and modern **CSS3**. It ships with a premium dark design, subtle blue/purple accents, responsive layouts, accessible interactions, and a single data file that drives every piece of content.

The project is ready to publish to GitHub and deploy to Vercel. All personal details are clearly marked placeholders — see [Customize your content](#customize-your-content).

---

## Highlights

- **Six focused sections** — Home, About, Skills, Projects, Experience, and Contact, with anchor navigation and scroll-spy.
- **Premium dark UI** — glassy header, ambient gradient orbs, grid backdrop, gradient text, hover motion, and reveal-on-scroll animations.
- **Fully responsive** — fluid layouts tested from 320 px phones to wide desktops, with a glass mobile navigation menu (backdrop click, `Esc`, resize close, body scroll lock).
- **Three project showcases** — Angular CRUD, React User Management, and React API Integration, each with a hand-built CSS UI preview, tech badges, feature list, GitHub button, and Live Demo button.
- **Single source of truth** — all editable content lives in [`src/app/core/data/portfolio.data.ts`](src/app/core/data/portfolio.data.ts).
- **Placeholder protection** — links that still contain `YOUR_*`, `example.com`, or `[bracketed]` tokens are safely intercepted and show a friendly toast instead of leading visitors to a broken page. Real URLs work normally as soon as you add them.
- **Working contact form (no backend)** — validated with Angular Reactive Forms; on a valid submit it opens the visitor's email app via a prefilled `mailto:` link.
- **Resume download** — a real (placeholder) PDF is served from `public/assets` and downloads with a clean filename.
- **Accessible by default** — semantic landmarks, one `h1`, skip link, labelled controls, visible focus styles, `aria-current`, `aria-invalid`, `aria-live` toast, reduced-motion support, and keyboard-operable navigation.
- **SEO ready** — descriptive title and meta description, Open Graph and Twitter cards, `og-image.png`, theme color, custom SVG favicon, and a `noscript` fallback.
- **Zero UI libraries** — fonts are self-hosted via Fontsource; every icon, skill logo, and project preview is original inline SVG/CSS and HTML/CSS.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Angular 22.3.2 — standalone components, signals, zoneless change detection, no router (single-page anchor navigation) |
| Language | TypeScript 6 (strict mode, `strictTemplates`) |
| Forms | Angular Reactive Forms |
| Styling | Global design tokens + component-scoped CSS, CSS Grid/Flexbox, custom properties |
| Fonts | Manrope Variable and JetBrains Mono Variable, bundled through `@fontsource-variable/*` |
| Tooling | Angular CLI / `@angular/build`, Prettier |
| Hosting | Vercel (static output with `vercel.json`) |

## Getting started

### Prerequisites

- **Node.js** `^22.22.3`, `^24.15.0`, or `>=26.0.0` (required by Angular 22; Node 24 LTS is recommended)
- **npm** 8 or newer

### Run locally

```bash
npm install
npm start
```

Then open [http://localhost:4200](http://localhost:4200). The dev server reloads automatically when you edit files.

### Build for production

```bash
npm run build
```

The production bundle is written to `dist/portfolio/browser`. The build is optimized (tree-shaking, hashing, font subsetting) and passes the configured performance budgets.

To preview the production output locally:

```bash
npm run preview
```

> `preview` uses `npx serve`, which downloads the tiny `serve` package on first use. If you are offline, serve `dist/portfolio/browser` with any static file server instead.

### Available scripts

| Script | Description |
| --- | --- |
| `npm start` | Start the development server at `http://localhost:4200` |
| `npm run build` | Create an optimized production build in `dist/portfolio/browser` |
| `npm run watch` | Development build in watch mode |
| `npm run preview` | Serve the production build locally on port `4173` |
| `npm run ng -- <command>` | Run any Angular CLI command |

## Customize your content

Almost everything is edited in **one file**: [`src/app/core/data/portfolio.data.ts`](src/app/core/data/portfolio.data.ts). Page metadata lives in [`src/index.html`](src/index.html).

### Placeholder checklist

Search the project for these tokens and replace each one. Anything matching `YOUR_*`, `YOUR-*`, `example.com`, or `[brackets]` is treated as a placeholder by the UI.

| # | Placeholder | Where | Replace with |
| --- | --- | --- | --- |
| 1 | `Your Name` | `profile.name` in `portfolio.data.ts`; `about.lead`; `src/index.html` (title, author, description, Open Graph, Twitter) | Your full name. A project-wide search for `Your Name` finds every copy. |
| 2 | `YN` | `profile.initials` | Your initials (monogram in the header, footer, and brand mark). |
| 3 | `your.email@example.com` | `profile.email` and `contactMethods[0]` | Your real email address. This also activates the contact form's `mailto:` hand-off. |
| 4 | `https://github.com/YOUR_GITHUB_USERNAME` | `profile.githubUrl`, `socials[0].url`, `contactMethods[2].href` and `.value` | Your GitHub profile URL. |
| 5 | `https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME` | `profile.linkedinUrl`, `socials[1].url`, `contactMethods[1].href` and `.value` | Your LinkedIn profile URL. |
| 6 | `https://github.com/YOUR_GITHUB_USERNAME/<project>` | `projects[0..2].githubUrl` | The repository URL for each of the three projects. |
| 7 | `https://YOUR-ANGULAR-CRUD-DEMO-URL`, `https://YOUR-REACT-USER-MANAGEMENT-DEMO-URL`, `https://YOUR-REACT-API-INTEGRATION-DEMO-URL` | `projects[0..2].demoUrl` | The deployed demo URL for each project (or remove the Live Demo button in `projects.html` if a project is not deployed). |
| 8 | `[Company Name]`, `[Month Year]`, `[Full-time / Contract]`, `[City, Country / Remote]`, `[One-line summary…]`, `[Responsibility placeholder…]` and other `[bracketed]` values | `experience[]` | Your real work history. Entry one is marked `current: true`; keep, edit, remove, duplicate, or reorder entries so they match your actual experience. |
| 9 | `assets/resume-placeholder.pdf` | File in `public/assets/`; `profile.resumeUrl` | Replace the placeholder PDF with your real resume (keep the same filename, or update `profile.resumeUrl`). Update `profile.resumeFileName` to control the downloaded filename. |
| 10 | `https://YOUR_DOMAIN/` | `og:url`, `og:image`, `twitter:image` in `src/index.html` | Your final deployed URL (for example `https://your-name.vercel.app/`) so social previews resolve correctly. |
| 11 | `og-image.png` (optional) | `public/og-image.png` | A 1200×630 social preview card already ships with the project. Regenerate or replace it if you change your name, role, or headline. |

### Other content you may want to personalize

All of these are plain text in `portfolio.data.ts` unless noted:

- **Hero** — headline, intro, availability badge, and code snippet card (`src/app/sections/hero/hero.html`), plus `profile.availability`, `profile.role`, and `profile.experience`.
- **About** — `about.lead`, `about.paragraphs`, and the four `about.pillars`.
- **Skills** — the ten entries in `skills[]` (name, category, description, accent color, and icon). Icons are inline SVG map entries in `src/app/shared/components/skill-icon/skill-icon.ts`.
- **Projects** — title, category, description, feature list, technologies, and accent for each entry in `projects[]`. The three CSS preview mockups live in `src/app/features/projects/project-preview/`.
- **Contact** — "Open to" chips in `src/app/sections/contact/contact.html` and the wording of the contact intro in the same file.
- **Footer** — copyright year is computed automatically; name and socials come from `portfolio.data.ts`.

### How the contact form works

1. Fields are validated with Angular Reactive Forms (required, minimum length, email format).
2. On an invalid submit, all errors appear, `aria-invalid` is set, and focus moves to the first invalid field.
3. While `profile.email` still looks like a placeholder, a valid submit shows a toast explaining that the email needs updating — nothing is sent anywhere.
4. Once you set a real email, a valid submit opens the visitor's default mail client with the recipient, subject, and body prefilled. **No data is stored or sent to a server**, so no backend, API keys, or database are required.

### How placeholder protection works

`SafeLinkDirective` (`src/app/core/directives/safe-link.directive.ts`) is applied to external links, contact cards, and social buttons. When clicked, it checks the URL against `/YOUR[_A-Z-]+|example\.com|\[[^\]]+\]/`. Placeholder links are blocked with a toast reminder; real URLs navigate normally. The edit hint in the toast points to `portfolio.data.ts` — update that string too if you move the data file.

## Project structure

```text
my-portfolio/
├─ public/
│  ├─ assets/
│  │  └─ resume-placeholder.pdf     # Replace with your real resume
│  ├─ favicon.svg                   # Custom monogram favicon
│  └─ og-image.png                  # 1200×630 social preview card
├─ src/
│  ├─ app/
│  │  ├─ core/
│  │  │  ├─ data/portfolio.data.ts  # ← All editable content and placeholders
│  │  │  ├─ directives/             # SafeLinkDirective, RevealDirective
│  │  │  ├─ models/                 # TypeScript interfaces
│  │  │  ├─ services/toast.service.ts
│  │  │  └─ utils/link.util.ts
│  │  ├─ features/projects/project-preview/   # Original CSS/HTML project mockups
│  │  ├─ layout/                    # Header and Footer
│  │  ├─ sections/                  # Hero, About, Skills, Projects, Experience, Contact
│  │  ├─ shared/components/         # Icon, SkillIcon, SectionHeading, Toast
│  │  ├─ app.ts / app.html / app.css
│  │  └─ app.config.ts
│  ├─ index.html                    # SEO + social metadata
│  ├─ main.ts
│  └─ styles.css                    # Design tokens, base styles, utilities, motion
├─ angular.json
├─ package.json
├─ tsconfig.json
├─ vercel.json                      # Vercel build + output configuration
└─ README.md
```

### Architecture notes

- **Standalone components** with explicit `imports`; there is no `NgModule`.
- **Signals** drive the small amount of reactive state (active section, scroll progress, mobile menu, toast, form status).
- **Zoneless Angular** — no `zone.js`; change detection is triggered by signals, events, and the scroll listener's signal writes.
- **Scroll-spy and progress** are computed in `App` from a passive scroll listener batched with `requestAnimationFrame`.
- **Reveal animations** use one shared `IntersectionObserver` directive and are skipped entirely when `prefers-reduced-motion: reduce` is set.
- **Anchor offset** is handled by `scroll-padding-top` on `html`, so every section lands just below the fixed header.

## Accessibility & performance

- Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` landmarks; one `h1`; ordered heading levels.
- "Skip to main content" link as the first tab stop.
- Visible `:focus-visible` outlines on every interactive element, including inside the mobile menu.
- Mobile menu toggle exposes `aria-expanded`, `aria-controls`, and a dynamic label; the menu closes on link click, backdrop click, `Escape`, or resizing to desktop.
- Decorative visuals are hidden from assistive tech (`aria-hidden="true"`); icons that carry meaning are paired with text or `aria-label`.
- Form controls have associated labels, `aria-invalid`, `aria-describedby`, and `role="alert"` error messages; the toast is announced through an `aria-live="polite"` region.
- All motion — smooth scrolling, reveal transitions, hover lifts, and the toast entrance — is disabled or reduced under `prefers-reduced-motion`.
- Fonts are bundled locally (no third-party font requests at runtime), images are original inline SVG/CSS, and no JavaScript UI framework or icon library is shipped.
- Production build passes the configured budgets in `angular.json` (initial bundle well under the 600 kB warning limit; component styles under 16 kB).

## Publish to GitHub

This folder was scaffolded without a Git repository, so initialize one once:

```bash
git init -b main
git add .
git commit -m "Initial commit: Angular portfolio"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Create the empty repository on GitHub first (no README, license, or `.gitignore`), then replace `YOUR_GITHUB_USERNAME/YOUR_REPO_NAME` with your own path.

`.gitignore` already excludes `node_modules`, `dist`, `.angular`, `.vercel`, environment files, logs, and editor/OS clutter. `package-lock.json` is intentionally kept so installs are reproducible.

## Deploy to Vercel

[`vercel.json`](vercel.json) is included, so deployment needs no manual build configuration:

```json
{
  "framework": "angular",
  "buildCommand": "npm run build",
  "outputDirectory": "dist/portfolio/browser",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [{ "source": "/assets/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=86400" }] }]
}
```

### Option A — Vercel dashboard (recommended)

1. Push the project to GitHub (see above).
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repository.
3. Vercel reads `vercel.json` and `package.json`. Confirm:
   - **Framework Preset:** Angular
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist/portfolio/browser`
   - **Install Command:** `npm install`
4. Under **Settings → General → Node.js Version**, choose **24.x** (matching the `engines` field in `package.json`).
5. Click **Deploy**. Every push to `main` triggers a new production deployment; pull requests get preview URLs.
6. After the first deploy, replace `YOUR_DOMAIN` in `src/index.html` with your live URL (for example `https://your-name.vercel.app/`), commit, and push so Open Graph and Twitter images resolve publicly.

### Option B — Vercel CLI

```bash
npx vercel        # first run: link the project and deploy a preview
npx vercel --prod # promote to production
```

### Post-deploy checklist

- [ ] Open the live URL on desktop and mobile; check the menu, anchor links, and resume download.
- [ ] Click a project's GitHub and Live Demo buttons to confirm they open your real URLs.
- [ ] Submit the contact form with your real email configured and confirm your mail app opens prefilled.
- [ ] Confirm `https://YOUR_DOMAIN/og-image.png` loads and paste the URL into a social preview debugger if you want to verify the card.
- [ ] Run a Lighthouse audit against the production URL.

## Troubleshooting

- **`Unsupported engine` / Angular CLI refuses to start** — install a supported Node.js version (`^22.22.3`, `^24.15.0`, or `>=26.0.0`).
- **`npm install` warns about install scripts** — npm 11 may print `ignored build scripts` notices for optional native packages such as `esbuild`, `@parcel/watcher`, `lmdb`, or `msgpackr-extract`. The build still works; run `npm approve-builds` only if your environment blocks the prebuilt binaries.
- **Port 4200 already in use** — run `npm start -- --port 4300`.
- **A link shows a "still a placeholder" toast** — its URL in `portfolio.data.ts` (or `index.html` for metadata) still contains `YOUR_*`, `YOUR-*`, `example.com`, or `[brackets]`.
- **Resume downloads the placeholder PDF** — replace `public/assets/resume-placeholder.pdf` with your real file (and update `profile.resumeUrl` if you rename it).

## License

Personal portfolio template — free to adapt for your own use. Replace all placeholder content before publishing.
