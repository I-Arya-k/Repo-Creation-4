import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import ProjectDemo from "../components/ProjectDemo";
import { PROJECTS } from "../data/projects";
import { SITE_URL } from "../data/profile";

const FILTERS = [
  { id: "all", label: "All (4)" },
  { id: "client", label: "Client Work (2)" },
  { id: "academic", label: "Academic (2)" },
  { id: "in-progress", label: "In Progress (2)" }
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Projects — Arya Khanal",
    url: `${SITE_URL}/projects`,
    description: "Selected client and academic web development projects by Arya Khanal."
  };

  return (
    <>
      <SeoHead
        title="Projects — Arya Khanal"
        description="Selected client and academic web development projects by Arya Khanal, with interactive UI previews and detailed case studies."
        path="/projects"
        jsonLd={collectionSchema}
      />

      <header className="page-hero">
        <div className="wrap">
          <div className="crumbs mono">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Projects</span>
          </div>
          <h1 className="page-title">
            Selected <em>Projects</em>
          </h1>
          <p className="page-sub">
            Client websites and academic builds paired with interactive UI demos showing
            how each site’s actual sections work.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="filter-bar">
            <div className="filter-pills" role="group" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  className={`filter-btn${activeFilter === f.id ? " active" : ""}`}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="mono" id="proj-count" style={{ color: "var(--mute)" }}>
              Showing {visibleProjects.length} of {PROJECTS.length} projects
            </span>
          </div>

          <div className="proj-spread-list">
            {visibleProjects.map((proj, idx) => (
              <article
                key={proj.slug}
                className={`proj-spread${idx % 2 === 1 ? " reverse" : ""}`}
              >
                <div className="proj-spread-info">
                  <div>
                    <div className="proj-card-top">
                      <span className="mono" style={{ color: "var(--mute)" }}>
                        {proj.number} · {proj.year}
                      </span>
                      <span className="proj-badge">{proj.categoryLabel}</span>
                    </div>
                    <h2>{proj.title}</h2>
                    <p>{proj.cardSummary}</p>
                  </div>
                  <div className="proj-card-foot">
                    <div className="tag-row">
                      {proj.stack.map((tech) => (
                        <span className="tag" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link className="btn sm p" to={`/projects/${proj.slug}`}>
                      Case study ↗
                    </Link>
                  </div>
                </div>
                <div className="proj-spread-demo">
                  <ProjectDemo type={proj.demoType} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inv">
        <div className="wrap">
          <div className="hd mono">
            <span>Collaboration</span>
            <span>Open to work</span>
          </div>
          <p className="big" style={{ marginBottom: "28px" }}>
            Want to discuss how a project was built or start something new?{" "}
            <em>Let’s talk.</em>
          </p>
          <Link className="btn p" to="/contact">
            Start a conversation →
          </Link>
          <Link className="btn" to="/skills">
            View my toolbox
          </Link>
          <Link className="btn" to="/about">
            About &amp; journey
          </Link>
        </div>
      </section>
    </>
  );
}
