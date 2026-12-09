# Arya Khanal — Personal Portfolio

Multi-page personal portfolio website for Arya Khanal, a Frontend Developer and BSc (Hons) Information Technology student based in Kathmandu, Nepal.

## Folder Structure

```text
Personal Portfolio/
├── index.html                          # Landing page with loader, 3D silver/black card, focus lens, split-pane project stage
├── projects.html                       # Filterable overview of all client and academic projects with custom SVG cover plates
├── about.html                          # Profile, principles, hairline ledger stats, and education/experience timeline
├── skills.html                         # Skills matrix with proficiency tiers and direct project links
├── contact.html                        # Direct contact channels, copy-email button, and interactive email composer
├── README.md                           # Project documentation
├── assets/
│   ├── css/
│   │   ├── base.css                    # Warm archival stone, charcoal, and terracotta palette; typography, masthead, ledger, covers
│   │   ├── home.css                    # Preloader curtain, focus lens bar, 3D silver/black card, split-pane stage, specimen grid
│   │   └── pages.css                   # Subpage heroes, project filters, case study banners, skill tier matrix, contact form
│   └── js/
│       ├── main.js                     # Theme switcher, Kathmandu NPT clock, and mobile menu drawer
│       ├── home.js                     # Loader progress curtain, 3D card tilt and flip, focus lens switcher, split-pane stage
│       └── pages.js                    # Project category filtering, copy-email helper, and mailto form composer
└── projects/
    ├── shangri-la-globe-travels.html   # Case study: Shangri-La Globe Travels (Client Website)
    ├── aabha-group.html                # Case study: Aabha Group Pvt. Ltd. (Client Website)
    ├── edunexus.html                   # Case study: EduNexus (Academic LMS Project)
    └── creative-nexus-club.html        # Case study: Creative Nexus Club (Academic Frontend Project)
```

## Design Highlights

- **Editorial Monograph Aesthetic**: Warm archival stone (`#edeae2`), inkwell charcoal (`#1f2226`), burnished terracotta (`#a84b31`), and smoked graphite (`#1b1f23`) across light and dark modes.
- **Reading-First Typography**: `Newsreader` for editorial headings, `Plus Jakarta Sans` (`16.5px / 1.7` line height) for body copy, and `IBM Plex Mono` for compact folio stamps.
- **Bespoke Frontend Craft**:
  - Loading curtain with hairline progress rule and numeral counter on `index.html`.
  - 3D pointer-tilting and click-to-flip business card with a brushed silver front and matte black back.
  - Tactile Hero Focus Lens switcher (`Frontend`, `Client Builds`, `Full-Stack Study`).
  - Interactive Split-Pane Project Stage on `index.html` with live-updating custom SVG geometric cover plates (`Contour & Itinerary`, `Four Divisions Grid`, `Modular Curriculum`, `Radial Club Map`).
  - Hairline ledger stats and bordered specimen grid instead of generic cards or progress bars.

## Pages Overview

- **Home (`index.html`)**: Combines the loader, 3D silver/black card, Focus Lens hero, folio note ledger, Split-Pane Project Stage, specimen toolbox grid, journey table, and contact band.
- **Projects (`projects.html`)**: Filterable index (`All`, `Client Work`, `Academic`, `In Progress`) featuring custom SVG cover plates linking to each case study in `projects/`.
- **Individual Project Pages (`projects/*.html`)**: Dedicated case study pages detailing project scope, role, deliverables, tech stack, learnings, and project switcher navigation.
- **About (`about.html`)**: Covers personal background, principles, and education/client timeline.
- **Skills (`skills.html`)**: Organizes technical skills by proficiency tier (`Core`, `Working`, `Basic`, `Learning`, `Academic`) and links directly to the projects where each skill is used.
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
