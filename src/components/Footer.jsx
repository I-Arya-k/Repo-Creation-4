import { Link } from "react-router-dom";
import { PROFILE } from "../data/profile";

export default function Footer() {
  return (
    <footer className="inv" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap mono" style={{ textTransform: "none", letterSpacing: 0 }}>
        <span>© 2026 {PROFILE.name}</span>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{ textDecoration: "none" }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
