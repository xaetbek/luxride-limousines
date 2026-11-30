
import React, { useState } from "react";
import { Users, ArrowUpRight, CarFront } from "lucide-react";
import "./Fleet.css";

const vehicles = [
  {
    name: "Mercedes S-Class S550",
    category: "LUXURY EXECUTIVE SEDAN",
    capacity: "3 Passengers",
    features: [
      "Executive Interior",
      "Wi-Fi Hotspot",
      "Refreshments",
      "Massage Seats",
    ],
    ideal: "Executive travel · VIP transportation",
    image: "/images/mercedes-s550.png",
  },
  {
    name: "Cadillac Escalade 2025",
    category: "PREMIUM LUXURY SUV",
    capacity: "6 Passengers",
    features: [
      "Spacious Interior",
      "Entertainment System",
      "Luggage Space",
      "Premium Comfort",
    ],
    ideal: "Airport transfers · Family travel",
    image: "/images/cadilac_escalade_2025.png",
  },
  {
    name: "Cadillac Luxury Sedan",
    category: "LUXURY SEDAN",
    capacity: "3 Passengers",
    features: [
      "Leather Seating",
      "Climate Control",
      "Quiet Ride",
      "Luxury Interior",
    ],
    ideal: "Business travel · Airport transfers",
    image: "/images/sedan.png",
  },
  {
    name: "Lincoln Navigator",
    category: "FULL-SIZE LUXURY SUV",
    capacity: "6 Passengers",
    features: [
      "Luxury Interior",
      "Advanced Technology",
      "Premium Audio",
      "Ambient Lighting",
    ],
    ideal: "Executive travel · Special occasions",
    image: "/images/navigator.png",
  },
  {
    name: "Mercedes Sprinter Van",
    category: "EXECUTIVE GROUP TRANSPORTATION",
    capacity: "12–14 Passengers",
    features: [
      "Group Seating",
      "Wi-Fi",
      "USB Charging",
      "Extra Legroom",
    ],
    ideal: "Corporate groups · Group transportation",
    image: "/images/mercedes_sprinter.png",
  },
  {
    name: "Stretch Limousine",
    category: "CLASSIC STRETCH LIMOUSINE",
    capacity: "8 Passengers",
    features: [
      "Leather Seating",
      "Premium Sound",
      "Ambient Lighting",
      "Privacy Partition",
    ],
    ideal: "Weddings · Celebrations · VIP events",
    image: "/images/stretch_limo.png",
  },
];

function FleetCard({ vehicle, index }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="fleet-card">

      {/* VEHICLE IMAGE */}
      <div className="fleet-image-wrapper">
        {!imageError ? (
          <img
            src={vehicle.image}
            alt={`${vehicle.name} luxury chauffeur vehicle`}
            className="fleet-image"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="fleet-fallback">
            <CarFront
              size={52}
              strokeWidth={1.2}
              aria-hidden="true"
            />
            <span>LuxRide Limousines</span>
          </div>
        )}

        <div
          className="fleet-overlay"
          aria-hidden="true"
        />

        <span className="fleet-image-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* VEHICLE INFORMATION */}
      <div className="fleet-card-content">

        <div className="fleet-category">
          {vehicle.category}
        </div>

        <div className="fleet-title-row">
          <h3>{vehicle.name}</h3>

          <ArrowUpRight
            size={20}
            strokeWidth={1.5}
            className="fleet-title-icon"
            aria-hidden="true"
          />
        </div>

        <div className="fleet-capacity">
          <Users
            size={16}
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <span>Up to {vehicle.capacity}</span>
        </div>

        <div className="fleet-features">
          {vehicle.features.map((feature) => (
            <span
              key={feature}
              className="fleet-feature"
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="fleet-card-footer">
          <span className="fleet-ideal-label">
            IDEAL FOR
          </span>

          <p>{vehicle.ideal}</p>
        </div>

      </div>
    </article>
  );
}

export default function Fleet() {
  return (
    <section
      id="fleet"
      className="fleet-section"
      aria-labelledby="fleet-heading"
    >
      <div className="fleet-container">

        {/* SECTION HEADER */}
        <div className="fleet-header">
          <div className="fleet-eyebrow">
            <span className="fleet-gold-line" />
            THE COLLECTION
            <span className="fleet-gold-line" />
          </div>

          <h2 id="fleet-heading">
            Our Luxury <span>Fleet.</span>
          </h2>

          <p>
            Discover our selection of luxury sedans,
            premium SUVs, executive vans, and
            limousines for private transportation
            throughout San Francisco and the Bay Area.
          </p>
        </div>

        {/* VEHICLE GRID */}
        <div className="fleet-grid">
          {vehicles.map((vehicle, index) => (
            <FleetCard
              key={vehicle.name}
              vehicle={vehicle}
              index={index}
            />
          ))}
        </div>

        {/* FOOTNOTE */}
        <p className="fleet-note">
          Vehicle availability and specific amenities
          may vary by reservation.
        </p>

      </div>
    </section>
  );
}
