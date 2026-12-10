import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { PROFILE } from "../data/profile";

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About & Journey — Arya Khanal"
        description="About Arya Khanal — BSc (Hons) IT student at Lord Buddha Education Foundation and Frontend Developer in Kathmandu, Nepal."
        path="/about"
      />

      <header className="page-hero">
        <div className="wrap">
          <div className="crumbs mono">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About</span>
          </div>
          <h1 className="page-title">
            Who I <em>Am</em>
          </h1>
          <p className="page-sub">
            Frontend developer and BSc (Hons) Information Technology student in Kathmandu,
            building clean web interfaces and growing step by step into full-stack
            engineering.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="two-col">
            <div>
              <span
                className="mono"
                style={{ color: "var(--accent)", display: "block", marginBottom: "10px" }}
              >
                Profile
              </span>
              <h2 className="big">
                Design clarity first, <em>honest code</em> behind it.
              </h2>
            </div>
            <div className="editorial-copy">
              <p>
                I’m Arya Khanal, a BSc (Hons) IT student at Lord Buddha Education
                Foundation (LBEF) in Kathmandu, Nepal. My main strength is frontend web
                development—crafting responsive layouts, readable pages, and interactive
                components using{" "}
                <Link className="inline-link" to="/skills">
                  HTML5, CSS3, JavaScript, React, and Tailwind CSS
                </Link>
                .
              </p>
              <p>
                While studying and taking on client work for{" "}
                <Link className="inline-link" to="/projects/shangri-la-globe-travels">
                  Shangri-La Globe Travels
                </Link>{" "}
                and{" "}
                <Link className="inline-link" to="/projects/aabha-group">
                  Aabha Group Pvt. Ltd.
                </Link>
                , I pair my frontend foundations with AI-assisted development tools to
                prototype and understand backend features in PHP, Node.js, and ASP.NET
                Core MVC.
              </p>
              <p>
                My goal is straightforward: learn how every layer works under the hood so I
                can grow from a strong frontend builder into a dependable full-stack
                developer.
              </p>
            </div>
          </div>

          <div className="stats">
            {PROFILE.stats.map((st) => (
              <div key={st.label}>
                <b>{st.value}</b>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="journey" className="inv">
        <div className="wrap">
          <div className="hd mono">
            <span>Experience &amp; Education</span>
            <span>Timeline</span>
          </div>
          <div>
            <div className="timeline-row">
              <span className="mono" style={{ color: "#cfa978" }}>
                Now · 2025–2026
              </span>
              <h3>Web Developer · Client Projects</h3>
              <p>
                Designing and building the responsive frontend for the{" "}
                <Link className="inline-link" to="/projects/shangri-la-globe-travels">
                  Shangri-La Globe Travels
                </Link>{" "}
                and{" "}
                <Link className="inline-link" to="/projects/aabha-group">
                  Aabha Group Pvt. Ltd.
                </Link>{" "}
                websites, while using AI-assisted workflows for PHP content panels and
                file upload features and studying how the backend operates.
              </p>
            </div>

            <div className="timeline-row">
              <span className="mono" style={{ color: "var(--inv-mute)" }}>
                Expected 2027
              </span>
              <h3>BSc (Hons) Information Technology</h3>
              <p>
                Lord Buddha Education Foundation (LBEF), Kathmandu, Nepal. Focusing on
                software engineering, web technologies, databases, and full-stack
                application architecture through coursework and academic projects like{" "}
                <Link className="inline-link" to="/projects/edunexus">
                  EduNexus
                </Link>{" "}
                and{" "}
                <Link className="inline-link" to="/projects/creative-nexus-club">
                  Creative Nexus Club
                </Link>
                .
              </p>
            </div>

            <div className="timeline-row">
              <span className="mono" style={{ color: "var(--inv-mute)" }}>
                Completed 2024
              </span>
              <h3>Higher Secondary (+2)</h3>
              <p>
                National Creative Co-Educational School, Kathmandu, Nepal. Built
                analytical foundations before transitioning into undergraduate computer
                science and web development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="hd mono">
            <span>How I Work</span>
            <span>Principles</span>
          </div>
          <div className="two-col-even">
            <div className="panel-box">
              <span
                className="mono"
                style={{ color: "var(--accent)", display: "block", marginBottom: "8px" }}
              >
                01 · Frontend Focus
              </span>
              <h3>Responsive by default</h3>
              <p style={{ margin: 0, color: "var(--mute)", fontSize: "15.5px" }}>
                Every layout is tested across desktop and mobile viewports with clean
                semantic HTML, calm readable contrast, and smooth interactions.
              </p>
            </div>
            <div className="panel-box">
              <span
                className="mono"
                style={{ color: "var(--accent)", display: "block", marginBottom: "8px" }}
              >
                02 · Transparent Growth
              </span>
              <h3>Learn through building</h3>
              <p style={{ margin: 0, color: "var(--mute)", fontSize: "15.5px" }}>
                I use AI tools like ChatGPT, Gemini, Claude, and Google AI Studio to move
                faster on unfamiliar backend tasks—and study every piece so I understand it
                myself.
              </p>
            </div>
          </div>
          <div style={{ marginTop: "34px" }}>
            <Link className="btn p" to="/projects">
              Explore my projects →
            </Link>
            <Link className="btn" to="/skills">
              View my toolbox
            </Link>
            <Link className="btn" to="/contact">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
