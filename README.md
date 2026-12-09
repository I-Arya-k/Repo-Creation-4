# Arya Khanal — Personal Portfolio

Multi-page personal portfolio website for Arya Khanal, a Frontend Developer and BSc (Hons) Information Technology student based in Kathmandu, Nepal.

## Folder Structure

```text
Personal Portfolio/
├── index.html                          # Landing page with loader, 3D silver/black card, chapter rail, interactive project stage
├── projects.html                       # Magazine-style alternating project spreads with category filters and interactive tabs
├── about.html                          # Profile, principles, hairline ledger stats, and education/experience timeline
├── skills.html                         # Skills matrix with proficiency tiers and direct project links
├── contact.html                        # Direct contact channels, copy-email button, and interactive email composer
├── README.md                           # Project documentation
├── assets/
│   ├── css/
│   │   ├── base.css                    # Warm alabaster, Prussian teal-slate, and seafoam palette; typography, masthead, live previews
│   │   ├── home.css                    # Preloader curtain, chapter rail, focus lens, 3D silver/black card, stage, stack highlighter
│   │   └── pages.css                   # Subpage heroes, alternating project spreads, case study banners, skill matrix, contact form
│   └── js/
│       ├── main.js                     # Theme switcher, Kathmandu NPT clock, and mobile menu drawer
│       ├── home.js                     # Loader curtain, 3D card tilt and flip, focus lens, chapter rail, live project stage
│       └── pages.js                    # Project category filtering, interactive preview tabs, copy-email helper, mailto composer
└── projects/
    ├── shangri-la-globe-travels.html   # Case study: Shangri-La Globe Travels (Client Website)
    ├── aabha-group.html                # Case study: Aabha Group Pvt. Ltd. (Client Website)
    ├── edunexus.html                   # Case study: EduNexus (Academic LMS Project)
    └── creative-nexus-club.html        # Case study: Creative Nexus Club (Academic Frontend Project)
```

## Design Highlights

- **Calm Editorial Palette**: Warm alabaster (`#f1efe9`), deep Prussian teal-slate (`#152226`), and muted teal (`#256d6b`) in light mode, paired with velvet midnight teal (`#0e181b`) and seafoam (`#68b0ab`) in dark mode.
- **Reading-First Typography**: `Newsreader` for headings, `Plus Jakarta Sans` (`16.5px / 1.7` line height) for body copy, and `IBM Plex Mono` for compact technical labels.
- **Interactive Frontend Craft**:
  - Loading curtain with hairline progress rule and serif numeral counter on `index.html`.
  - 3D pointer-tilting and click-to-flip business card with a brushed silver front and matte black back.
  - Sticky right-side chapter rail (`00` to `05`) tracking scroll position on desktop.
  - Tactile Hero Focus Lens switcher (`Frontend`, `Client Builds`, `Full-Stack Study`).
  - Interactive Project Feature Previews grounded in the actual sections of each project (packages, divisions, LMS modules, club discovery) across `index.html`, `projects.html`, and `projects/*.html`.
  - Interactive Stack Highlighter on `index.html` and proficiency tier matrix on `skills.html`.

## Pages Overview

- **Home (`index.html`)**: Combines the loader, 3D silver/black card, Focus Lens hero, About ledger, interactive Split-Pane Project Stage, filterable toolbox grid, journey table, and contact band.
- **Projects (`projects.html`)**: Alternating magazine spreads (`All`, `Client Work`, `Academic`, `In Progress`) with interactive feature previews linking to each case study in `projects/`.
- **Individual Project Pages (`projects/*.html`)**: Dedicated case study pages detailing project scope, role, deliverables, interactive feature tabs, tech stack, learnings, and project switcher navigation.
- **About (`about.html`)**: Covers personal background, principles, and education/client timeline.
- **Skills (`skills.html`)**: Organizes technical skills by tier (`Core`, `Working`, `Basic`, `Learning`, `Academic`) and links directly to the projects where each skill is used.
- **Contact (`contact.html`)**: Provides direct email, phone, GitHub, LinkedIn, live Kathmandu time (NPT), and a form that composes a pre-filled `mailto:` message.

## Running Locally

1. Place the `Personal Portfolio` folder inside `htdocs` (for example, `c:\xampp\htdocs\Personal Portfolio`).
2. Start Apache in XAMPP and open `http://localhost/Personal%20Portfolio/` in your browser.
3. Alternatively, open `index.html` directly in any modern web browser.

## Author

- **Name**: Arya Khanal
- **Location**: Kathmandu, Nepal
- **Email**: mymailarya0@gmail.com
- **GitHub**: https://github.com/I-Arya-k
- **LinkedIn**: https://www.linkedin.com/in/arya-khanal
