import { Link, useParams } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import ProjectDemo from "../components/ProjectDemo";
import NotFoundPage from "./NotFoundPage";
import { PROJECTS, getProjectBySlug } from "../data/projects";
import { PROFILE, SITE_URL } from "../data/profile";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  const caseSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.heroSub,
    url: `${SITE_URL}/projects/${project.slug}`,
    author: {
      "@type": "Person",
      name: PROFILE.name
    }
  };

  return (
    <>
      <SeoHead
        title={`${project.title} — Arya Khanal`}
        description={project.heroSub}
        path={`/projects/${project.slug}`}
        type="article"
        jsonLd={caseSchema}
      />

      <header className="page-hero">
        <div className="wrap">
          <div className="crumbs mono">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/projects">Projects</Link>
            <span>/</span>
            <span>{project.title}</span>
          </div>
          <h1 className="page-title">
            {project.titleNormal}
            <em>{project.titleItalic}</em>
          </h1>
          <p className="page-sub">{project.heroSub}</p>

          <div className="case-meta-grid">
            <div className="case-meta-item">
              <span className="mono">Project Type</span>
              <strong>{project.meta.type}</strong>
            </div>
            <div className="case-meta-item">
              <span className="mono">Year &amp; Status</span>
              <strong>{project.meta.status}</strong>
            </div>
            <div className="case-meta-item">
              <span className="mono">My Role</span>
              <strong>{project.meta.role}</strong>
            </div>
            <div className="case-meta-item">
              <span className="mono">Stack</span>
              <strong>{project.meta.stack}</strong>
            </div>
          </div>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="case-summary-band">
            <div>
              <span
                className="mono"
                style={{ color: "var(--accent)", display: "block", marginBottom: "8px" }}
              >
                {project.bannerEyebrow}
              </span>
              <h2>{project.bannerHeading}</h2>
              <p>{project.bannerCopy}</p>
            </div>
            <ProjectDemo type={project.demoType} />
          </div>
        </div>
      </section>

      <section style={{ paddingTop: "12px" }}>
        <div className="wrap">
          <div className="two-col">
            <div>
              <span
                className="mono"
                style={{ color: "var(--accent)", display: "block", marginBottom: "10px" }}
              >
                Overview &amp; Scope
              </span>
              <h2 className="big">
                {project.overviewHeadingStart}
                <em>{project.overviewHeadingEm}</em>.
              </h2>
            </div>
            <div className="editorial-copy">
              {project.overviewParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="inv">
        <div className="wrap">
          <div className="hd mono">
            <span>{project.deliverablesSection[0]}</span>
            <span>{project.deliverablesSection[1]}</span>
          </div>
          <div className="two-col-even">
            <div className="panel-box">
              <h3>{project.deliverablesLeft.title}</h3>
              <ul className="clean-list">
                {project.deliverablesLeft.items.map((item, idx) => (
                  <li key={item}>
                    <span className="num mono">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel-box">
              <h3>{project.deliverablesRight.title}</h3>
              <ul className="clean-list">
                {project.deliverablesRight.items.map((item, idx) => (
                  <li key={item}>
                    <span className="num mono">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="hd mono">
            <span>Continue Exploring</span>
            <Link to="/projects" style={{ textDecoration: "none" }}>
              All projects ↗
            </Link>
          </div>
          <div className="project-switcher" aria-label="Switch project">
            {PROJECTS.map((p) => (
              <Link
                key={p.slug}
                className={p.slug === project.slug ? "current" : ""}
                to={`/projects/${p.slug}`}
              >
                {p.number} · {p.title}
              </Link>
            ))}
          </div>
          <div className="case-nav">
            <Link className="case-nav-link" to={`/projects/${prevProject.slug}`}>
              <span className="mono" style={{ color: "var(--mute)" }}>
                ← Previous Project
              </span>
              <h3>{prevProject.title}</h3>
            </Link>
            <Link className="case-nav-link next" to={`/projects/${nextProject.slug}`}>
              <span className="mono" style={{ color: "var(--mute)" }}>
                Next Project →
              </span>
              <h3>{nextProject.title}</h3>
            </Link>
          </div>
          <div
            style={{
              marginTop: "28px",
              display: "flex",
              flexWrap: "wrap",
              gap: "10px"
            }}
          >
            <Link className="btn sm" to="/skills">
              Skills used →
            </Link>
            <Link className="btn sm" to="/about">
              About &amp; journey →
            </Link>
            <Link className="btn sm p" to="/contact">
              Discuss a project →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
