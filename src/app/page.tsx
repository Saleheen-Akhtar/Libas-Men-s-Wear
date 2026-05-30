"use client";

import { useState, useRef } from "react";
import Preloader from "@/components/Preloader";
import LenisProvider from "@/components/LenisProvider";
import HeroImage from "@/components/HeroImage";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Home() {
  const [preloaderComplete, setPreloaderComplete] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!preloaderComplete) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Start state: letters together, image hidden and scaled down
      gsap.set(leftTextRef.current, { x: 50, xPercent: 50 });
      gsap.set(rightTextRef.current, { x: -50, xPercent: -50 });
      gsap.set(imageContainerRef.current, { scale: 0, opacity: 0, y: 100 });

      // The smooth international split animation
      tl.to([leftTextRef.current, rightTextRef.current], {
        x: 0,
        xPercent: 0,
        duration: 2,
        delay: 0.2, // Small delay after preloader completes
        ease: "power4.inOut" // smoother "international" curve
      }).to(
        imageContainerRef.current,
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.8,
          ease: "expo.out",
        },
        "-=1.4" // Start the image sliding/scaling before text split finishes
      );
    },
    { scope: container, dependencies: [preloaderComplete] }
  );

  return (
    <LenisProvider>
      <Preloader onComplete={() => setPreloaderComplete(true)} />

      <main className="relative min-h-screen bg-brand-bg overflow-hidden flex flex-col">
        {/* Navigation */}
        <nav className="absolute top-0 w-full p-8 flex justify-between items-center z-30 mix-blend-difference">
          <div className="font-[family-name:var(--font-playfair)] text-xl text-brand-surface tracking-wider">
            LIBAS
          </div>
          <div className="font-[family-name:var(--font-roboto-mono)] text-sm text-brand-surface cursor-pointer hover:opacity-70 transition-opacity">
            MENU
          </div>
        </nav>

        {/* Hero Section */}
        <div
          ref={container}
          className="flex-1 relative flex items-center justify-center w-full h-[100vh]"
        >
          {/* Background Arch Motif */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[35vw] h-[80vh] bg-brand-surface rounded-t-full -z-10 opacity-50 border border-brand-accent/10" />

          {/* Core Split Animation Wrapper */}
          <div className="relative w-full max-w-screen-2xl mx-auto flex items-center justify-center pointer-events-none h-full">

            {/* Left Half: CO */}
            <div
              ref={leftTextRef}
              className="flex-1 flex justify-end pr-0 md:pr-4 lg:pr-12 z-20"
            >
              <h1 className="font-[family-name:var(--font-anton)] text-[30vw] md:text-[20vw] leading-[0.8] text-brand-text-primary tracking-tight">
                CO
              </h1>
            </div>

            {/* Center Image Component */}
            <div
              ref={imageContainerRef}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] md:w-[30vw] h-[80vw] md:h-[45vw] max-w-[400px] max-h-[600px] z-10 pointer-events-auto"
            >
              <HeroImage />
            </div>

            {/* Right Half: LD */}
            <div
              ref={rightTextRef}
              className="flex-1 flex justify-start pl-0 md:pl-4 lg:pl-12 z-20"
            >
              <h1 className="font-[family-name:var(--font-anton)] text-[30vw] md:text-[20vw] leading-[0.8] text-brand-text-primary tracking-tight">
                LD
              </h1>
            </div>

          </div>

          {/* Floating Text Design Elements */}
          <div className="absolute bottom-8 left-8 md:bottom-16 md:left-16 font-[family-name:var(--font-playfair)] text-sm md:text-xl text-brand-text-secondary max-w-xs leading-relaxed z-20">
            CRAFTED FOR THE<br/>MODERN MAN
          </div>
          <div className="absolute bottom-16 right-8 md:right-16 font-[family-name:var(--font-roboto-mono)] text-[10px] md:text-xs text-brand-accent tracking-widest rotate-90 origin-bottom-right z-20">
            ELEVATE YOUR STYLE
          </div>
        </div>
      </main>
    </LenisProvider>
  );
}
