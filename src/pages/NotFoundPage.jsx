import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found — Arya Khanal"
        description="The requested page could not be found on Arya Khanal's portfolio."
        path="/404"
      />
      <header className="page-hero">
        <div className="wrap">
          <span className="mono" style={{ color: "var(--accent)" }}>
            404 · Not Found
          </span>
          <h1 className="page-title" style={{ marginTop: "12px" }}>
            Page <em>Not Found</em>
          </h1>
          <p className="page-sub">
            The page you’re looking for doesn’t exist or may have moved.
          </p>
          <div style={{ marginTop: "28px" }}>
            <Link className="btn p" to="/">
              Back to home →
            </Link>
            <Link className="btn" to="/projects">
              Browse projects
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
