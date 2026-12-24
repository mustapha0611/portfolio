# Sunusi Almustapha — Portfolio

A monochrome editorial portfolio built with Vue 3, Vite, Tailwind CSS v4, GSAP, and Sanity.

The visual system ("Monochrome Editorial") uses ink black, paper white, stone surfaces, hairline
dividers, Syne display type, DM Sans body copy, and JetBrains Mono labels. Light and dark themes are
driven by CSS variables on `data-theme`.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Sanity

Copy `.env.example` to `.env` and add your Sanity project credentials:

```bash
VITE_SANITY_PROJECT_ID=your-project-id
VITE_SANITY_DATASET=production
```

### 3. Run the site

```bash
npm run dev
```

### 4. Build

```bash
npm run build
npm run preview
```

### Resume download

Drop your resume PDF at `public/resume.pdf` (it is served at `/resume.pdf` and linked from the
hero, contact section, footer, and case-study pages). To point the site at a hosted file instead,
fill **Profile → Resume URL** in Sanity Studio.

## Sanity Studio

The active Studio lives in `sanity/portfolio-web` and matches the project ID used by the site.
It is deployed at **https://sunusi-portfolio.sanity.studio/**.

```bash
cd sanity/portfolio-web
npm install
npm run dev      # local Studio
npm run deploy   # deploy schema changes
```

### Content types

- **Profile** — name, title, tagline, hero blurb, bio, email, roles, creator focus, degree, profile
  year, contact blurb, resume URL, social links.
- **Project** — title, description, category, index label, architecture, focus, tags, image, live
  link, GitHub link, display order.
- **Skill** — name, category, display order.

`indexLabel`, `architecture`, and `focus` are optional. Until they are filled in Studio, the site
uses the editorial copy from the design for the six known projects. Unknown projects fall back to a
generated index label.

If Sanity is unreachable, the site renders a full set of fallback content so the layout never breaks.

## Live NGN/USD pricing

Service prices in the Services section render both the Naira amount and a USD estimate. The
estimate is converted client-side from the live USD → NGN rate, fetched from
`open.er-api.com` with `cdn.jsdelivr.net/.../currency-api` as a fallback. The latest rate is
cached in `localStorage` for instant repeat renders, and a static fallback rate keeps prices
visible if both providers are unreachable. See `src/composables/useExchangeRate.js`.

## Motion

GSAP 3 + ScrollTrigger power the hero reveal, profile marquee, scroll fade-ups, project grid stagger,
filter transitions, and accordion panels. Hooks use `data-animate` attributes, and every animation
respects `prefers-reduced-motion`.

## Structure

```text
src/
  App.vue                      data loading, theme state, toast
  sanity.js                    Sanity client and queries
  style.css                    Tailwind v4 theme tokens and base styles
  composables/
    usePortfolioMotion.js      hero reveal, marquee, scroll fade-ups
  components/
    AppIcon.vue                inline SVG icon set
    ProjectCard.vue            project card + GSAP accordion
    sections/
      SiteHeader.vue
      HeroSection.vue
      ProjectsSection.vue
      AboutSection.vue
      ContactSection.vue
      SiteFooter.vue
```

## Deployment

The site is a static Vite build. Deploy the `dist` output to your existing host (Netlify, Vercel,
Cloudflare Pages, etc.) and keep the `VITE_SANITY_*` environment variables configured there. No
routing or hosting changes are required.
