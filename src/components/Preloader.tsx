"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
      setTimeout(onComplete, 1500); // Give time for exit animation
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.87, 0, 0.13, 1] }} // smooth, high friction curve
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-bg"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <h1 className="font-[family-name:var(--font-playfair)] text-4xl text-brand-text-primary tracking-widest uppercase">
              Libas
            </h1>
            <p className="font-[family-name:var(--font-roboto-mono)] text-xs text-brand-text-secondary tracking-widest mt-2 uppercase">
              Men&apos;s Wear
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
