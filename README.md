# Ahmed Mohamed Soliman — Portfolio

Personal portfolio for **Ahmed Mohamed Soliman**, Front-End Developer. Built with **React, Vite, and Tailwind CSS**, with a dark-by-default, gold-accented design in plain CSS.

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

1. **CV:** place your PDF at `public/cv.pdf`. The "Download CV" link already points to `/cv.pdf`.
2. **Edit content:** all text, links, skills, projects, and contact details are in `src/data.js`. Components only handle layout and styling, so most updates never need a component change.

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
│   ├── favicon.svg        Simple gold "A" favicon
│   ├── robots.txt         Allows search engines to index the site
│   └── cv.pdf             Your CV (linked from "Download CV")
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          Fixed blurred header, pill links, mobile menu
│   │   ├── ThemeToggle.jsx     Dark/light switch (saves choice in localStorage)
│   │   ├── Hero.jsx            Centered, purely typographic hero
│   │   ├── Marquee.jsx         Looping skill-pill belt under the hero
│   │   ├── Statement.jsx       Summary sentence with word-by-word reveal
│   │   ├── About.jsx           Numbered label, title and quick facts
│   │   ├── Skills.jsx          Skill groups as hairline-divided rows
│   │   ├── Projects.jsx        Large project cards with tags and links
│   │   ├── Education.jsx       Degree and certificate rows
│   │   ├── Contact.jsx         Big call to action and contact pill links
│   │   ├── Footer.jsx          Giant first-name watermark, socials, copyright
│   │   ├── SectionLabel.jsx    Shared numbered gold label, e.g. "01 / About"
│   │   ├── Spotlight.jsx       Cursor-following gold glow overlay
│   │   ├── ScrollProgress.jsx  Thin gold progress bar at the top
│   │   └── BrandIcons.jsx      Small GitHub, LinkedIn, WhatsApp SVGs
│   ├── hooks/
│   │   └── useReveal.js        Small IntersectionObserver hook for scroll reveals
│   ├── data.js            Every piece of text and every link
│   ├── App.jsx            Page layout, section order and ambient overlays
│   ├── main.jsx           React entry point
│   └── index.css          Design tokens, both themes, layout and motion
├── index.html             Title, meta, Google Fonts, early theme script
├── vite.config.js         React + Tailwind Vite plugins
└── package.json           Dependencies and scripts
```

## How it works (interview walkthrough)

- **Content and UI are separate.** `src/data.js` exports plain objects and arrays; each component imports what it needs and maps over the lists to render links, groups, and cards. `SectionLabel` only adds the number in front of the existing eyebrow text (for example `01 / About`), so no copy is duplicated in components.
- **Single-page layout.** `App.jsx` renders the ambient overlays, then `<Navbar />`, one `<main>` with the sections in order (Hero, skill marquee, Statement, About, Skills, Projects, Education, Contact), and `<Footer />`. Navigation uses `#section-id` links, and `scroll-margin-top` keeps the fixed header from covering headings.
- **Design tokens.** All colours, fonts, and easing live in `src/index.css`. Dark is the default palette on `:root`; adding the `light` class to `<html>` switches to the light palette in `:root.light`. Tailwind v4 is imported for its base reset, while the layout and component styles are readable CSS classes.
- **Dark by default + light toggle.** A tiny inline script in `index.html` reads `localStorage`: anything other than a saved `"light"` choice gives the dark theme. It sets the `dark` or `light` class before React loads, so there is no flash of the wrong theme. `ThemeToggle.jsx` flips the classes, saves the choice, and updates the browser bar colour.
- **Accessible colour.** The exact gold (`--gold`) is used for borders, large serif numbers, and decoration. Small gold text uses `--gold-text`, which is the same gold in dark mode but a darker gold in light mode so 11px labels keep WCAG AA contrast on the ivory background. `--gold-text` is also used for focus outlines.
- **Atmosphere without libraries.** `Spotlight.jsx` listens to `pointermove` and writes two CSS variables (`--mx`, `--my`) that position a fixed radial gradient; touch input is ignored, so it stays near the top on phones. The film grain is a fixed overlay whose background is an inline SVG `feTurbulence` data URI at 7% opacity. `ScrollProgress.jsx` turns scroll position into one `--scroll` value (0–1) inside `requestAnimationFrame`, and CSS scales the top bar with `scaleX()`.
- **Hero and statement motion.** The name in `Hero.jsx` is split into word spans, each animating on load with a 70ms stagger driven by an inline `--i` variable. `Statement.jsx` splits the existing summary into words; when `useReveal` marks the paragraph visible, each word fades, rises, and sharpens with a staggered transition delay.
- **Skills marquee.** `Marquee.jsx` flattens the skill list from `data.js` and renders it twice. The track slides left by exactly 50% of its own width and loops, so the second copy seamlessly replaces the first. A CSS mask fades both edges, and hovering the belt pauses the animation. The duplicate list is `aria-hidden` so screen readers hear the skills once.
- **Scroll reveal.** `useReveal.js` is a short hook: it keeps a ref and a boolean state, creates one `IntersectionObserver`, sets the state to true the first time the element enters the viewport, and disconnects. Components apply the shared `.reveal` class plus `.is-visible` when true. Only `opacity`, `transform`, and `filter` animate, so nothing shifts layout.
- **Hover details.** Project cards lift 8px, switch their border to gold, and reveal a diagonal gold gradient through a `::after` pseudo-element that sweeps across in 0.9s. The primary button animates its gradient position every 4 seconds. All of this is CSS keyframes/transitions.
- **Reduced motion.** `@media (prefers-reduced-motion: reduce)` turns off the grain, marquee (the pills wrap into a static centred list), shimmer, word animations, reveals, and card shine, and shows all content immediately. Smooth scrolling is disabled too.
- **Responsive design.** Fluid `clamp()` sizes and a few breakpoints: 1024px switches from the mobile menu to desktop nav pills, 860px turns on the two-column About and section headers plus the two-column project grid, and 560px stacks the contact pills into full-width rows. Checked at 360px, 768px, 1280px, and 1920px with no horizontal overflow.
- **Accessibility.** Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, labelled sections, a skip link, visible `:focus-visible` outlines, `aria-label`s on icon-only buttons and links, screen-reader hints for new-tab links, and hidden decorative layers marked `aria-hidden`. Contrast was checked with axe and manual ratio calculations.
- **Links.** Outgoing links (projects, social profiles, CV, email/WhatsApp cards) open in a new tab with `target="_blank" rel="noreferrer"`. In-page navigation stays in the same tab so smooth scrolling works.
- **Build.** Vite bundles React and the CSS into static HTML, CSS, and JS in `dist/`, which is what Vercel serves.
