
import React from "react";
import {
  Plane,
  BriefcaseBusiness,
  Heart,
  CalendarDays,
  MapPinned,
  Clock3,
  ArrowUpRight,
} from "lucide-react";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Airport Transfers",
    description:
      "Seamless airport transportation to and from SFO, SJC, and OAK, with professional chauffeurs and dependable pickup coordination.",
    icon: Plane,
    detail: "SFO · SJC · OAK",
  },
  {
    number: "02",
    title: "Corporate Transportation",
    description:
      "Refined executive car service for business meetings, conferences, corporate events, and professional travel throughout Silicon Valley.",
    icon: BriefcaseBusiness,
    detail: "BUSINESS & EXECUTIVE TRAVEL",
  },
  {
    number: "03",
    title: "Wedding Transportation",
    description:
      "Elegant chauffeured transportation for your wedding day, helping you and your guests travel comfortably between venues.",
    icon: Heart,
    detail: "WEDDINGS & CELEBRATIONS",
  },
  {
    number: "04",
    title: "Special Occasions",
    description:
      "Luxury transportation for anniversaries, graduations, celebrations, and other memorable occasions throughout the Bay Area.",
    icon: CalendarDays,
    detail: "PRIVATE EVENTS",
  },
  {
    number: "05",
    title: "Private City Tours",
    description:
      "Discover San Francisco, Napa Valley, and Sonoma Wine Country with personalized itineraries and comfortable private transportation.",
    icon: MapPinned,
    detail: "SAN FRANCISCO · NAPA · SONOMA",
  },
  {
    number: "06",
    title: "Hourly Chauffeur Service",
    description:
      "Enjoy flexible, private chauffeur transportation for multiple stops, appointments, dining, shopping, or a full day of travel.",
    icon: Clock3,
    detail: "FLEXIBLE HOURLY SERVICE",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="services-section"
      aria-labelledby="services-heading"
    >
      <div className="services-container">

        {/* SECTION HEADER */}
        <div className="services-header">
          <div className="services-eyebrow">
            <span className="services-gold-line" />
            WHAT WE OFFER
            <span className="services-gold-line" />
          </div>

          <h2 id="services-heading">
            Exceptional Service.
            <span> Every Journey.</span>
          </h2>

          <p>
            From San Francisco airport transfers to
            private chauffeur services across the Bay Area,
            we provide luxury transportation tailored
            to your schedule and occasion.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                className="service-card"
                key={service.number}
              >
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon
                      size={27}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <span className="service-number">
                    {service.number}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                <div className="service-card-bottom">
                  <span className="service-detail">
                    {service.detail}
                  </span>

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="service-arrow"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* SECTION FOOTNOTE */}
        <div className="services-footnote">
          <span className="services-footnote-line" />

          <p>
            Serving San Francisco, the Peninsula,
            Silicon Valley, East Bay, Napa Valley,
            and Sonoma.
          </p>

          <span className="services-footnote-line" />
        </div>

      </div>
    </section>
  );
}
