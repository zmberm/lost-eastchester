"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { CuisineExperience } from "./CuisineExperience";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { NightExperience, ReservationCTA, WorldWithin } from "./Sections";

function Loader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const hasVisited = window.sessionStorage.getItem("lost-visited");
    if (hasVisited || reduceMotion) {
      const timer = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(timer);
    }
    window.sessionStorage.setItem("lost-visited", "true");
    const timer = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="loader"
          role="status"
          aria-label="Loading LOST"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <motion.div className="loader__inner" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="loader__mark">LOST</span>
            <span className="loader__wave" aria-hidden="true" />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">LOST</div>
        <nav className="footer__nav" aria-label="Footer navigation">
          {siteConfig.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          <a href={siteConfig.reservationUrl}>Reservations</a>
        </nav>
      </div>
      <div className="footer__bottom">
        <span><i className="footer__anchor" aria-hidden="true" />© {new Date().getFullYear()} LOST</span>
        <div className="footer__legal"><span>Instagram — coming soon</span><span>Privacy</span><span>Terms</span><span>Accessibility</span></div>
      </div>
    </footer>
  );
}

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "LOST",
  description: "A destination for steak, seafood and sushi in Eastchester, New York.",
  servesCuisine: ["Steak", "Seafood", "Sushi"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Eastchester",
    addressRegion: "NY",
    addressCountry: "US",
  },
};

export function LostExperience() {
  return (
    <>
      <Loader />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <WorldWithin />
        <CuisineExperience />
        <NightExperience />
        <ReservationCTA />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }} />
    </>
  );
}
