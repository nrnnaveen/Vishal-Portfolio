# Vishal M — Chemical Engineering Portfolio

A premium, industry-styled portfolio site for a Chemical Engineering undergraduate,
built with React + Vite, Tailwind CSS, and Framer Motion. Visual language borrows from
P&ID (piping & instrumentation) schematics, blueprint grids, and instrument tags to
speak directly to a chemical/process-engineering audience rather than a generic
developer template.

## Tech Stack

- **React 19** + **Vite** — build tooling
- **Tailwind CSS 3** — styling, with a custom design-token theme in `tailwind.config.js`
- **Framer Motion** — scroll-reveal and micro-interaction animations
- **lucide-react** — icon set

## Project Structure

```
vishal-portfolio/
├── public/
│   ├── favicon.svg
│   └── Vishal_M_Resume.pdf      # downloadable resume (wired to "Download Resume" buttons)
├── src/
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── EducationTimeline.jsx
│   │   ├── FocusAreas.jsx
│   │   ├── FeaturedProject.jsx
│   │   ├── FieldExposure.jsx
│   │   ├── CertificationsRoles.jsx
│   │   ├── CareerJourney.jsx     # signature process-flow diagram
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeading.jsx
│   │   └── BlueprintBackground.jsx
│   ├── data.js                  # ALL resume content lives here — edit this file to update the site
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

To update any content (education, project details, contact info, etc.), edit
**`src/data.js`** — every component reads from it, so nothing is hardcoded twice.

## Local Setup

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Production Build

```bash
npm run build      # outputs to /dist
npm run preview    # serve the production build locally to sanity-check it
```

This project has already been verified to build cleanly with `npm run build`
(no errors, no missing modules).

## Setting Up the Contact Form (Web3Forms)

The contact form on the Contact section posts directly to
[Web3Forms](https://web3forms.com) — no backend of your own required.

1. Go to [web3forms.com](https://web3forms.com), enter your email, and click
   **Create Access Key**. You'll get a key by email instantly (no account needed).
2. Copy `.env.example` to `.env` and paste your key:
   ```bash
   cp .env.example .env
   ```
   ```
   VITE_WEB3FORMS_ACCESS_KEY=your-access-key-here
   ```
3. Restart `npm run dev` if it's running.
4. On Vercel: add the same variable under **Project Settings → Environment
   Variables** (name: `VITE_WEB3FORMS_ACCESS_KEY`) before deploying, so the
   production build has it too.

Until a key is set, the form still renders but shows a small notice instead of
sending — it will start delivering to your inbox the moment a valid key is in
place. Submissions arrive as an email to the address you registered with
Web3Forms; no dashboard login is required to receive them.

## Adding Your Photo

1. Drop your photo into `public/` (e.g. `public/vishal-photo.jpg`).
2. In `src/data.js`, set:
   ```js
   photoFile: "/vishal-photo.jpg",
   ```
3. Rebuild — your photo now appears in the hero's ID-badge frame. Until this
   is set, the badge shows a placeholder icon instead.

## Replacing the Resume File

Drop your PDF into `public/` and update `resumeFile` in `src/data.js` to match the
filename. It's currently set to `/Vishal_M_Resume.pdf`, which powers every
"Download Resume" button on the site.

## Deploying to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel            # first deploy, follow the prompts
vercel --prod     # promote to production
```

When prompted:
- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

### Option B — Vercel Dashboard (Git-based, recommended)

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects the Vite framework preset — leave build command as
   `npm run build` and output directory as `dist`.
4. Click **Deploy**. Every future push to the connected branch redeploys
   automatically.

No environment variables or backend services are required — this is a fully
static site.

## Notes on Content

Every fact on this site (education, dates, prizes, training, certifications,
contact details) is sourced directly from the underlying resume. No experience,
skill, or achievement has been invented. Where content is grouped or reframed
(e.g. "Focus Areas"), it stays traceable to something explicitly stated in the
resume — the Objective, Area of Interest, NPTEL course, or the hackathon project.
