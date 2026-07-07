"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "@/components/lib/data";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border px-4 transition-all duration-500 sm:px-5 ${
          scrolled
            ? "border-white/14 bg-black/58 shadow-luxury backdrop-blur-2xl"
            : "border-white/8 bg-white/[0.025] backdrop-blur-md"
        }`}
      >
        <a href="#top" className="flex items-center gap-3" aria-label="AURA home">
          <span className="relative grid h-8 w-8 place-items-center rounded-xl border border-white/15 bg-white/8">
            <span className="h-3.5 w-3.5 rounded-full bg-frost shadow-[0_0_22px_rgba(255,255,255,0.8)]" />
            <span className="absolute -right-0.5 top-0 h-3 w-2 rotate-45 rounded-full bg-signal" />
          </span>
          <span className="text-sm font-semibold tracking-[0.26em] text-frost">AURA</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="group relative text-sm font-medium text-white/64 transition-colors hover:text-white"
            >
              {item}
              <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <MagneticButton href="#newsletter" className="min-h-10 px-4" icon={false}>
            Reserve
          </MagneticButton>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/[0.045] text-white md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(12px)" }}
            className="mx-auto mt-3 max-w-7xl rounded-[1.5rem] border border-white/12 bg-black/78 p-4 backdrop-blur-2xl md:hidden"
          >
            <div className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-white/75 hover:bg-white/8 hover:text-white"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
