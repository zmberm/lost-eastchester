"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { MediaFrame } from "./MediaFrame";

const chapters = [
  { title: "STEAK", asset: siteConfig.media.steak },
  { title: "SEAFOOD", asset: siteConfig.media.seafood },
  { title: "SUSHI", asset: siteConfig.media.sushi },
];

export function CuisineExperience() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(2, Math.floor(value * 3));
    if (next !== active) setActive(next);
  });

  return (
    <div id="dining">
      <section ref={ref} className="cuisine" aria-label="Dining at LOST">
        <div className="cuisine__sticky">
          {chapters.map((chapter, index) => (
            <motion.div
              key={chapter.title}
              className="cuisine__media-layer"
              animate={{ opacity: active === index ? 1 : 0, scale: active === index ? 1 : 1.025 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden={active !== index}
            >
              <MediaFrame asset={chapter.asset} parallax={false} />
            </motion.div>
          ))}
          <div className="cuisine__shade" />
          <div className="cuisine__header"><span className="section-label">The cuisine</span></div>
          <div className="cuisine__words">
            <AnimatePresence mode="wait">
              <motion.div
                key={chapters[active].title}
                className="cuisine__word"
                initial={reduceMotion ? false : { opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -25 }}
                transition={{ duration: reduceMotion ? 0 : 0.55 }}
              >
                <h2 className="display">{chapters[active].title}</h2>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="cuisine__index" aria-hidden="true">
            {chapters.map((chapter, index) => (
              <span key={chapter.title} className={`cuisine__dot ${active === index ? "cuisine__dot--active" : ""}`} />
            ))}
          </div>
        </div>
      </section>
      <section className="cuisine-mobile" id="dining-mobile" aria-label="Dining at LOST">
        <div className="cuisine-mobile__intro"><span className="section-label">Steak · Seafood · Sushi</span></div>
        {chapters.map((chapter, index) => (
          <article className="cuisine-mobile__chapter" key={chapter.title}>
            <div className="cuisine-mobile__media"><MediaFrame asset={chapter.asset} /></div>
            <div className="cuisine-mobile__copy">
              <h2 className="display">{chapter.title}</h2>
              <span>0{index + 1}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
