import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import LoaderCurtain from "../components/LoaderCurtain";
import BusinessCard3D from "../components/BusinessCard3D";
import ProjectDemo from "../components/ProjectDemo";
import { PROFILE, SITE_URL } from "../data/profile";
import { PROJECTS } from "../data/projects";
import { useUI } from "../hooks/useTheme";

const RIBBON_TEXT = [
  "React & Tailwind",
  "Responsive UI",
  "JavaScript ES6+",
  "Client Websites",
  "Full-Stack Learning",
  "Kathmandu, Nepal"
]
  .map((s) => `${s} ✦ `)
  .join("");

export default function HomePage() {
  const { accent, setAccent, radius, setRadius, showToast } = useUI();
  const heroLeftRef = useRef(null);
  const spineWrapRef = useRef(null);
  const [spineScale, setSpineScale] = useState(0.2);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: SITE_URL,
    jobTitle: PROFILE.role,
    email: `mailto:${PROFILE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "NP"
    },
    alumniOf: PROFILE.education,
    sameAs: [PROFILE.github, PROFILE.linkedin]
  };

  useEffect(() => {
    function updateSpine() {
      const el = spineWrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh * 0.72 - r.top) / Math.max(1, r.height);
      setSpineScale(Math.min(1, Math.max(0.12, progress)));
    }
    window.addEventListener("scroll", updateSpine, { passive: true });
    updateSpine();
    return () => window.removeEventListener("scroll", updateSpine);
  }, []);

  function handleHeroPointerMove(e) {
    const el = heroLeftRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    el.style.setProperty("--hx", `${x.toFixed(1)}%`);
    el.style.setProperty("--hy", `${y.toFixed(1)}%`);
  }

  return (
    <>
      <SeoHead
        title="Arya Khanal — Frontend Developer"
        description="Portfolio of Arya Khanal — Frontend Developer and BSc (Hons) IT student in Kathmandu, Nepal building responsive React and Tailwind websites."
        path="/"
        jsonLd={personSchema}
      />

      <LoaderCurtain />

      <section id="home">
        <div className="wrap">
          <div className="hero-shell">
            <div
              className="hero-left"
              ref={heroLeftRef}
              onPointerMove={handleHeroPointerMove}
            >
              <span className="hero-eyebrow mono">
                <i />
                Open to Work · Kathmandu
              </span>

              <div>
                <h1 aria-label={PROFILE.name}>
                  <span className="l">Arya</span>
                  <span className="l">Khanal</span>
                </h1>
                <p className="lead">{PROFILE.tagline}</p>
                <div>
                  <Link className="btn p" to="/projects">
                    Explore projects →
                  </Link>
                  <Link className="btn" to="/contact">
                    Get in touch
                  </Link>
                </div>
              </div>

              <div className="hero-meta-foot mono">
                <span>BSc (Hons) IT · LBEF 2027</span>
                <span>4 Projects · 2 Client Builds</span>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-right-head mono">
                <span>Digital Card</span>
                <span>2026 Edition</span>
              </div>

              <BusinessCard3D />

              <div
                className="hero-right-head mono"
                style={{ fontSize: "10.5px", opacity: 0.75 }}
              >
                <span>Silver / Charcoal</span>
                <span>Ctrl+K to Jump</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {RIBBON_TEXT + RIBBON_TEXT + RIBBON_TEXT + RIBBON_TEXT}
        </div>
      </div>

      <section id="about">
        <div className="wrap">
          <div className="hd mono">
            <span>(01) About</span>
            <Link to="/about" style={{ textDecoration: "none" }}>
              Read full story ↗
            </Link>
          </div>
          <p className="big">
            I’m a BSc (Hons) IT student at <em>{PROFILE.education}</em> who builds
            responsive websites with HTML, CSS, JavaScript and React. I use AI tools to
            move faster while I learn the backend, and I’m aiming for <em>full stack</em>.
          </p>
          <div className="stats">
            {PROFILE.stats.map((st) => (
              <div key={st.label}>
                <b>{st.value}</b>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
          <div className="section-foot">
            <span className="mono" style={{ color: "var(--mute)" }}>
              Kathmandu, Nepal · LBEF
            </span>
            <Link className="btn" to="/about">
              About &amp; journey →
            </Link>
          </div>
        </div>
      </section>

      <section id="work" className="inv">
        <div className="wrap">
          <div className="hd mono">
            <span>(02) Selected work · Stacking Showcase</span>
            <Link to="/projects" style={{ textDecoration: "none" }}>
              All projects ↗
            </Link>
          </div>

          <div className="stack-deck">
            {PROJECTS.map((proj) => (
              <article className="stack-card" key={proj.slug}>
                <div>
                  <div className="stack-card-meta mono">
                    <span>{proj.number} / 04</span>
                    <span>{proj.homeMeta}</span>
                  </div>
                  <h3>{proj.title}</h3>
                  <p className="stack-card-desc">{proj.shortSummary}</p>
                  <div className="stack-card-foot">
                    <span
                      className="mono"
                      style={{ fontSize: "11px", color: "#b5aca0" }}
                    >
                      {proj.stackShort}
                    </span>
                    <Link className="btn sm p" to={`/projects/${proj.slug}`}>
                      Open case study ↗
                    </Link>
                  </div>
                </div>
                <div className="stack-card-demo">
                  <ProjectDemo type={proj.demoType} />
                </div>
              </article>
            ))}
          </div>

          <div className="section-foot">
            <span className="mono" style={{ color: "var(--inv-mute)" }}>
              Scroll to stack projects · interact with each UI preview
            </span>
            <Link className="btn p" to="/projects">
              Explore all projects →
            </Link>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="wrap">
          <div className="hd mono">
            <span>(03) Toolbox &amp; Live Studio</span>
            <Link to="/skills" style={{ textDecoration: "none" }}>
              Full breakdown ↗
            </Link>
          </div>

          <div className="toolbox-bento">
            <div className="bento-card">
              <h3>Frontend Craft &amp; Live Theme Studio</h3>
              <p>
                HTML5, CSS3, JavaScript (ES6+), React.js, Next.js (basic), Tailwind CSS,
                plus responsive web &amp; UI/UX design. Customize this site’s live CSS
                tokens below:
              </p>
              <div className="studio-controls">
                <div className="studio-row">
                  <span className="mono" style={{ color: "var(--mute)" }}>
                    Accent Tint:
                  </span>
                  <div className="playground-pills">
                    {[
                      { id: "champagne", label: "Champagne" },
                      { id: "terracotta", label: "Terracotta" },
                      { id: "sage", label: "Sage" }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        className={`mini-btn${accent === opt.id ? " active" : ""}`}
                        type="button"
                        onClick={() => {
                          setAccent(opt.id);
                          showToast(`Accent switched to ${opt.id}`);
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="studio-row">
                  <span className="mono" style={{ color: "var(--mute)" }}>
                    Card Corners:
                  </span>
                  <div className="playground-pills">
                    {[
                      { val: "4px", label: "Sharp 4px" },
                      { val: "16px", label: "Soft 16px" },
                      { val: "28px", label: "Sculpted 28px" }
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        className={`mini-btn${radius === opt.val ? " active" : ""}`}
                        type="button"
                        onClick={() => {
                          setRadius(opt.val);
                          showToast(`Corner radius set to ${opt.val}`);
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bento-card">
              <h3>Backend Learning Path</h3>
              <p>Moving from responsive interfaces toward full-stack architecture.</p>
              <div className="bento-flow">
                <span className="flow-node">React / JS</span>
                <span className="flow-arrow">→</span>
                <span className="flow-node">PHP / Node / REST</span>
                <span className="flow-arrow">→</span>
                <span className="flow-node">MySQL / SQLite</span>
              </div>
              <p style={{ marginTop: "16px", marginBottom: 0 }}>
                <strong>Languages:</strong> Python, R, Java · <strong>AI tools:</strong>{" "}
                ChatGPT, Gemini, Claude, Google AI Studio
              </p>
            </div>
          </div>

          <div className="section-foot">
            <span className="mono" style={{ color: "var(--mute)" }}>
              Frontend core · Growing into full stack
            </span>
            <Link className="btn" to="/skills">
              View detailed skills →
            </Link>
          </div>
        </div>
      </section>

      <section className="inv">
        <div className="wrap">
          <div className="hd mono">
            <span>(04) Journey</span>
            <Link to="/about#journey" style={{ textDecoration: "none" }}>
              Full timeline ↗
            </Link>
          </div>
          <div className="journey-spine" id="journey-spine" ref={spineWrapRef}>
            <div className="spine-track" aria-hidden="true">
              <div
                className="spine-fill"
                style={{ transform: `scaleY(${spineScale.toFixed(3)})` }}
              />
            </div>

            <div className="xp">
              <span className="mono">Now</span>
              <h3>Web Developer · Client Projects</h3>
              <p>
                Building the frontend for the{" "}
                <Link className="inline-link" to="/projects/shangri-la-globe-travels">
                  Shangri-La Globe Travels
                </Link>{" "}
                and{" "}
                <Link className="inline-link" to="/projects/aabha-group">
                  Aabha Group
                </Link>{" "}
                websites, using AI-assisted tools for backend features while learning how
                they work.
              </p>
            </div>

            <div className="xp">
              <span className="mono">Expected 2027</span>
              <h3>BSc (Hons) Information Technology</h3>
              <p>Lord Buddha Education Foundation (LBEF), Kathmandu, Nepal.</p>
            </div>

            <div className="xp">
              <span className="mono">Completed 2024</span>
              <h3>Higher Secondary (+2)</h3>
              <p>National Creative Co-Educational School, Kathmandu, Nepal.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <div className="hd mono">
            <span>(05) Contact</span>
            <span id="clk2">{PROFILE.location}</span>
          </div>
          <p className="big" style={{ marginBottom: "28px" }}>
            Have a project, internship or idea? <em>Let’s talk.</em>
          </p>
          <a className="em" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <div className="cl mono">
            <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <Link to="/contact">Contact page →</Link>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </section>
    </>
  );
}
