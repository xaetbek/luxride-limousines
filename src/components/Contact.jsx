
import React from "react";
import {
  Phone,
  Mail,
  Clock3,
  ArrowUpRight,
} from "lucide-react";
import "./Contact.css";

const contactDetails = [
  {
    icon: Phone,
    label: "PHONE",
    title: "(415) 806-6941",
    description: "Call us for transportation inquiries.",
    href: "tel:+14158066941",
  },
  {
    icon: Mail,
    label: "EMAIL",
    title: "xaetbek@gmail.com",
    description: "Send us your questions or trip details.",
    href: "mailto:xaetbek@gmail.com",
  },
  {
    icon: Clock3,
    label: "AVAILABILITY",
    title: "24/7 Service",
    description: "Transportation by reservation.",
    href: null,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="contact-container">

        {/* HEADER */}
        <div className="contact-header">
          <div className="contact-eyebrow">
            <span className="contact-gold-line" />
            GET IN TOUCH
            <span className="contact-gold-line" />
          </div>

          <h2 id="contact-heading">
            Contact <span>LuxRide.</span>
          </h2>

          <p>
            Have questions about our chauffeur services?
            We're here to assist with your transportation needs.
          </p>
        </div>

        {/* CONTACT CARDS */}
        <div className="contact-grid">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div className="contact-card" key={item.label}>
                <div className="contact-icon">
                  <Icon
                    size={20}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <span className="contact-label">
                  {item.label}
                </span>

                {item.href ? (
                  <a
                    href={item.href}
                    className="contact-card-link"
                  >
                    {item.title}
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <h3 className="contact-card-title">
                    {item.title}
                  </h3>
                )}

                <p>{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* BOTTOM NOTE */}
        <p className="contact-bottom">
          Serving San Francisco and the greater Bay Area.
        </p>

      </div>
    </section>
  );
}
