"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { MediaFrame } from "./MediaFrame";

const reveal = {
  hidden: { opacity: 0, y: 38, clipPath: "inset(0 0 22% 0)" },
  visible: { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" },
};

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Journey() {
  return (
    <div className="journey" aria-label="The LOST journey">
      <span>Arrive</span><span>Enter</span><span>Discover</span><span>Get lost</span>
    </div>
  );
}

export function Arrival() {
  return (
    <section className="arrival" id="experience" aria-labelledby="arrival-title">
      <MediaFrame asset={siteConfig.media.arrival} className="full-media" />
      <Reveal className="arrival__copy">
        <h2 id="arrival-title" className="display arrival__title">NOT JUST DINNER.<span>A DESTINATION.</span></h2>
      </Reveal>
    </section>
  );
}

export function WorldWithin() {
  return (
    <section className="world" id="experience" aria-labelledby="world-title">
      <MediaFrame asset={siteConfig.media.glasshouse} className="full-media" sizes="100vw" />
      <div className="world__veil" />
      <Reveal className="world__copy">
        <span className="section-label">Inside LOST</span>
        <h2 id="world-title" className="display world__title"><span>A WORLD</span><span>WITHIN.</span></h2>
        <p className="body-copy">Behind the glass, architecture, light and atmosphere come together.</p>
      </Reveal>
    </section>
  );
}

export function NightExperience() {
  return (
    <section className="bar-night" id="night" aria-labelledby="bar-title">
      <MediaFrame asset={siteConfig.media.bar} className="full-media" />
      <Reveal className="bar-night__copy">
        <h2 id="bar-title" className="display bar-night__title">
          <span className="bar-night__lead">DINNER</span>
          <em className="bar-night__italic"><span>BECOMES</span>{" "}<span>THE NIGHT.</span></em>
        </h2>
      </Reveal>
    </section>
  );
}

export function DetailInterlude() {
  return (
    <section className="detail-spread" aria-label="Details and atmosphere">
      <span className="section-label detail-spread__label">Material study</span>
      <div className="detail-spread__large"><MediaFrame asset={siteConfig.media.detailOne} sizes="(max-width: 600px) 76vw, 43vw" /></div>
      <div className="detail-spread__small"><MediaFrame asset={siteConfig.media.detailTwo} sizes="(max-width: 600px) 48vw, 25vw" /></div>
      <Reveal className="detail-spread__copy"><span>Between moments</span><p>Stone. Glass. Fire. A room revealed in fragments.</p></Reveal>
    </section>
  );
}

export function PrivateDining() {
  return (
    <section className="private" id="private-dining" aria-labelledby="private-title">
      <MediaFrame asset={siteConfig.media.privateDining} className="full-media" />
      <Reveal className="private__copy">
        <span className="section-label">Private dining</span>
        <h2 id="private-title" className="display private__title">MAKE IT<span>YOUR NIGHT.</span></h2>
        <p className="body-copy">For private dining and special occasions, enquire with our team.</p>
        <a className="outline-link" href="mailto:?subject=Private%20Dining%20at%20LOST">Private dining enquiries</a>
      </Reveal>
    </section>
  );
}

export function Location() {
  return (
    <section className="location" id="location" aria-labelledby="location-title">
      <Reveal>
        <span className="section-label">Find your way</span>
        <h2 id="location-title" className="display location__title">LOST<span>IN<span className="mobile-break" /> EASTCHESTER.</span></h2>
      </Reveal>
      <Reveal className="location__details">
        <div className="location__compass" aria-hidden="true" />
        <p className="location__place">Eastchester,<br />New York</p>
        <p className="location__pending">Full address, directions and hours will be shared here when confirmed.</p>
      </Reveal>
    </section>
  );
}

export function ReservationCTA() {
  return (
    <section className="closing" id="reservations" aria-labelledby="closing-title">
      <MediaFrame asset={siteConfig.media.exteriorNight} className="full-media" />
      <Reveal className="closing__copy">
        <h2 id="closing-title" className="display closing__title">READY TO<span>GET LOST?</span></h2>
        <div className="closing__actions">
          <a className="solid-link" href={siteConfig.reservationUrl}>Reserve your table</a>
          <a className="text-link" id="private-dining" href={siteConfig.privateDiningUrl}>Private dining</a>
        </div>
      </Reveal>
      <div className="closing__practical" id="location">
        <div className="closing__identity"><strong>LOST</strong><span>{siteConfig.brand.descriptor}</span></div>
        <p>{siteConfig.brand.location}</p>
      </div>
    </section>
  );
}
