import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { PROFILE } from "../data/profile";
import { useUI } from "../hooks/useTheme";

function getKathmanduTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kathmandu"
    }).format(new Date());
  } catch {
    return "";
  }
}

export default function Navbar() {
  const { theme, toggleTheme, setCmdOpen } = useUI();
  const [clock, setClock] = useState("Kathmandu");
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const t = getKathmanduTime();
      if (t) setClock(`Kathmandu · ${t} NPT`);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const navItems = [
    { to: "/", label: "Home", end: true },
    { to: "/projects", label: "Projects" },
    { to: "/skills", label: "Skills" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" }
  ];

  return (
    <>
      <nav className="site-nav" aria-label="Main navigation">
        <div className="site-nav-inner">
          <Link className="lg" to="/">
            {PROFILE.name}
            <sup style={{ fontSize: "10px" }}>®</sup>
          </Link>
          <span className="mono clock-pill" id="clk">
            {clock}
          </span>
          <div className="nav-right">
            <div className="lk">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <button
              className="cmd-btn"
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick jump menu"
            >
              Jump · Ctrl+K
            </button>
            <button
              className="theme-btn"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <button
              className="menu-btn"
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              Menu
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`nav-drawer${drawerOpen ? " open" : ""}`}
        aria-hidden={drawerOpen ? "false" : "true"}
      >
        <div className="nav-drawer-head">
          <span className="mono">Navigation</span>
          <button
            className="nav-drawer-close"
            type="button"
            onClick={() => setDrawerOpen(false)}
          >
            Close
          </button>
        </div>
        <div className="nav-drawer-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
        <div className="mono" style={{ color: "var(--inv-mute)" }}>
          {PROFILE.location} · {PROFILE.email}
        </div>
      </div>
    </>
  );
}
