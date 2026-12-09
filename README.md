# Arya Khanal — Personal Portfolio

Multi-page personal portfolio website for Arya Khanal, a Frontend Developer and BSc (Hons) Information Technology student based in Kathmandu, Nepal.

## Folder Structure

```text
Personal Portfolio/
├── index.html                          # Landing page with hero, 3D card, selected work, skills, journey, and contact preview
├── projects.html                       # Filterable overview of all client and academic projects
├── about.html                          # Profile, core principles, and education/experience timeline
├── skills.html                         # Detailed breakdown of frontend, backend, languages, design, and AI tools
├── contact.html                        # Direct contact channels, copy-email button, and interactive email composer
├── README.md                           # Project documentation
├── assets/
│   ├── css/
│   │   ├── base.css                    # Design tokens, light/dark themes, shared navigation, mobile drawer, cursor, footer
│   │   ├── home.css                    # Home page loader, hero typography, 3D card, marquee, and floating preview
│   │   └── pages.css                   # Subpage heroes, project filters, case study layouts, timeline, and contact form
│   └── js/
│       ├── main.js                     # Theme switcher, Kathmandu NPT clock, mobile menu, cursor, scroll reveal, counters
│       ├── home.js                     # Preloader, variable-weight hero letters, 3D flip card, marquee, hover preview
│       └── pages.js                    # Project category filtering, copy-email helper, and mailto form composer
└── projects/
    ├── shangri-la-globe-travels.html   # Case study: Shangri-La Globe Travels (Client Website)
    ├── aabha-group.html                # Case study: Aabha Group Pvt. Ltd. (Client Website)
    ├── edunexus.html                   # Case study: EduNexus (Academic LMS Project)
    └── creative-nexus-club.html        # Case study: Creative Nexus Club (Academic Frontend Project)
```

## Pages Overview

- **Home (`index.html`)**: Introduces Arya Khanal with an interactive 3D business card, animated marquee, and linked previews into About, Projects, Skills, Journey, and Contact.
- **Projects (`projects.html`)**: Lists all 4 builds with category filters (`All`, `Client Work`, `Academic`, `In Progress`) and links to each detailed case study inside `projects/`.
- **Individual Project Pages (`projects/*.html`)**: Dedicated case study pages detailing project scope, role, deliverables, tech stack, learnings, and direct navigation between all projects.
- **About (`about.html`)**: Covers personal background, development approach, and timeline across client work, Lord Buddha Education Foundation (LBEF), and Higher Secondary (+2).
- **Skills (`skills.html`)**: Organizes technical skills across Frontend, Backend and Database, Programming Languages, and Design and AI Workflow, linked to the projects where they are applied.
- **Contact (`contact.html`)**: Provides direct email, phone, GitHub, LinkedIn, live Kathmandu time (NPT), and a form that composes a pre-filled `mailto:` message.

## Features

- Pure HTML5, CSS3, and vanilla JavaScript with no build step or bundler required.
- Persistent light and dark theme toggle (`localStorage`) respecting system color-scheme preferences.
- Responsive navigation bar and full-screen mobile drawer.
- Relative links throughout so every page works cleanly both on XAMPP (`http://localhost/Personal%20Portfolio/`) and when opened locally.
- Reduced-motion support via `prefers-reduced-motion`.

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
