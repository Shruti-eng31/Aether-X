"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const headline = "The Future of Premium Technology";

export function IntroSequence() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1500; // reduced from 4300 to load much faster
    let raf = 0;

    const tick = (now: number) => {
      const next = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(next);
      if (next < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 200); // reduced timeout before hiding
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(24px)", scale: 1.04 }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-black pointer-events-auto"
          aria-label="Opening cinematic"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(0,113,227,0.18),transparent_28rem)]" />
          <div className="absolute inset-x-[-20%] top-1/2 h-24 -translate-y-1/2 rotate-[-8deg] bg-gradient-to-r from-transparent via-white/16 to-transparent blur-xl" />
          <div className="absolute inset-0">
            {Array.from({ length: 42 }).map((_, index) => (
              <motion.span
                key={index}
                className="absolute h-1 w-1 rounded-full bg-white/60"
                style={{
                  left: `${(index * 29) % 100}%`,
                  top: `${(index * 47) % 100}%`,
                }}
                animate={{
                  opacity: [0.08, 0.65, 0.08],
                  scale: [0.65, 1.35, 0.65],
                  y: [0, -18, 0],
                }}
                transition={{
                  duration: 3.8 + (index % 5),
                  repeat: Infinity,
                  delay: index * 0.05,
                }}
              />
            ))}
          </div>

          <div className="relative flex flex-col items-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.72, rotate: -18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.4, ease: [0.2, 1, 0.2, 1] }}
              className="relative mb-9 h-28 w-28"
              aria-hidden
            >
              <div className="absolute inset-0 rounded-[2rem] border border-white/18 bg-white/[0.03] shadow-[0_0_90px_rgba(0,113,227,0.5)] backdrop-blur-xl" />
              <motion.div
                className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-[1.6rem] border border-signal/70"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-gradient-to-br from-white/35 to-white/5"
                animate={{ boxShadow: ["0 0 22px rgba(255,255,255,0.25)", "0 0 58px rgba(0,113,227,0.75)", "0 0 22px rgba(255,255,255,0.25)"] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
              <div className="absolute right-2 top-1 h-9 w-5 rotate-45 rounded-full bg-gradient-to-br from-white/70 to-white/5 blur-[0.2px]" />
            </motion.div>

            <h1 className="masked-heading max-w-4xl text-4xl font-semibold leading-none tracking-normal text-frost sm:text-6xl">
              {headline.split("").map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ opacity: 0, y: 18, filter: "blur(12px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.62, delay: 0.8 + index * 0.035, ease: "easeOut" }}
                  className="inline-block"
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </h1>

            <div className="mt-10 h-[2px] w-64 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-white via-signal to-white"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-4 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.32em] text-white/45">
              <span>{progress}%</span>
              <span className="flex items-end gap-1" aria-hidden>
                <span className="h-2 w-[2px] rounded-full bg-white/35" />
                <span className="h-4 w-[2px] rounded-full bg-white/55" />
                <span className="h-3 w-[2px] rounded-full bg-white/40" />
                <span className="h-5 w-[2px] rounded-full bg-signal/80" />
              </span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
