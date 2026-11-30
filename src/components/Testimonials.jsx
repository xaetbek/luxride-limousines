import React, { useState } from "react";
import "./Testimonials.css"; // Import plain CSS

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Wedding Client",
      text: "LuxRide made our wedding day absolutely perfect! The stretch limo was spotless, the chauffeur was professional and courteous, and they even had champagne chilling for us. Couldn't have asked for better service!",
      rating: 5,
      date: "October 2024"
    },
    {
      name: "James Chen",
      role: "Corporate Executive",
      text: "I use LuxRide exclusively for all my business travel. They're always on time, the vehicles are immaculate, and the drivers are discreet and professional. They've never let me down in 3 years of service.",
      rating: 5,
      date: "September 2024"
    },
    {
      name: "Maria Rodriguez",
      role: "Event Planner",
      text: "As an event planner, I recommend LuxRide to all my clients. They handle everything from airport transfers to wedding parties flawlessly. Their attention to detail and reliability is unmatched.",
      rating: 5,
      date: "August 2024"
    },
    {
      name: "David Thompson",
      role: "Frequent Traveler",
      text: "After a long flight, there's nothing better than seeing my LuxRide chauffeur waiting for me. They track my flights, help with luggage, and get me home safely every time. Worth every penny!",
      rating: 5,
      date: "November 2024"
    },
    {
      name: "Emily Foster",
      role: "Prom Group",
      text: "Our prom group had the best night ever! The party bus was amazing - great sound system, cool lights, and our driver made sure everyone got home safely. All the parents were impressed too!",
      rating: 5,
      date: "June 2024"
    }
  ];

  const nextTestimonial = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2>What Our Clients Say</h2>
          <p>Don't just take our word for it</p>
        </div>

        <div className="testimonial-card-wrapper">
          <div className="testimonial-card">
            <div className="quote-mark">"</div>

            <div className="testimonial-content">
              <div className="testimonial-stars">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>
              <p className="testimonial-text">{testimonials[activeIndex].text}</p>
              <div className="testimonial-footer">
                <div>
                  <p className="testimonial-name">{testimonials[activeIndex].name}</p>
                  <p className="testimonial-role">{testimonials[activeIndex].role}</p>
                </div>
                <p className="testimonial-date">{testimonials[activeIndex].date}</p>
              </div>
            </div>

            <button className="nav-btn prev" onClick={prevTestimonial}>←</button>
            <button className="nav-btn next" onClick={nextTestimonial}>→</button>
          </div>

          <div className="dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`dot ${index === activeIndex ? "active" : ""}`}
              />
            ))}
          </div>
        </div>

        <div className="testimonial-stats">
          <div className="stat">
            <div className="stat-number">4.9/5</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat">
            <div className="stat-number">500+</div>
            <div className="stat-label">5-Star Reviews</div>
          </div>
          <div className="stat">
            <div className="stat-number">98%</div>
            <div className="stat-label">Would Recommend</div>
          </div>
        </div>
      </div>
    </section>
  );
}
