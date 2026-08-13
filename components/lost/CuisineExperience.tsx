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

const chapterThresholds = {
  steakToSeafood: 0.36,
  seafoodToSteak: 0.32,
  seafoodToSushi: 0.7,
  sushiToSeafood: 0.66,
};

function resolveActiveChapter(progress: number, current: number) {
  if (current === 0) {
    if (progress >= chapterThresholds.seafoodToSushi) return 2;
    if (progress >= chapterThresholds.steakToSeafood) return 1;
    return 0;
  }

  if (current === 1) {
    if (progress <= chapterThresholds.seafoodToSteak) return 0;
    if (progress >= chapterThresholds.seafoodToSushi) return 2;
    return 1;
  }

  if (progress <= chapterThresholds.seafoodToSteak) return 0;
  if (progress <= chapterThresholds.sushiToSeafood) return 1;
  return 2;
}

export function CuisineExperience() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive((current) => resolveActiveChapter(value, current));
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
            <AnimatePresence mode="sync">
              <motion.div
                key={chapters[active].title}
                className="cuisine__word"
                initial={reduceMotion ? false : { opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(3px)" }}
                transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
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
    </div>
  );
}

