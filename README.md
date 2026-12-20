# Ahmed Mohamed Soliman — Portfolio

Personal portfolio for **Ahmed Mohamed Soliman**, Front-End Developer. Built with **React, Vite, and Tailwind CSS**.

## Run locally

Requires Node.js `20.19+` or `22.12+`.

```bash
npm install
npm run dev
```

Open the URL Vite prints in the terminal (usually `http://localhost:5173`).

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs Oxlint to check the code |

## Before you deploy

1. **Add your CV:** place your PDF at `public/cv.pdf`. The "Download CV" button already links to `/cv.pdf`.
2. **Optional — add a profile photo:** put the image in `public/` (for example `public/profile.jpg`), then set `hero.profile.image` to `"/profile.jpg"` in `src/data.js`. If it is empty, the monogram card is shown.
3. **Edit content:** all text, links, skills, projects, and contact details are in `src/data.js`.

## Deploy to Vercel

### Option A — Vercel dashboard (easiest)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel detects Vite automatically. Confirm these settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**. No environment variables are needed.

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel
vercel --prod
```

## Folder structure

```text
portfolio/
├── public/
│   ├── favicon.svg        Simple "A" favicon
│   ├── robots.txt         Allows search engines to index the site
│   └── cv.pdf             ← add your CV here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         Sticky header, desktop links, mobile menu
│   │   ├── ThemeToggle.jsx    Light/dark switch (saves choice in localStorage)
│   │   ├── Hero.jsx           Name, title, intro, buttons, photo/monogram area
│   │   ├── About.jsx          Summary and quick facts
│   │   ├── Skills.jsx         Skill groups in cards
│   │   ├── Projects.jsx       Project cards with tags and links
│   │   ├── Education.jsx      Degree and certificate cards
│   │   ├── Contact.jsx        Email, WhatsApp, LinkedIn, GitHub cards
│   │   ├── Footer.jsx         Footer links and copyright
│   │   ├── SectionHeading.jsx Shared heading for sections
│   │   └── BrandIcons.jsx     Small GitHub, LinkedIn, WhatsApp SVGs
│   ├── data.js            Every piece of text and every link
│   ├── App.jsx            Page layout: skip link + sections in order
│   ├── main.jsx           React entry point
│   └── index.css          Tailwind import, dark variant, base/global styles
├── index.html             Title, meta description, Inter font, early theme script
├── vite.config.js         React + Tailwind Vite plugins
└── package.json           Dependencies and scripts
```

## How it works (interview walkthrough)

- **Content and UI are separate.** `src/data.js` exports plain objects and arrays; each component imports what it needs and maps over the lists to render cards, links, and facts. Updating the portfolio usually means editing only `data.js`.
- **Single-page layout.** `App.jsx` renders `<Navbar />`, one `<main>` containing the six sections, and `<Footer />`. Navigation uses `#section-id` links, and `index.css` enables smooth scrolling with `scroll-margin-top` so the sticky header does not cover headings.
- **Light/dark mode.** A tiny inline script in `index.html` adds the `dark` class to `<html>` from `localStorage` or the system preference before React loads, avoiding a flash of the wrong theme. `ThemeToggle.jsx` flips the class and saves the choice. Tailwind v4 is configured in `index.css`, where `@custom-variant dark` makes the `dark:` utilities respond to that class.
- **Mobile menu.** `Navbar.jsx` keeps a `menuOpen` boolean in state. It updates `aria-expanded`, swaps the hamburger/close icon, and closes the menu on link click or the Escape key. Desktop links are shown from the `md` breakpoint.
- **Responsive design.** Styling is mobile-first with Tailwind utilities (base styles for phones, `sm:`, `md:`, and `lg:` overrides for larger screens). The layout is checked at 360px, 768px, and 1280px.
- **Accessibility.** Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, labelled sections, a skip link, visible `:focus-visible` outlines, `aria-label`s on icon-only buttons, screen-reader hints for new-tab links, and colour combinations checked against WCAG AA. `prefers-reduced-motion` disables smooth scrolling and transitions.
- **Links.** Outgoing links (projects, social profiles, CV, email/WhatsApp cards) open in a new tab with `target="_blank" rel="noreferrer"`. In-page navigation stays in the same tab so smooth scrolling works.
- **Build.** Vite bundles React and Tailwind into static HTML, CSS, and JS in `dist/`, which is what Vercel serves.
