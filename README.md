# Arya Khanal — Personal Portfolio

Multi-page personal portfolio website for Arya Khanal, a Frontend Developer and BSc (Hons) Information Technology student based in Kathmandu, Nepal.

## Folder Structure

```text
Personal Portfolio/
├── index.html                          # Landing page with loader, 3D silver/black card, about, projects, toolbox, journey
├── projects.html                       # Filterable overview of all client and academic projects
├── about.html                          # Profile, principles, stats, and education/experience timeline
├── skills.html                         # Detailed breakdown of frontend, backend, languages, design, and AI tools
├── contact.html                        # Direct contact channels, copy-email button, and interactive email composer
├── README.md                           # Project documentation
├── assets/
│   ├── css/
│   │   ├── base.css                    # Warm cream, soft charcoal, and champagne-amber palette; typography, nav, footer
│   │   ├── home.css                    # Preloader curtain, hero, 3D silver/black card, project list, toolbox, journey
│   │   └── pages.css                   # Subpage heroes, project filters, case study layouts, timeline, contact form
│   └── js/
│       ├── main.js                     # Theme switcher, Kathmandu NPT clock, and mobile menu drawer
│       ├── home.js                     # Loader curtain and 3D silver/black card tilt and flip
│       └── pages.js                    # Project category filtering, copy-email helper, and mailto form composer
└── projects/
    ├── shangri-la-globe-travels.html   # Case study: Shangri-La Globe Travels (Client Website)
    ├── aabha-group.html                # Case study: Aabha Group Pvt. Ltd. (Client Website)
    ├── edunexus.html                   # Case study: EduNexus (Academic LMS Project)
    └── creative-nexus-club.html        # Case study: Creative Nexus Club (Academic Frontend Project)
```

## Design Highlights

- **Warm Cream & Soft Charcoal Palette**: Soft warm cream (`#faf7f2`), charcoal ink (`#262320`), warm espresso contrast bands (`#24211e`), and champagne-amber accents (`#b38856` / `#cfa978`) across light and dark modes.
- **Readable Editorial Typography**: `Fraunces` for headings at comfortable reading scale, paired with `Plus Jakarta Sans` (`16.5px / 1.7` line height) for body copy.
- **Interactive Details**:
  - Loading curtain (`#ld`) with percentage counter on `index.html`.
  - 3D pointer-tilting and click-to-flip business card (`#cd`) with a brushed silver front and sleek black back.
  - Persistent light/dark theme switcher and live Kathmandu (NPT) clock.

## Pages Overview

- **Home (`index.html`)**: Preserves the original editorial flow with the loader, 3D silver/black card, About section, always-readable Selected Work rows linking directly to each project page, 3-column Toolbox, Journey timeline, and Contact section.
- **Projects (`projects.html`)**: Filterable overview (`All`, `Client Work`, `Academic`, `In Progress`) linking to each case study inside `projects/`.
- **Individual Project Pages (`projects/*.html`)**: Dedicated case study pages detailing project scope, role, deliverables, tech stack, learnings, and project switcher navigation.
- **About (`about.html`)**: Covers personal background, principles, and education/client timeline.
- **Skills (`skills.html`)**: Organizes technical skills across Frontend, Backend and Database, Languages, and Design and AI Workflow with links to the projects where they are used.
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
