"use client";

import { useLenis } from "@/components/hooks/useLenis";
import { useGsapReveal } from "@/components/hooks/useGsapReveal";
import { CursorEffects } from "@/components/animations/CursorEffects";
import { IntroSequence } from "@/components/animations/IntroSequence";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ScrollStorySection } from "@/components/sections/ScrollStorySection";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";

export function AppExperience() {
  useLenis();
  useGsapReveal();

  return (
    <div className="noise relative min-h-screen overflow-x-clip bg-transparent">
      <IntroSequence />
      <CursorEffects />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <ScrollStorySection />
        <ProductShowcase />
        <FeaturesSection />
        <StatsSection />
        <TimelineSection />
        <VideoSection />
        <TestimonialsSection />
        <GallerySection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
