"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArosaCrestSvg } from "./ArosaBrandMark";
import { BASE_PATH } from "@/lib/assetPath";

const CURTAIN_KEY = "arosa_noir_curtain_seen_v1";

export function MotionShell({ children }: { children: React.ReactNode }) {
  const [showCurtain, setShowCurtain] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const cleanPath = window.location.pathname.replace(/\/$/, "");
    const cleanBase = BASE_PATH.replace(/\/$/, "");
    const isHome = cleanPath === cleanBase || cleanPath === "";
    if (!isHome) return;
    try {
      if (window.sessionStorage.getItem(CURTAIN_KEY) === "1") return;
      window.sessionStorage.setItem(CURTAIN_KEY, "1");
    } catch {
      return;
    }

    setShowCurtain(true);
    const t = window.setTimeout(() => setShowCurtain(false), 620);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {showCurtain && (
          <motion.div
            key="arosa-intro-curtain"
            initial={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{
              opacity: 0,
              clipPath: "inset(0% 0% 100% 0%)",
              transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
            }}
            aria-hidden="true"
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#060608] pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0.3, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-4"
            >
              <ArosaCrestSvg className="w-16 h-16" />
              <span className="font-display text-[24px] tracking-[0.34em] text-[#F4EFE6]">
                AROSA
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </MotionConfig>
  );
}
