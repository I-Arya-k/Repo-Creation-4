# Arya Khanal — Personal Portfolio

Multi-page personal portfolio website for Arya Khanal, a Frontend Developer and BSc (Hons) Information Technology student based in Kathmandu, Nepal.

## Folder Structure

```text
Personal Portfolio/
├── index.html                          # Landing page with hero, profile summary, selected work, skills, journey, and contact
├── projects.html                       # Filterable overview of all client and academic projects
├── about.html                          # Profile, core principles, and education/experience timeline
├── skills.html                         # Detailed breakdown of frontend, backend, languages, design, and AI tools
├── contact.html                        # Direct contact channels, copy-email button, and interactive email composer
├── README.md                           # Project documentation
├── assets/
│   ├── css/
│   │   ├── base.css                    # Warm oat and sage palette, readable typography tokens, navigation, footer
│   │   ├── home.css                    # Home page hero, quick profile card, work cards, toolbox, and journey rows
│   │   └── pages.css                   # Subpage heroes, project filters, case study layouts, timeline, and contact form
│   └── js/
│       ├── main.js                     # Theme switcher, Kathmandu NPT clock, and mobile menu drawer
│       └── pages.js                    # Project category filtering, copy-email helper, and mailto form composer
└── projects/
    ├── shangri-la-globe-travels.html   # Case study: Shangri-La Globe Travels (Client Website)
    ├── aabha-group.html                # Case study: Aabha Group Pvt. Ltd. (Client Website)
    ├── edunexus.html                   # Case study: EduNexus (Academic LMS Project)
    └── creative-nexus-club.html        # Case study: Creative Nexus Club (Academic Frontend Project)
```

## Design and Typography

- **Reading-First Typography**: Uses `Lora` for headings, `Plus Jakarta Sans` for body copy (`17px` with `1.72` line height and `66ch` max measure), and `JetBrains Mono` for compact metadata labels.
- **Calm Color System**: Warm oat linen and muted sage green palette in light mode, paired with deep pine-slate and soft mist tones in dark mode.
- **Zero Flashy Motion**: Instant page loads without preloaders, spinning badges, marquees, or cursor-tracking distractions.

## Pages Overview

- **Home (`index.html`)**: Introduces Arya Khanal with a static profile summary card and linked previews into About, Selected Work, Toolbox, Journey, and Contact.
- **Projects (`projects.html`)**: Lists all 4 builds with category filters (`All`, `Client Work`, `Academic`, `In Progress`) and links to each detailed case study inside `projects/`.
- **Individual Project Pages (`projects/*.html`)**: Dedicated case study pages detailing project scope, role, deliverables, tech stack, learnings, and direct navigation between all projects.
- **About (`about.html`)**: Covers personal background, development approach, and timeline across client work, Lord Buddha Education Foundation (LBEF), and Higher Secondary (+2).
- **Skills (`skills.html`)**: Organizes technical skills across Frontend, Backend and Database, Programming Languages, and Design and AI Workflow, linked to the projects where they are applied.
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
