import {
  Aperture,
  Atom,
  BatteryCharging,
  BrainCircuit,
  ChevronRight,
  Cpu,
  Fingerprint,
  Gauge,
  Gem,
  Layers3,
  LockKeyhole,
  Orbit,
  ShieldCheck,
  Sparkles,
  Waves,
  Zap,
} from "lucide-react";
import { IconType } from "react-icons";
import { FiDribbble, FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";

export const navItems = ["Vision", "Design", "Power", "Stories", "FAQ"];

export const productCards = [
  {
    title: "Aether X",
    label: "Ceramic graphite",
    metric: "6.1 mm",
    copy: "A sculpted monolith with edge-lit glass, adaptive surfaces, and a frame tuned for quiet precision.",
    tone: "from-white/18 via-white/8 to-white/0",
    image: "/Aether.png"
  },
  {
    title: "Aether Fold",
    label: "Liquid titanium",
    metric: "360 deg",
    copy: "A compact cinematic canvas that folds into a pocket form without losing structural calm.",
    tone: "from-sky-400/18 via-white/8 to-white/0",
    image: "/Aether Fold.png"
  },
  {
    title: "Aether Band",
    label: "Midnight weave",
    metric: "18 g",
    copy: "A wearable light instrument with biometric privacy, haptic rituals, and all-day intelligence.",
    tone: "from-zinc-200/20 via-blue-500/10 to-white/0",
    image: "/Aether Band.png"
  },
];

export const features = [
  {
    icon: Atom,
    title: "Atomic Light Engine",
    copy: "Micro-layers bend ambient color through the shell, making the product feel alive without visual noise.",
  },
  {
    icon: ShieldCheck,
    title: "Private Intelligence",
    copy: "On-device context, encrypted memory, and granular consent keep the experience personal and contained.",
  },
  {
    icon: Waves,
    title: "Haptic Cinema",
    copy: "A tactile system turns alerts, focus modes, and media cues into precise physical language.",
  },
  {
    icon: Layers3,
    title: "Fluid Continuity",
    copy: "Work moves between surfaces with spatial awareness, persistent state, and invisible handoff.",
  },
  {
    icon: BatteryCharging,
    title: "Quiet Endurance",
    copy: "A stacked cell architecture adapts power draw scene by scene for long, cool performance.",
  },
  {
    icon: Fingerprint,
    title: "Living Materials",
    copy: "Ceramic, vapor metal, and soft glass react to grip, light, and motion with subtle dimensionality.",
  },
];

export const stats = [
  { value: 42, suffix: "%", label: "faster neural response", icon: BrainCircuit },
  { value: 19, suffix: "h", label: "cinematic active use", icon: Gauge },
  { value: 3.8, suffix: "x", label: "brighter spatial glow", icon: Sparkles },
  { value: 0.7, suffix: "ms", label: "haptic latency", icon: Zap },
];

export const timeline = [
  {
    year: "01",
    title: "Signal",
    copy: "The device learns your rhythm locally, then prepares the surface before you touch it.",
    icon: Orbit,
  },
  {
    year: "02",
    title: "Focus",
    copy: "Light, sound, and interface density reduce together so the important task feels inevitable.",
    icon: Aperture,
  },
  {
    year: "03",
    title: "Flow",
    copy: "Apps become scenes, controls become gestures, and the workspace follows context.",
    icon: ChevronRight,
  },
  {
    year: "04",
    title: "Presence",
    copy: "The product disappears into the moment, leaving only speed, calm, and intent.",
    icon: Gem,
  },
];

export const testimonials = [
  {
    quote: "It feels less like hardware and more like a private atmosphere for serious work.",
    name: "Mara Chen",
    role: "Creative Director",
  },
  {
    quote: "The motion language is restrained, but every transition has weight and confidence.",
    name: "Jon Bell",
    role: "Product Lead",
  },
  {
    quote: "Aether X makes performance feel luxurious, which is much harder than making it loud.",
    name: "Priya Nair",
    role: "Studio Founder",
  },
  {
    quote: "The interface has the kind of silence you notice only after using everything else.",
    name: "Elias Stone",
    role: "Design Technologist",
  },
];

export const gallery = [
  { title: "MacBook Pro", height: "h-80", gradient: "from-zinc-100/20 via-sky-300/10 to-transparent", image: "/01.png" },
  { title: "iPhone 16 Pro", height: "h-96", gradient: "from-blue-400/18 via-white/10 to-transparent", image: "/02.png" },
  { title: "iPad Pro", height: "h-72", gradient: "from-white/18 via-zinc-400/8 to-transparent", image: "/03.png" },
  { title: "Apple Watch", height: "h-[30rem]", gradient: "from-cyan-300/16 via-white/12 to-transparent", image: "/04.png" },
  { title: "AirPods Max", height: "h-80", gradient: "from-indigo-300/16 via-white/8 to-transparent", image: "/05.png" },
  { title: "Mac Studio", height: "h-96", gradient: "from-slate-100/18 via-blue-500/10 to-transparent", image: "/06.png" },
];

export const faqs = [
  {
    question: "Is this a direct Apple clone?",
    answer:
      "No. The experience borrows broad principles such as restraint, whitespace, polished motion, and premium product staging while using an original identity, original product story, and custom interaction language.",
  },
  {
    question: "How does the page stay performant with heavy animation?",
    answer:
      "The page favors transform and opacity animation, isolates Three.js to the hero, respects reduced motion, lazy-renders visual detail, and keeps scroll choreography scoped through reusable hooks.",
  },
  {
    question: "Can the product system scale into real ecommerce?",
    answer:
      "Yes. The data-driven sections, reusable cards, accessible controls, and clean App Router structure are ready to connect with CMS content, product variants, checkout, and analytics.",
  },
  {
    question: "What makes the interface feel premium?",
    answer:
      "Premium feeling comes from hierarchy, timing, space, material contrast, subtle response, and restraint. The page uses cinematic reveals without sacrificing clarity or usability.",
  },
];

export const socials: Array<{ icon: IconType; label: string; href: string }> = [
  { icon: FiInstagram, label: "Instagram", href: "#" },
  { icon: FiDribbble, label: "Dribbble", href: "#" },
  { icon: FiLinkedin, label: "LinkedIn", href: "#" },
  { icon: FiGithub, label: "GitHub", href: "#" },
];

export const specPills = [
  { label: "Neural Core", value: "M-Silk 2" },
  { label: "Display", value: "Luma XDR" },
  { label: "Material", value: "Ceramic glass" },
  { label: "Security", value: "Local AI" },
];

export const footerLinks = ["Privacy", "Materials", "Press", "Developers"];

export const systemBadges = [
  { icon: Cpu, label: "3 nm core" },
  { icon: LockKeyhole, label: "sealed memory" },
  { icon: Sparkles, label: "ambient UI" },
];
