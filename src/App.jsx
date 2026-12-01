
import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import "./index.css";

// Components
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Fleet from "./components/Fleet";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Pages
import Reservation from "./pages/Reservation";

/* ====================================
   SMOOTH SCROLL NAVIGATION
==================================== */

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      // Scroll to top when navigating to a new page
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
      return;
    }

    const sectionId = decodeURIComponent(hash.slice(1));

    // Wait until the page has rendered
    const frame = requestAnimationFrame(() => {
      const element = document.getElementById(sectionId);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

/* ====================================
   HOMEPAGE
==================================== */

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Fleet />
      <About />
      <Contact />
    </>
  );
}

/* ====================================
   MAIN APPLICATION
==================================== */

export default function App() {
  return (
    <BrowserRouter>
      {/* Handle section navigation */}
      <ScrollToHash />

      <div className="app">

        {/* Navigation */}
        <Nav />

        {/* Page Routes */}
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/reservation"
            element={<Reservation />}
          />
        </Routes>

        {/* Footer */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}
