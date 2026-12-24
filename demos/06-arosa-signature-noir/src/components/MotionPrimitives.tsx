"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

export function RevealBlock({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0.92, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.58, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxHeroFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.035]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y, scale }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function ParallaxWatermark({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <div ref={ref} aria-hidden="true" className={`overflow-hidden pointer-events-none select-none ${className}`}>
      <motion.div style={{ x }} className="will-change-transform">
        {text}
      </motion.div>
    </div>
  );
}
