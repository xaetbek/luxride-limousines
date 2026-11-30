
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (sectionId) => {
    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* MAIN FOOTER */}
        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand-column">
            <Link to="/" className="footer-brand-link">
              <span className="footer-monogram">LRL</span>

              <span className="footer-brand-name">
                <strong>LuxRide</strong>
                <span>LIMOUSINES</span>
              </span>
            </Link>

            <p className="footer-description">
              Elevated private transportation in
              San Francisco and the Bay Area.
              Professional chauffeur services,
              airport transfers, and luxury travel
              tailored to your journey.
            </p>

            <div className="footer-availability">
              <span className="footer-status-dot" />
              Reservations & Inquiries — 24/7
            </div>
          </div>

          {/* EXPLORE */}
          <div className="footer-column">
            <h3>Explore</h3>

            <nav
              className="footer-link-list"
              aria-label="Footer navigation"
            >
              <button onClick={() => goToSection("services")}>
                Our Services
              </button>

              <button onClick={() => goToSection("fleet")}>
                Luxury Fleet
              </button>

              <button onClick={() => goToSection("about")}>
                About Us
              </button>

              <button onClick={() => goToSection("testimonials")}>
                Testimonials
              </button>

              <Link to="/reservation">
                Request a Quote
              </Link>
            </nav>
          </div>

          {/* CONTACT */}
          <div className="footer-column footer-contact-column">
            <h3>Get in Touch</h3>

            <a
              href="tel:+14158066941"
              className="footer-contact-link"
            >
              <span className="footer-contact-label">
                CALL US
              </span>
              <span>(415) 806-6941</span>
            </a>

            <a
              href="mailto:xaetbek@gmail.com"
              className="footer-contact-link"
            >
              <span className="footer-contact-label">
                EMAIL
              </span>
              <span>xaetbek@gmail.com</span>
            </a>

            <div className="footer-service-location">
              <span className="footer-contact-label">
                SERVICE AREA
              </span>

              <p>
                San Francisco • Peninsula
                <br />
                Silicon Valley • East Bay
                <br />
                Napa & Sonoma
              </p>
            </div>
          </div>
        </div>

        {/* BOOKING STRIP */}
        <div className="footer-booking-strip">
          <div>
            <span className="footer-booking-eyebrow">
              YOUR NEXT JOURNEY
            </span>

            <h3>
              Arrive in comfort. Travel in style.
            </h3>
          </div>

          <Link
            to="/reservation"
            className="footer-booking-button"
          >
            Reserve Your Ride
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* PAYMENT METHODS */}
        <div className="footer-payment-row">
          <span className="footer-payment-title">
            Accepted Payment Methods
          </span>

          <div className="footer-payment-icons">
            <span>VISA</span>
            <span>Mastercard</span>
            <span>AMEX</span>
            <span>PayPal</span>
            <span>Apple Pay</span>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          <p>
            © {currentYear} LuxRide Limousines.
            All rights reserved.
          </p>

          <span>
            San Francisco Bay Area, California
          </span>
        </div>
      </div>
    </footer>
  );
}
