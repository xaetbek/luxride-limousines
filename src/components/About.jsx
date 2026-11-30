
import React from "react";
import {
  Clock3,
  ShieldCheck,
  Sparkles,
  MapPin,
} from "lucide-react";
import "./About.css";

const values = [
  {
    icon: Clock3,
    title: "Punctuality",
    description: "Reliable transportation, thoughtfully scheduled.",
  },
  {
    icon: ShieldCheck,
    title: "Professionalism",
    description: "Courteous chauffeurs and attentive service.",
  },
  {
    icon: Sparkles,
    title: "Comfort",
    description: "A refined experience from pickup to arrival.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="about-container">

        {/* SECTION INTRODUCTION */}
        <div className="about-intro">
          <div className="about-eyebrow">
            <span className="about-gold-line" />
            THE LUXRIDE EXPERIENCE
            <span className="about-gold-line" />
          </div>

          <h2 id="about-heading" className="about-title">
            More Than a Ride.
            <span> A Better Way to Travel.</span>
          </h2>

          <p className="about-description">
            At LuxRide Limousines, we believe luxury
            transportation should be effortless.
            We provide professional chauffeur services,
            airport transfers, and private transportation
            throughout San Francisco and the Bay Area,
            with a focus on comfort, reliability,
            and personalized service.
          </p>
        </div>

        {/* COMPACT VALUES */}
        <div className="about-values">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                className="about-value"
                key={value.title}
              >
                <div className="about-value-icon">
                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <div className="about-value-content">
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
