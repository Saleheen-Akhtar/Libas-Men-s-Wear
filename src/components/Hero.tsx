import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);

  // Parallax effect for the image to simulate high-end awwwards depth
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={container}
      className="relative h-screen w-full overflow-hidden bg-brand-obsidian flex flex-col items-center justify-center"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y, opacity, scale }}
        className="absolute inset-0 w-full h-full"
      >
        <Image
          src="/hero-model.png"
          alt="Libas Men's Wear Model"
          fill
          priority
          className="object-cover object-center opacity-90"
          sizes="100vw"
        />
        {/* Subtle gradient overlay to ensure text is readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-obsidian/30 via-transparent to-brand-obsidian/80 mix-blend-multiply pointer-events-none" />
      </motion.div>

      {/* Hero Content Replicating Ironhill Structural Hierarchy */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center mt-12 px-4 w-full pointer-events-none">

        <div className="overflow-hidden mb-2">
          <motion.p
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-lg md:text-2xl lg:text-3xl italic tracking-wide text-brand-ivory drop-shadow-md"
          >
            Step Onto The
          </motion.p>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[5rem] sm:text-[7rem] md:text-[10rem] lg:text-[14rem] xl:text-[18rem] leading-[0.85] uppercase tracking-tighter text-brand-ivory w-full flex justify-center"
            style={{
              textShadow: '0 20px 50px rgba(13, 13, 13, 0.7)',
            }}
          >
            Libas
          </motion.h1>
        </div>

        <div className="overflow-hidden mt-6">
          <motion.p
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-lg md:text-2xl lg:text-3xl italic tracking-wide text-brand-ivory drop-shadow-md"
          >
            Known to some, found by few.
          </motion.p>
        </div>
      </div>

      {/* Scroll indicator - Ironhill style */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2.0 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-20 pointer-events-none"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-brand-ivory mb-4 font-mono opacity-80">
          Scroll to explore
        </span>
        <div className="w-[1px] h-16 bg-brand-ivory/20 relative overflow-hidden">
          <motion.div
            animate={{
              y: ["-100%", "100%"]
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "circInOut"
            }}
            className="absolute top-0 left-0 w-full h-full bg-brand-crimson"
          />
        </div>
      </motion.div>
    </section>
  );
}
