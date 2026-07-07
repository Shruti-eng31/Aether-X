"use client";

import Link from "next/link";
import { ArrowRight, Bell, MessageSquare, Zap } from "lucide-react";

export function WelcomeExperience() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-black text-white selection:bg-fuchsia-500/30">
      
      {/* Background Gradients to match the screenshot */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -left-[20%] -top-[20%] h-[1000px] w-[1000px] rounded-full bg-gradient-to-br from-[#ffd194] via-[#ff7eb3] to-[#8a2be2] opacity-40 blur-[120px]" />
        <div className="absolute right-[10%] top-[10%] h-[800px] w-[800px] rounded-full bg-[#3b0764] opacity-50 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-[600px] w-[600px] rounded-full bg-black blur-[100px]" />
        {/* Core dark background */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#1a0b2e]/80 to-[#02000a] mix-blend-multiply" />
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto grid flex-1 grid-cols-1 items-center gap-10 px-8 pb-10 pt-10 lg:min-h-screen lg:pb-0 lg:pt-0 lg:grid-cols-2 lg:px-20">
        
        {/* Left Side: Typography */}
        <div className="flex flex-col items-start justify-center pt-24 lg:pt-0">
          <div className="mb-10 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white">
              <div className="h-3 w-3 rounded-sm bg-black" />
            </div>
            <span className="text-lg font-bold tracking-tight">Aether X</span>
          </div>

          <h1 className="text-3xl font-medium leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.5rem]">
            Unlock The Future <br />
            Of Premium Tech <br />
            You Thought Was <br />
            Out of Reach – <br />
            <span className="text-white/80 font-normal">Now Just One <br />Click Away!</span>
          </h1>

          <Link
            href="/explore"
            className="group mt-10 relative flex h-12 items-center justify-between gap-6 overflow-hidden rounded-full bg-black px-8 font-medium text-white shadow-[0_0_30px_rgba(255,0,128,0.25)] transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(255,0,128,0.4)] border border-white/10"
          >
            <span>Start Journey</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-fuchsia-600/20 to-cyan-500/20 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        </div>

        {/* Right Side: Orbital Animation */}
        <div className="relative flex h-[400px] w-full items-center justify-center sm:h-[450px] md:h-[650px] mt-10 mb-20 lg:mt-0 lg:mb-0">
          
          {/* Center Text */}
          <div className="absolute z-20 flex flex-col items-center">
            <span className="text-4xl sm:text-5xl font-semibold">20k+</span>
            <span className="text-[10px] sm:text-xs font-medium tracking-wide text-white/60">AETHER CORES</span>
          </div>

          {/* Orbit Rings container */}
          <div className="absolute inset-0 flex items-center justify-center scale-50 sm:scale-75 md:scale-75 lg:scale-90 xl:scale-100">
            
            {/* Ring 1 (Inner) */}
            <div className="absolute h-[260px] w-[260px] rounded-full border border-white/10 animate-[spin_30s_linear_infinite]">
              {/* Nodes on Ring 1 */}
              <div className="absolute -left-5 top-1/2 h-10 w-10 -translate-y-1/2 rounded-2xl bg-black border border-white/15 p-1 shadow-[0_0_30px_rgba(255,0,128,0.5)] animate-[spin_30s_linear_infinite_reverse]">
                <img src="https://i.pravatar.cc/150?u=a" alt="User" className="h-full w-full rounded-[0.6rem] object-cover" />
              </div>
              <div className="absolute left-1/2 -top-5 h-10 w-10 -translate-x-1/2 rounded-2xl bg-black border border-white/15 shadow-[0_0_30px_rgba(0,240,255,0.5)] flex items-center justify-center animate-[spin_30s_linear_infinite_reverse]">
                <Bell className="h-4 w-4 text-cyan-400" />
              </div>
            </div>

            {/* Ring 2 (Middle) */}
            <div className="absolute h-[420px] w-[420px] rounded-full border border-white/10 animate-[spin_45s_linear_infinite]">
              {/* Nodes on Ring 2 */}
              <div className="absolute -right-6 top-1/4 h-12 w-12 rounded-full bg-black border border-white/15 p-1 shadow-[0_0_40px_rgba(255,255,255,0.2)] animate-[spin_45s_linear_infinite_reverse]">
                <img src="https://i.pravatar.cc/150?u=b" alt="User" className="h-full w-full rounded-full object-cover" />
              </div>
              <div className="absolute bottom-1/4 -left-6 h-12 w-12 rounded-full bg-black border border-white/15 p-1 shadow-[0_0_40px_rgba(255,200,100,0.3)] animate-[spin_45s_linear_infinite_reverse]">
                <img src="https://i.pravatar.cc/150?u=c" alt="User" className="h-full w-full rounded-full object-cover" />
              </div>
              <div className="absolute right-1/4 -bottom-4 h-12 w-12 rounded-2xl bg-black border border-white/15 shadow-[0_0_30px_rgba(138,43,226,0.6)] flex items-center justify-center animate-[spin_45s_linear_infinite_reverse]">
                <MessageSquare className="h-5 w-5 text-purple-400" />
              </div>
            </div>

            {/* Ring 3 (Outer) */}
            <div className="absolute h-[580px] w-[580px] rounded-full border border-white/10 animate-[spin_60s_linear_infinite]">
              {/* Nodes on Ring 3 */}
              <div className="absolute left-1/2 -top-6 h-12 w-12 -translate-x-1/2 rounded-full bg-black border border-white/15 p-1 shadow-[0_0_40px_rgba(255,255,255,0.3)] animate-[spin_60s_linear_infinite_reverse]">
                <img src="https://i.pravatar.cc/150?u=d" alt="User" className="h-full w-full rounded-full object-cover" />
              </div>
              <div className="absolute left-1/2 -bottom-6 h-12 w-12 -translate-x-1/2 rounded-full bg-black border border-white/15 p-1 shadow-[0_0_40px_rgba(255,100,100,0.4)] animate-[spin_60s_linear_infinite_reverse]">
                <img src="https://i.pravatar.cc/150?u=e" alt="User" className="h-full w-full rounded-full object-cover" />
              </div>
              <div className="absolute top-1/2 -right-6 h-12 w-12 -translate-y-1/2 rounded-2xl bg-black border border-white/15 shadow-[0_0_40px_rgba(255,0,128,0.5)] flex items-center justify-center animate-[spin_60s_linear_infinite_reverse]">
                <Zap className="h-5 w-5 text-pink-500" />
              </div>
            </div>

          </div>
        </div>
      </div>
      
      {/* Footer Brands */}
      <div className="relative z-20 flex w-full justify-center gap-12 opacity-50 px-8 pb-10 pt-10 flex-wrap mt-auto">
        {['Dreamure', 'SWITCH.WIN', 'Glowsphere', 'PinSpace', 'Visionix'].map((brand, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-5 w-5 bg-white/20 rounded-sm" />
            <span className="font-semibold tracking-wider text-sm">{brand}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
