# Arya Khanal — Personal Portfolio (React + SEO Essentials)

Multi-page personal portfolio website for Arya Khanal, a Frontend Developer and BSc (Hons) Information Technology student based in Kathmandu, Nepal—built with React, Vite, React Router, and static SEO pre-rendering.

## Folder Structure

```text
Personal Portfolio/
├── index.html                        # Vite entry HTML with base SEO metadata, OpenGraph, Twitter Card, and JSON-LD
├── package.json                      # Project dependencies and build scripts
├── vite.config.js                    # Vite build configuration
├── README.md                         # Project documentation
├── public/
│   ├── robots.txt                    # Search engine crawl directives
│   ├── sitemap.xml                   # XML sitemap for all pages and project case studies
│   ├── favicon.svg                   # AK monogram SVG favicon
│   └── .htaccess                     # Apache rewrite fallback for SPA routing
├── scripts/
│   └── prerender.mjs                 # Static SSR pre-render script generating route HTML and meta tags in dist/
└── src/
    ├── main.jsx                      # React mount / hydration entry point
    ├── entry-server.jsx              # Server render entry used during build pre-rendering
    ├── App.jsx                       # Shared layout shell, router, reading bar, command palette, toast
    ├── data/
    │   ├── profile.js                # Bio, contact channels, stats, skills, and journey timeline
    │   └── projects.js               # Structured data for all 4 client and academic projects
    ├── hooks/
    │   ├── useSeo.js                 # Per-route document title, meta description, canonical, OpenGraph, and JSON-LD
    │   └── useTheme.jsx              # Theme, accent tint, corner radius, command palette, and toast context
    ├── styles/
    │   ├── base.css                  # Warm cream, charcoal, and champagne palette; accent variants, cmd palette, demos
    │   ├── home.css                  # Preloader, split hero, 3D card, ribbon, sticky stacking cards, studio, spine
    │   └── pages.css                 # Subpage heroes, alternating project spreads, case study bands, contact preview
    ├── components/
    │   ├── Navbar.jsx                # Sticky navigation, live Kathmandu NPT clock, Ctrl+K trigger, mobile drawer
    │   ├── Footer.jsx                # Shared footer links and scroll-to-top
    │   ├── CommandPalette.jsx        # Quick jump Ctrl+K modal across pages, projects, theme, and email copy
    │   ├── LoaderCurtain.jsx         # Warm espresso percentage preloader curtain
    │   ├── BusinessCard3D.jsx        # 3D brushed silver front / matte black back interactive card
    │   ├── ProjectDemo.jsx           # Tailored interactive UI prototypes for all 4 projects
    │   └── SeoHead.jsx               # Route-level SEO component wrapper
    └── pages/
        ├── HomePage.jsx              # Split hero, 3D card, about, sticky stacking showcase, studio, spine, contact
        ├── ProjectsPage.jsx          # Filterable alternating spreads with live interactive project demos
        ├── ProjectDetailPage.jsx     # Dynamic /projects/:slug case study page with switcher and prev/next links
        ├── SkillsPage.jsx            # Detailed skills breakdown linked to projects
        ├── AboutPage.jsx             # Profile, principles, and timeline
        ├── ContactPage.jsx           # Direct channels, copy email, mailto composer, and live letter preview
        └── NotFoundPage.jsx          # 404 fallback page
```

## SEO Essentials Included

- **Static Pre-Rendering (`npm run build`)**: Uses `react-dom/server` (`StaticRouter`) in `scripts/prerender.mjs` to generate pre-rendered HTML files in `dist/` for `/`, `/projects`, `/skills`, `/about`, `/contact`, and all 4 `/projects/:slug` routes with route-specific `<title>`, `<meta name="description">`, canonical URLs, OpenGraph, and Twitter tags.
- **Dynamic Client SEO Hook (`useSeo.js`)**: Updates document metadata and JSON-LD structured data (`Person`, `CollectionPage`, `CreativeWork`) during client-side route transitions.
- **Crawler Assets**: Includes `public/robots.txt`, `public/sitemap.xml`, and `public/.htaccess`.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production (with static SEO pre-rendering into `dist/`):
   ```bash
   npm run build
   ```
4. Preview the built production bundle locally:
   ```bash
   npm run preview
   ```

## Author

- **Name**: Arya Khanal
- **Location**: Kathmandu, Nepal
- **Email**: mymailarya0@gmail.com
- **GitHub**: https://github.com/I-Arya-k
- **LinkedIn**: https://www.linkedin.com/in/arya-khanal
