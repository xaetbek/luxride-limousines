
import React from "react";
import "./Hero.css";

export default function Hero() {
  const scrollToFleet = (event) => {
    event.preventDefault();

    document.getElementById("fleet")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      className="hero"
      aria-labelledby="hero-heading"
    >
      <div className="hero-container">

        {/* LOCATION */}
        <div className="hero-eyebrow">
          <span className="hero-gold-line" />

          <span>
            SAN FRANCISCO BAY AREA
          </span>

          <span className="hero-gold-line" />
        </div>

        {/* MAIN HEADING */}
        <h1 id="hero-heading" className="hero-heading">
          Luxury Travel.
          <span>Exceptional Service.</span>
        </h1>

        {/* DESCRIPTION */}
        <p className="hero-description">
          Experience refined luxury transportation
          throughout San Francisco and the Bay Area.
          From private chauffeur services and
          airport transfers to corporate travel,
          every journey is designed around
          your comfort.
        </p>

        {/* SINGLE SECONDARY ACTION */}
        <a
          href="#fleet"
          className="hero-explore-link"
          onClick={scrollToFleet}
        >
          Explore Our Fleet
          <span aria-hidden="true">↗</span>
        </a>

        {/* SERVICE HIGHLIGHTS */}
        <div className="hero-features">
          <div className="hero-feature">
            <span aria-hidden="true">✦</span>
            Professional Chauffeurs
          </div>

          <div className="hero-feature">
            <span aria-hidden="true">✦</span>
            Airport Transfers
          </div>

          <div className="hero-feature">
            <span aria-hidden="true">✦</span>
            Private Transportation
          </div>
        </div>

      </div>

      {/* BOTTOM GOLD ACCENT */}
      <div className="hero-bottom-border" />
    </section>
  );
}
