"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const storyPoints = [
  {
    title: "An engineered monolith",
    description: "Machined from a single block of aerospace-grade titanium, delivering uncompromising strength in a whisper-quiet form.",
    align: "left",
  },
  {
    title: "Intelligence that breathes",
    description: "The neural core learns your habits locally. No cloud latency. No privacy compromises. Just pure spatial awareness.",
    align: "right",
  },
  {
    title: "Invisible complexity",
    description: "Thousands of edge-lit microscopic channels guide light and data across the surface, invisible until you need them.",
    align: "left",
  }
];

export function ScrollStorySection() {
  const containerRef = useRef<HTMLElement>(null);
  const centerProductRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || !centerProductRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      // Pin the entire container while scrolling through the story
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%", // 3 sections of scroll depth
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      });

      // Animate the center product (subtle scale, rotate, and glow)
      gsap.to(centerProductRef.current, {
        scale: 1.15,
        rotateY: 15,
        rotateX: -5,
        boxShadow: "0 0 120px rgba(0,113,227,0.8)",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=300%",
          scrub: 1,
        }
      });

      // Animate each text block in and out
      textRefs.current.forEach((textRef, index) => {
        if (!textRef) return;
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: `top+=${index * 100}% top`,
            end: `top+=${(index + 1) * 100}% top`,
            scrub: 1,
          }
        });

        // Entrance
        tl.fromTo(textRef, 
          { opacity: 0, y: 100, filter: "blur(10px)" }, 
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.4 }
        )
        // Exit
        .to(textRef, 
          { opacity: 0, y: -100, filter: "blur(10px)", duration: 0.4 }, 
          0.6
        );
      });

    }, containerRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-transparent text-white perspective-[1000px]">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,128,0.15),transparent_50rem)]" />
      
      {/* Central Pinned Product */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <div 
          ref={centerProductRef}
          className="relative h-[340px] w-[200px] sm:h-[500px] sm:w-[320px] rounded-[3rem] border border-white/20 bg-gradient-to-br from-fuchsia-500/20 via-cyan-500/10 to-transparent backdrop-blur-xl shadow-[0_0_80px_rgba(255,0,128,0.3)] transition-shadow"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Mock Product Screen */}
          <div className="absolute inset-4 rounded-[2.2rem] bg-[#020005] border border-white/10 overflow-hidden group">
             <img 
               src="/wallpaper.png" 
               alt="Aether X Interface" 
               className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-[#ff007f]/30 via-transparent to-transparent mix-blend-overlay" />
          </div>
        </div>
      </div>

      {/* Story Text Overlays */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {storyPoints.map((point, index) => (
          <div 
            key={index} 
            ref={(el) => { textRefs.current[index] = el; }}
            className={`absolute inset-0 flex items-center p-8 sm:p-24 opacity-0 ${point.align === 'left' ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`max-w-md bg-black/40 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none p-6 sm:p-0 rounded-2xl sm:rounded-none border border-white/10 sm:border-transparent ${point.align === 'left' ? 'text-left' : 'text-right'}`}>
              <h3 className="text-3xl sm:text-5xl font-semibold mb-6 gradient-text leading-tight">{point.title}</h3>
              <p className="text-lg text-white/60 leading-relaxed">{point.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
