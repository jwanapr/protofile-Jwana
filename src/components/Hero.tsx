import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Download, Code2, ShoppingBag, Megaphone, Sparkles } from 'lucide-react';
import photoPath from "@assets/1781711967004_1785084131406.png";

const TITLES = [
  "Front-End Developer",
  "E-Commerce Specialist",
  "Marketing Strategist",
  "Creative Developer"
];

const TITLE_ICONS = [Code2, ShoppingBag, Megaphone, Sparkles];

// Floating badge component
const FloatingBadge = ({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.7, y: 10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 2.2 + delay, type: 'spring', stiffness: 120 }}
    className={`absolute z-20 bg-card/80 backdrop-blur-md border border-white/10 rounded-2xl px-3 py-2 shadow-lg shadow-black/30 ${className}`}
  >
    {children}
  </motion.div>
);

export const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);

  // Mouse tilt for the photo card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const rotateY = useTransform(springX, [-150, 150], [-10, 10]);
  const rotateX = useTransform(springY, [-150, 150], [8, -8]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % TITLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const TitleIcon = TITLE_ICONS[titleIndex];

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16 md:gap-24">

        {/* ── Left: Text ── */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.8 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Available for new opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-[1.05]"
          >
            Jwana<br />
            <span className="text-gradient">Ayyad</span>
          </motion.h1>

          {/* Animated title pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.1 }}
            className="h-12 mb-6 flex items-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={titleIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-2 text-xl md:text-2xl font-medium text-highlight"
              >
                <TitleIcon size={22} className="shrink-0" />
                {TITLES[titleIndex]}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
            className="text-base md:text-lg text-white/55 max-w-lg mb-10 leading-relaxed"
          >
            Computer Science graduate from Gaza, blending technical precision with
            creative instincts to build immersive digital experiences and
            high-performing e-commerce stores.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              data-testid="button-view-work"
              className="group relative px-8 py-3.5 bg-primary text-white rounded-xl font-semibold overflow-hidden w-full sm:w-auto flex items-center justify-center gap-2 text-sm tracking-wide"
            >
              <span className="relative z-10">View My Work</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
              <div className="absolute inset-0 bg-highlight/30 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
            </a>

            <a
              href="#"
              data-testid="button-download-cv"
              className="group px-8 py-3.5 bg-white/5 border border-white/10 hover:border-primary/40 hover:bg-primary/5 text-white rounded-xl font-semibold transition-all w-full sm:w-auto flex items-center justify-center gap-2 text-sm tracking-wide backdrop-blur-sm"
            >
              <Download size={16} />
              <span>Download CV</span>
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.7 }}
            className="flex items-center gap-8 mt-12 pt-8 border-t border-white/8"
          >
            {[
              { value: '88%', label: 'GPA Score' },
              { value: '3+', label: 'Years Exp.' },
              { value: '5+', label: 'Companies' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center md:items-start">
                <span className="text-2xl font-bold text-gradient leading-none">{stat.value}</span>
                <span className="text-xs text-white/40 mt-1 tracking-wide uppercase">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: Photo card with floating badges ── */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.9, type: 'spring', stiffness: 80 }}
          className="flex-1 w-full max-w-sm md:max-w-[380px] relative order-1 md:order-2 shrink-0"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: 900 }}
        >
          {/* Outer glow */}
          <div className="absolute -inset-12 bg-primary/15 blur-[80px] rounded-full pointer-events-none" />
          <div className="absolute -inset-6 bg-highlight/10 blur-[40px] rounded-full pointer-events-none" />

          {/* Orbiting ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
            className="absolute -inset-6 rounded-full border border-dashed border-primary/20 pointer-events-none"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
            className="absolute -inset-3 rounded-full border border-dashed border-highlight/15 pointer-events-none"
          />

          {/* Tilt card */}
          <motion.div
            style={{ rotateY, rotateX, transformStyle: 'preserve-3d' }}
            className="relative"
          >
            {/* Outer decorative frame */}
            <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-primary/60 rounded-tl-2xl pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-highlight/60 rounded-br-2xl pointer-events-none" />

            {/* Main image container */}
            <div className="relative rounded-[2rem] overflow-hidden bg-card/60 border border-white/8 shadow-2xl shadow-black/50 aspect-[3/4]">
              {/* Colour overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60 z-10 pointer-events-none" />
              <img
                src={photoPath}
                alt="Jwana Ayyad"
                className="w-full h-full object-cover object-top"
              />
              {/* Bottom name strip */}
              <div className="absolute bottom-0 left-0 right-0 z-20 px-5 py-4 bg-gradient-to-t from-background/90 to-transparent">
                <p className="font-display font-bold text-lg text-white leading-tight">Jwana Ayyad</p>
                <p className="text-xs text-primary/90 mt-0.5">Gaza · Palestine</p>
              </div>
            </div>
          </motion.div>

          {/* Floating badge — top right */}
          <FloatingBadge className="-top-4 -right-6" delay={0}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-primary/15 flex items-center justify-center">
                <Code2 size={14} className="text-primary" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-white">Frontend Dev</p>
                <p className="text-[10px] text-white/40">HTML · CSS · JS</p>
              </div>
            </div>
          </FloatingBadge>

          {/* Floating badge — left middle */}
          <FloatingBadge className="top-1/3 -left-10" delay={0.15}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-highlight/15 flex items-center justify-center">
                <ShoppingBag size={14} className="text-highlight" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-white">Salla Expert</p>
                <p className="text-[10px] text-white/40">E-Commerce</p>
              </div>
            </div>
          </FloatingBadge>

          {/* Floating badge — bottom left */}
          <FloatingBadge className="-bottom-4 -left-6" delay={0.3}>
            <div className="flex items-center gap-2">
              <span className="text-lg">🎓</span>
              <div>
                <p className="text-[11px] font-semibold text-white">GPA 88.08%</p>
                <p className="text-[10px] text-white/40">Al-Azhar Univ.</p>
              </div>
            </div>
          </FloatingBadge>
        </motion.div>

      </div>
    </section>
  );
};
