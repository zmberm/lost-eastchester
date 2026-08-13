"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { MediaFrame } from "./MediaFrame";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 120]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section ref={ref} className="hero" id="top" aria-labelledby="hero-title">
      <MediaFrame asset={siteConfig.media.hero} className="hero__media" priority />
      <div className="hero__shade" />
      <motion.div className="hero__content" style={{ y: titleY, opacity: titleOpacity }}>
        <p className="eyebrow hero__eyebrow">{siteConfig.brand.location}</p>
        <motion.h1
          id="hero-title"
          className="display hero__title"
          initial={reduceMotion ? false : { opacity: 0, y: 45, clipPath: "inset(0 0 45% 0)" }}
          animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: reduceMotion ? 0 : 1.1, delay: reduceMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          GET LOST.
        </motion.h1>
        <div className="hero__bottom">
          <p className="hero__descriptor">Steak · Seafood · Sushi</p>
          <div className="hero__actions">
            <a className="outline-link" href={siteConfig.reservationUrl}>Reservations</a>
            <a className="text-link" href="#experience">Discover</a>
          </div>
        </div>
      </motion.div>
      <span className="hero__scroll" aria-hidden="true">Scroll to enter</span>
    </section>
  );
}
