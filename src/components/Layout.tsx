import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { person } from "@/data/content";
const nav = [
  ["/portfolio", "Work"],
  ["/business", "Business"],
  ["/ai-technology", "AI & Technology"],
  ["/design", "Design"],
  ["/photography", "Photography"],
  ["/about", "About"],
  ["/contact", "Contact"],
];
export default function Layout() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header no-print">
        <div className="container-x header-inner">
          <Link
            className="wordmark"
            to="/"
            aria-label="Sam Laulusa home"
            onClick={() => setOpen(false)}
          >
            Sam Laulusa<span>.</span>
          </Link>
          <button
            ref={toggle}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav
            id="primary-nav"
            aria-label="Primary"
            className={open ? "primary-nav is-open" : "primary-nav"}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setOpen(false);
                toggle.current?.focus();
              }
            }}
          >
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer no-print container-x">
        <div>
          <Link to="/contact" className="footer-title">
            Contact Sam
          </Link>
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </div>
        <div className="footer-links">
          {person.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
          <Link to="/experience">Work history</Link>
          <Link to="/resume">Résumé</Link>
        </div>
        <p className="footer-credit">
          © {new Date().getFullYear()} {person.name} · {person.location}
        </p>
      </footer>
    </>
  );
}
