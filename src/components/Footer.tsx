import React from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, useScroll, useAnimationControls } from 'framer-motion';

export const Footer = () => {
  const { scrollY } = useScroll();
  const controls = useAnimationControls();

  React.useEffect(() => {
    return scrollY.onChange((latest) => {
      if (latest > 500) {
        controls.start({ opacity: 1, y: 0, pointerEvents: "auto" });
      } else {
        controls.start({ opacity: 0, y: 20, pointerEvents: "none" });
      }
    });
  }, [scrollY, controls]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 border-t border-white/5 relative z-10 bg-background">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-white/50 text-sm">
          © {new Date().getFullYear()} Jwana Ayyad. All rights reserved.
        </div>
        
        <div className="flex items-center gap-2 text-sm text-white/50">
          Designed with <span className="text-red-500">♥</span> in Palestine
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 20, pointerEvents: "none" }}
        animate={controls}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-colors z-50 shadow-lg group"
        aria-label="Back to top"
      >
        <ArrowUp className="group-hover:-translate-y-1 transition-transform" />
      </motion.button>
    </footer>
  );
};
