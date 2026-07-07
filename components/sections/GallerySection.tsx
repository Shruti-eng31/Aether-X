"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { gallery } from "@/components/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GallerySection() {
  const [active, setActive] = useState<(typeof gallery)[number] | null>(null);

  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Gallery"
          title="Material studies in motion and shadow."
          copy="A visual system of ceramic edges, luminous glass, and spatial work modes gives the page its own product universe."
        />

        <div className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {gallery.map((item, index) => (
            <button
              data-reveal
              type="button"
              key={item.title}
              onClick={() => setActive(item)}
              className={`group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] border border-white/12 bg-black text-left shadow-luxury ${item.height}`}
              aria-label={`Open ${item.title}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-80"
                />
              )}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.1),transparent_12rem),linear-gradient(145deg,transparent,rgba(0,0,0,0.8)_95%)] transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-black via-black/72 to-transparent p-6 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold text-frost">{item.title}</h3>
                  <Maximize2 className="h-5 w-5 text-signal" />
                </div>
              </div>
              <span className="absolute right-5 top-5 rounded-full border border-white/12 bg-black/35 px-3 py-1 text-xs font-semibold text-white/62 backdrop-blur-md">
                0{index + 1}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] grid place-items-center bg-black/82 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.92, filter: "blur(18px)" }}
              animate={{ scale: 1, filter: "blur(0px)" }}
              exit={{ scale: 0.94, filter: "blur(12px)" }}
              className="relative h-[78vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/14 bg-black shadow-luxury"
              onClick={(event) => event.stopPropagation()}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${active.gradient}`} />
              {active.image && (
                <img
                  src={active.image}
                  alt={active.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-80"
                />
              )}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.1),transparent_16rem),linear-gradient(145deg,transparent,rgba(0,0,0,0.9))]" />
              <div className="absolute left-1/2 top-1/2 h-[28rem] w-[17rem] -translate-x-1/2 -translate-y-1/2 rounded-[2.6rem] border border-white/18 bg-white/[0.045] shadow-glow backdrop-blur-md" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/90 to-transparent p-8">
                <p className="text-sm uppercase tracking-[0.3em] text-signal">Study frame</p>
                <h3 className="mt-3 text-4xl font-semibold text-frost">{active.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/14 bg-black/35 text-white transition hover:bg-white/16 backdrop-blur-md"
                aria-label="Close gallery item"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
