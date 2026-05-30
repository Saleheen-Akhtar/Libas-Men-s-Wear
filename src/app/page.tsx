'use client';

import React, { useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';

export default function Home() {
  const container = useRef(null);

  // Lock scroll temporarily on mount if mimicking the locked hero feel
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      document.body.style.overflow = '';
    }, 2500); // Unlock after initial hero animations complete

    return () => {
      document.body.style.overflow = '';
      clearTimeout(timer);
    };
  }, []);

  return (
    <main ref={container} className="min-h-[200vh] bg-brand-ivory text-brand-obsidian selection:bg-brand-crimson selection:text-brand-ivory overflow-hidden">
      <Hero />

      {/* Spacer to allow scrolling and testing parallax, mimicking the post-hero structure */}
      <section className="min-h-screen w-full flex flex-col items-center justify-center bg-brand-ivory relative z-10 px-4 py-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-4xl md:text-6xl lg:text-8xl uppercase tracking-wider text-brand-crimson mb-8">
              Libas produce
            </h2>
            <p className="font-serif text-3xl md:text-5xl lg:text-7xl italic leading-[1.1] text-brand-obsidian">
              Simple wares, <br />
              born from <br />
              honest work.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
