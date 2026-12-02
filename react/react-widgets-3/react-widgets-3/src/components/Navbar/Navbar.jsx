import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../../components/styles/Navbar.scss";
import "../../components/styles/variables.scss";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/font-size", label: "Font Size" },
  { to: "/text-align", label: "Text Align" },
  { to: "/rgb-slider", label: "RGB Slider" },
  { to: "/clock", label: "Clock" },
  { to: "/color-name", label: "Color Name" },
  { to: "/greeting-toggle", label: "Greeting" },
  { to: "/show-hide", label: "Show / Hide" },
  { to: "/counter", label: "Counter" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar__top">
        <NavLink to="/" className="navbar__brand" onClick={closeMenu}>
          My App
        </NavLink>

        {/* Hamburger button visible below 900px */}
        <button
          type="button"
          className="navbar__toggle"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="primary-nav-links"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
        </button>
      </div>

      <ul
        id="primary-nav-links"
        className={`navbar__links ${isOpen ? "navbar__links--open" : ""}`}
      >
        {NAV_ITEMS.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `navbar__link ${isActive ? "navbar__link--active" : ""}`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
