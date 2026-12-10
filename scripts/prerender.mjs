import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const siteUrl = "https://aryakhanal.com.np";

const routes = [
  {
    path: "/",
    title: "Arya Khanal — Frontend Developer",
    description:
      "Portfolio of Arya Khanal — Frontend Developer and BSc (Hons) IT student in Kathmandu, Nepal building responsive React and Tailwind websites."
  },
  {
    path: "/projects",
    title: "Projects — Arya Khanal",
    description:
      "Selected client and academic web development projects by Arya Khanal, with interactive UI previews and detailed case studies."
  },
  {
    path: "/skills",
    title: "Skills & Toolbox — Arya Khanal",
    description:
      "Technical skills, frontend frameworks, backend fundamentals, programming languages, design practices, and AI tools used by Arya Khanal."
  },
  {
    path: "/about",
    title: "About & Journey — Arya Khanal",
    description:
      "About Arya Khanal — BSc (Hons) IT student at Lord Buddha Education Foundation and Frontend Developer in Kathmandu, Nepal."
  },
  {
    path: "/contact",
    title: "Contact — Arya Khanal",
    description:
      "Contact Arya Khanal for frontend development projects, internships, or collaboration."
  },
  {
    path: "/projects/shangri-la-globe-travels",
    title: "Shangri-La Globe Travels — Arya Khanal",
    description:
      "Multi-page travel agency website featuring curated tour packages, travel services, and destination galleries—built with responsive frontend layouts and AI-assisted PHP content management."
  },
  {
    path: "/projects/aabha-group",
    title: "Aabha Group Pvt. Ltd. — Arya Khanal",
    description:
      "Corporate website unifying media, advertising, IT hardware, and consultancy divisions with responsive layouts, interactive components, and AI-assisted PHP admin uploads."
  },
  {
    path: "/projects/edunexus",
    title: "EduNexus — Arya Khanal",
    description:
      "Academic learning management system featuring course browsing, student enrollment, structured lessons, interactive quizzes, and role-based access control."
  },
  {
    path: "/projects/creative-nexus-club",
    title: "Creative Nexus Club — Arya Khanal",
    description:
      "Multi-page discovery website designed to help users explore clubs, activities, and creative experiences across Nepal with responsive layouts and interactive frontend components."
  }
];

function escapeAttr(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

try {
  execSync("npx vite build --ssr src/entry-server.jsx --outDir dist-ssr", {
    stdio: "inherit"
  });

  const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
  const entryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
  const { render } = await import(entryUrl);

  for (const route of routes) {
    const appHtml = render(route.path);
    const fullUrl = siteUrl + route.path;

    let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    html = html.replace(/<title>.*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${escapeAttr(route.description)}">`
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*">/,
      `<link rel="canonical" href="${fullUrl}">`
    );
    html = html.replace(
      /<meta property="og:title" content="[^"]*">/,
      `<meta property="og:title" content="${escapeAttr(route.title)}">`
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*">/,
      `<meta property="og:description" content="${escapeAttr(route.description)}">`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*">/,
      `<meta property="og:url" content="${fullUrl}">`
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*">/,
      `<meta name="twitter:title" content="${escapeAttr(route.title)}">`
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*">/,
      `<meta name="twitter:description" content="${escapeAttr(route.description)}">`
    );

    const outPath =
      route.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.path.slice(1), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf-8");
    console.log(`Pre-rendered ${route.path} -> ${path.relative(rootDir, outPath)}`);
  }
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}
