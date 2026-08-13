"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { MediaAsset } from "@/lib/siteConfig";

type MediaFrameProps = {
  asset: MediaAsset;
  className?: string;
  priority?: boolean;
  parallax?: boolean;
  sizes?: string;
};

export function MediaFrame({
  asset,
  className = "",
  priority = false,
  parallax = true,
  sizes = "100vw",
}: MediaFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion || !parallax ? ["0%", "0%"] : ["-2.5%", "2.5%"]);
  const scale = useTransform(scrollYProgress, [0, 0.55, 1], reduceMotion ? [1, 1, 1] : [1.035, 1, 1.02]);
  const imageSrc = asset.available ? asset.src : asset.fallbackSrc;

  useEffect(() => {
    const node = frameRef.current;
    if (!node || !asset.videoAvailable) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setNearViewport(entry.isIntersecting);
        if (!entry.isIntersecting) videoRef.current?.pause();
      },
      { rootMargin: "35% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [asset.videoAvailable]);

  const toneClass = asset.tone ? `media-frame--${asset.tone}` : "";

  return (
    <div ref={frameRef} className={`media-frame ${toneClass} ${className}`}>
      <motion.div className="media-frame__layer" style={{ y, scale }}>
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={asset.alt}
            fill
            priority={priority}
            sizes={sizes}
            style={{ objectFit: "cover", objectPosition: asset.focalPoint ?? "center" }}
          />
        ) : (
          <div className="media-frame__placeholder" role="img" aria-label={asset.alt} />
        )}
        {asset.video && asset.videoAvailable && nearViewport ? (
          <video
            ref={videoRef}
            src={asset.video}
            poster={imageSrc}
            autoPlay={!reduceMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : null}
      </motion.div>
    </div>
  );
}
