"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/components/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="FAQ"
          title="Designed with intent, built with restraint."
          copy="A few practical notes about originality, performance, scalability, and the details that make the experience feel considered."
        />

        <div data-reveal className="mx-auto mt-14 max-w-4xl divide-y divide-white/10 rounded-[1.5rem] border border-white/12 bg-white/[0.035] backdrop-blur-xl">
          {faqs.map((item, index) => (
            <div key={item.question}>
              <button
                type="button"
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-6 px-5 py-6 text-left sm:px-7"
                aria-expanded={open === index}
              >
                <span className="text-lg font-semibold text-frost">{item.question}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.055]">
                  <Plus className={`h-4 w-4 transition-transform duration-300 ${open === index ? "rotate-45" : ""}`} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === index ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-7 text-sm leading-7 text-white/62 sm:px-7">
                      {item.answer}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
