"use client";

import { ArrowRight } from "lucide-react";
import { footerLinks, socials } from "@/components/lib/data";

export function Footer() {
  return (
    <footer id="newsletter" className="relative overflow-hidden border-t border-white/10 py-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal to-transparent" />
      <div className="section-shell">
        <div data-reveal className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.36em] text-signal">Reserve the signal</p>
            <h2 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-none text-frost sm:text-6xl">
              Join the private preview for Aether X.
            </h2>
          </div>
          <form className="glass-panel flex flex-col gap-3 rounded-[1.5rem] p-3 sm:flex-row" onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="studio@example.com"
              className="min-h-14 flex-1 rounded-2xl border border-white/10 bg-black/35 px-5 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-signal"
            />
            <button
              type="submit"
              className="shine relative inline-flex min-h-14 items-center justify-center gap-3 overflow-hidden rounded-2xl bg-frost px-6 text-sm font-semibold text-black transition hover:bg-white"
            >
              Request access
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </form>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-8 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <div>
            <a href="#top" className="inline-flex items-center gap-3" aria-label="Aether home">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/8">
                <span className="h-4 w-4 rounded-full bg-frost shadow-[0_0_22px_rgba(255,255,255,0.8)]" />
                <span className="absolute -right-0.5 top-0 h-3 w-2 rotate-45 rounded-full bg-signal" />
              </span>
              <span className="text-sm font-semibold tracking-[0.26em] text-frost">AETHER</span>
            </a>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/48">
              Original luxury technology concept. Built for cinematic scroll, responsive interaction, and calm product storytelling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/[0.045] text-white/70 transition hover:-translate-y-1 hover:border-white/30 hover:text-white"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 text-xs text-white/38 sm:flex-row">
          <p>2026 Aether X. Designed by Shruti Singh.</p>
          <div className="flex flex-wrap gap-5">
            {footerLinks.map((link) => (
              <a key={link} href="#" className="transition hover:text-white">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
