import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/insights", label: "Insights" },
  { to: "/breakdowns", label: "Breakdowns" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Close the mobile menu on route change / resize back to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent background scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className={`navbar ${isOpen ? "menu-open" : ""}`}>
      <div className="container navbar-container">
        <Link to="/" className="logo" onClick={() => setIsOpen(false)}>
          𝓝𝓮𝓵𝓽𝓲𝓷𝓮<span>.</span>
        </Link>

        <nav className="nav-links">
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="contact-btn">
          Let's Talk →
        </Link>

        <button
          className="menu-toggle"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile slide-down panel */}
      <div className="mobile-panel">
        <nav className="mobile-links">
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} onClick={() => setIsOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/contact"
          className="contact-btn mobile-contact-btn"
          onClick={() => setIsOpen(false)}
        >
          Let's Talk →
        </Link>
      </div>
    </header>
  );
}

export default Navbar;