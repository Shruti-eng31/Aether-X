import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aether X | The Future of Premium Technology",
  description:
    "A cinematic luxury product landing experience for Aether X, built with Next.js, React, Three.js, GSAP, Lenis, and Framer Motion.",
  keywords: [
    "Aether X",
    "premium landing page",
    "cinematic product design",
    "interactive 3D",
    "luxury technology",
  ],
  openGraph: {
    title: "Aether X | The Future of Premium Technology",
    description:
      "An original premium product story with cinematic scroll, 3D lighting, and polished interactions.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
