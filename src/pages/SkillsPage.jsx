import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { PROFILE } from "../data/profile";

export default function SkillsPage() {
  return (
    <>
      <SeoHead
        title="Skills & Toolbox — Arya Khanal"
        description="Technical skills, frontend frameworks, backend fundamentals, programming languages, design practices, and AI tools used by Arya Khanal."
        path="/skills"
      />

      <header className="page-hero">
        <div className="wrap">
          <div className="crumbs mono">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Skills</span>
          </div>
          <h1 className="page-title">
            Technical <em>Toolbox</em>
          </h1>
          <p className="page-sub">
            The languages, frontend frameworks, backend fundamentals, design practices, and
            AI tools I use to build and ship web projects.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="skills-detail-grid">
            {PROFILE.skillPanels.map((panel) => (
              <div className="skill-panel" key={panel.id}>
                <div className="skill-panel-head">
                  <h2>{panel.title}</h2>
                  <span className="mono" style={{ color: "var(--accent)" }}>
                    {panel.subtitle}
                  </span>
                </div>
                {panel.items.map((item) => (
                  <div className="skill-item" key={item.name}>
                    <span>{item.name}</span>
                    <span className="mono">{item.note}</span>
                  </div>
                ))}
                <div className="panel-links mono">
                  <span style={{ color: "var(--mute)" }}>{panel.linksPrefix}</span>
                  {panel.links.map((lnk) => (
                    <Link key={lnk.to + lnk.label} to={lnk.to}>
                      {lnk.label} ↗
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inv">
        <div className="wrap">
          <div className="hd mono">
            <span>Applied In Practice</span>
            <span>Where these tools live</span>
          </div>
          <p className="big" style={{ marginBottom: "28px" }}>
            See these technologies used in <em>real client and academic builds.</em>
          </p>
          <Link className="btn p" to="/projects">
            Browse projects →
          </Link>
          <Link className="btn" to="/about">
            Read my journey
          </Link>
        </div>
      </section>
    </>
  );
}
