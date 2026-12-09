# Arya Khanal — Personal Portfolio

Multi-page personal portfolio website for Arya Khanal, a Frontend Developer and BSc (Hons) Information Technology student based in Kathmandu, Nepal.

## Folder Structure

```text
Personal Portfolio/
├── index.html                          # Landing page with loader, 3D silver/black card, tabs, UI previews, toolbox, timeline
├── projects.html                       # Filterable overview of all client and academic projects with UI preview windows
├── about.html                          # Profile, core principles, and education/experience timeline
├── skills.html                         # Detailed breakdown of frontend, backend, languages, design, and AI tools with meters
├── contact.html                        # Direct contact channels, copy-email button, and interactive email composer
├── README.md                           # Project documentation
├── assets/
│   ├── css/
│   │   ├── base.css                    # Cool alabaster, silver, midnight slate, and cobalt palette; typography, nav, footer
│   │   ├── home.css                    # Preloader curtain, hero dot-grid, 3D metallic silver/black card, tabs, timeline
│   │   └── pages.css                   # Subpage heroes, project filters, case study banners, skill meters, contact form
│   └── js/
│       ├── main.js                     # Theme switcher, Kathmandu NPT clock, and mobile menu drawer
│       ├── home.js                     # Loader progress curtain, 3D card tilt and flip, ribbon text, interactive About tabs
│       └── pages.js                    # Project category filtering, copy-email helper, and mailto form composer
└── projects/
    ├── shangri-la-globe-travels.html   # Case study: Shangri-La Globe Travels (Client Website)
    ├── aabha-group.html                # Case study: Aabha Group Pvt. Ltd. (Client Website)
    ├── edunexus.html                   # Case study: EduNexus (Academic LMS Project)
    └── creative-nexus-club.html        # Case study: Creative Nexus Club (Academic Frontend Project)
```

## Design Highlights

- **Palette**: Soft alabaster (`#f4f6fa`), brushed metallic silver gradients, deep midnight slate (`#141824`), and cobalt blue (`#3b5bdb` / `#748ffc`) across light and dark themes.
- **Typography**: `Lora` for headings, `Plus Jakarta Sans` (`16.5px / 1.68` line height) for readable body text, and `JetBrains Mono` for compact technical labels.
- **Interactive Frontend Craft**:
  - Loading curtain with progress bar and percentage counter on the home page.
  - 3D pointer-tilting and click-to-flip business card with a brushed silver front and dark obsidian back.
  - Switchable About tabs (`Developer`, `Education`, `AI & Full-Stack Path`).
  - Custom CSS UI preview windows inside project cards on both `index.html` and `projects.html`.
  - Skill proficiency meters on `skills.html` and vertical timeline cards on the home page.

## Pages Overview

- **Home (`index.html`)**: Showcases the loader, hero with interactive 3D silver/black card, tabbed About summary, UI-preview project cards, toolbox tags, connected timeline, and contact section.
- **Projects (`projects.html`)**: Filterable showcase (`All`, `Client Work`, `Academic`, `In Progress`) linking to each case study in `projects/`.
- **Individual Project Pages (`projects/*.html`)**: Dedicated case study pages detailing project scope, role, deliverables, tech stack, learnings, and project switcher navigation.
- **About (`about.html`)**: Covers personal background, principles, and education/client timeline.
- **Skills (`skills.html`)**: Organizes technical skills with progress meters and direct links to the projects where each technology is applied.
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
