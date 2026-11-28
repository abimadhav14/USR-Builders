
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Promoters", path: "/promoters" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Why Choose Us", path: "/why-choose-us" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="navbar">
      <Link to="/" className="nav-brand" onClick={closeMenu}>
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 52 52">
            <path
              d="M5 42 26 7l21 35H5Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M15 42V28l11-18 11 18v14M21 42V29h10v13M10 34h8m16 0h8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </span>

        <span className="brand-copy">
          <strong>USR</strong>
          <small>BUILDERS</small>
        </span>
      </Link>

      <button
        type="button"
        className={`mobile-menu-toggle ${menuOpen ? "is-open" : ""}`}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        className={`nav-links ${menuOpen ? "nav-open" : ""}`}
        aria-label="Main navigation"
      >
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={closeMenu}
          >
            {item.name}
          </NavLink>
        ))}

        <a
          href="tel:+919865763470"
          className="nav-call-button"
          onClick={closeMenu}
        >
          Call Us
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
