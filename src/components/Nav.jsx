
import React, { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import "./Nav.css";

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    setMenuOpen(false);

    if (location.pathname === "/") {
      const element = document.getElementById(sectionId);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    } else {
      // ScrollToHash in App.jsx handles scrolling
      navigate(`/#${sectionId}`);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav">
      <div className="nav-container">

        {/* BRAND */}
        <Link
          to="/"
          className="nav-brand"
          onClick={() => {
            closeMenu();

            if (location.pathname === "/") {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }
          }}
          aria-label="LuxRide Limousines homepage"
        >
          <div className="nav-logo">
            LRL
          </div>

          <div className="nav-brand-text">
            <span className="nav-title">
              LuxRide
            </span>

            <span className="nav-subtitle">
              LIMOUSINES
            </span>
          </div>
        </Link>

        {/* DESKTOP & MOBILE NAVIGATION */}
        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}
          aria-label="Main navigation"
        >
          <button
            type="button"
            className="nav-section-link"
            onClick={() => scrollToSection("services")}
          >
            Services
          </button>

          <button
            type="button"
            className="nav-section-link"
            onClick={() => scrollToSection("fleet")}
          >
            Our Fleet
          </button>

          <button
            type="button"
            className="nav-section-link"
            onClick={() => scrollToSection("about")}
          >
            About Us
          </button>

          <button
            type="button"
            className="nav-section-link"
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </button>

          <Link
            to="/reservation"
            className="btn-book"
            onClick={closeMenu}
          >
            Book Now
            <span aria-hidden="true">↗</span>
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className={`nav-menu-toggle ${menuOpen ? "active" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

      </div>
    </header>
  );
}
