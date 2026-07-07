"use client";

import { MouseEvent, ReactNode, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  icon?: boolean;
};

export function MagneticButton({
  children,
  href = "#",
  variant = "primary",
  className = "",
  icon = true,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  };

  const onLeave = () => {
    const element = ref.current;
    if (!element) return;
    element.style.transform = "translate(0, 0)";
  };

  const classes =
    variant === "primary"
      ? "bg-frost text-black shadow-glow hover:bg-white"
      : "border border-white/15 bg-white/[0.045] text-frost hover:border-white/35 hover:bg-white/[0.09]";

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.97 }}
      className={`shine relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full px-6 text-sm font-semibold tracking-[0.02em] transition-[background,border,box-shadow,transform] duration-300 ${classes} ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {icon ? <ArrowUpRight className="relative z-10 h-4 w-4" aria-hidden /> : null}
    </motion.a>
  );
}
