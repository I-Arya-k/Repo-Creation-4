import { useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { PROFILE } from "../data/profile";
import { useUI } from "../hooks/useTheme";

export default function ContactPage() {
  const { showToast } = useUI();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Client Website");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    showToast(`Copied ${PROFILE.email}`);
    setTimeout(() => setCopied(false), 1800);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("Please fill in your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
    setStatus(`Opening your email client to send directly to ${PROFILE.email}...`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <SeoHead
        title="Contact — Arya Khanal"
        description="Contact Arya Khanal for frontend development projects, internships, or collaboration."
        path="/contact"
      />

      <header className="page-hero">
        <div className="wrap">
          <div className="crumbs mono">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </div>
          <h1 className="page-title">
            Let’s <em>Talk</em>
          </h1>
          <p className="page-sub">
            Open to frontend internships, freelance website builds, and collaborative
            student or startup projects.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <div className="hd mono" style={{ marginBottom: "24px" }}>
                <span>Direct Channels</span>
                <span id="clk2">{PROFILE.location}</span>
              </div>
              <a
                className="em"
                style={{ marginBottom: "16px" }}
                href={`mailto:${PROFILE.email}`}
              >
                {PROFILE.email}
              </a>
              <div style={{ marginBottom: "28px" }}>
                <button className="copy-btn" type="button" onClick={handleCopy}>
                  {copied ? "Copied!" : "Copy email"}
                </button>
              </div>

              <ul className="clean-list">
                <li>
                  <span className="num mono">01</span>
                  <div>
                    <div className="mono" style={{ color: "var(--mute)" }}>
                      Phone
                    </div>
                    <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                  </div>
                </li>
                <li>
                  <span className="num mono">02</span>
                  <div>
                    <div className="mono" style={{ color: "var(--mute)" }}>
                      GitHub
                    </div>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {PROFILE.githubLabel} ↗
                    </a>
                  </div>
                </li>
                <li>
                  <span className="num mono">03</span>
                  <div>
                    <div className="mono" style={{ color: "var(--mute)" }}>
                      LinkedIn
                    </div>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {PROFILE.linkedinLabel} ↗
                    </a>
                  </div>
                </li>
                <li>
                  <span className="num mono">04</span>
                  <div>
                    <div className="mono" style={{ color: "var(--mute)" }}>
                      Location
                    </div>
                    <span>{PROFILE.location}</span>
                  </div>
                </li>
              </ul>

              <div
                style={{
                  marginTop: "24px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px"
                }}
              >
                <Link className="btn sm" to="/projects">
                  View projects →
                </Link>
                <Link className="btn sm" to="/skills">
                  View skills →
                </Link>
                <Link className="btn sm" to="/about">
                  About me →
                </Link>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <span className="mono" style={{ color: "var(--accent)" }}>
                Compose a message
              </span>
              <div className="field">
                <label className="mono" htmlFor="c-name">
                  Your Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sita Sharma"
                  required
                />
              </div>
              <div className="field">
                <label className="mono" htmlFor="c-email">
                  Your Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="field">
                <label className="mono" htmlFor="c-topic">
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option value="Client Website">Client Website</option>
                  <option value="Frontend Internship">Frontend Internship</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="General Question">General Question</option>
                </select>
              </div>
              <div className="field">
                <label className="mono" htmlFor="c-message">
                  Message
                </label>
                <textarea
                  id="c-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, timeline, or idea..."
                  required
                />
              </div>
              <div>
                <button className="btn p" type="submit">
                  Send via email client →
                </button>
              </div>
              <p className="form-status" aria-live="polite">
                {status}
              </p>
            </form>
          </div>

          <div className="letter-preview" aria-live="polite">
            <span
              className="mono"
              style={{ color: "var(--accent)", display: "block", marginBottom: "6px" }}
            >
              Live Message Preview
            </span>
            <h3>
              [Portfolio] {topic} — {name.trim() || "Your Name"}
            </h3>
            <p>
              {message.trim() ||
                "Start typing your message to preview how your note will look..."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
