import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onJoinClick: () => void;
}

export default function Hero({ onJoinClick }: HeroProps) {
  // Stagger configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const textVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const descVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' as const, delay: 0.8 },
    },
  };

  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black select-none">
      {/* Background Cinematic Image with Ken Burns Zoom Effect */}
      <motion.div 
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.45 }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] as const }}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069')`,
          backgroundPosition: 'center 30%',
          backgroundSize: 'cover',
        }}
      />

      {/* Grid overlay & Gradient overlays */}
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-dark-bg pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />

      {/* Subtle Glow Overlay for high-end feel */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-bronze/5 blur-[120px] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full flex flex-col items-center text-center mt-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Subheading / Tagline */}
          <motion.div 
            variants={descVariants} 
            className="flex items-center gap-2 mb-4 md:mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-bronze animate-pulse" />
            <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.35em] text-bronze font-semibold">
              The Epitome of Human Performance
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-bronze animate-pulse" />
          </motion.div>

          {/* Massive Typography Headers */}
          <div className="overflow-hidden mb-1 md:mb-2 py-2">
            <motion.h1 
              variants={textVariants}
              className="font-heading text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tight leading-none text-white"
            >
              REDEFINE
            </motion.h1>
          </div>

          <div className="overflow-hidden mb-4 md:mb-6 py-2">
            <motion.h1 
              variants={textVariants}
              className="font-heading text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tight leading-none text-stroke"
            >
              THE LIMITS
            </motion.h1>
          </div>

          {/* Luxury Editorial description */}
          <motion.p
            variants={descVariants}
            className="font-serif text-lg sm:text-xl md:text-2xl italic font-light text-neutral-300 max-w-3xl leading-relaxed mb-10 px-4"
          >
            A private sanctuary for high-performance training, medical-grade recovery, and bespoke athletic wellness. Designed for those who demand the extraordinary.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div
            variants={descVariants}
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto px-4"
          >
            <button
              onClick={onJoinClick}
              className="w-full sm:w-auto bg-white hover:bg-bronze text-black hover:text-black font-sans text-xs uppercase font-bold tracking-[0.15em] py-4 px-8 rounded-full transition-all duration-300 cursor-pointer shadow-lg hover:shadow-bronze/10"
            >
              Secure Membership
            </button>
            <a
              href="#club"
              className="w-full sm:w-auto border border-white/10 hover:border-bronze bg-black/40 hover:bg-black/80 backdrop-blur-md text-white font-sans text-xs uppercase font-bold tracking-[0.15em] py-4 px-8 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
            >
              Explore Club
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer pointer-events-auto"
        onClick={() => {
          document.getElementById('club')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="font-sans text-[8px] uppercase tracking-[0.3em] text-neutral-500 hover:text-white transition-colors duration-300">
          Discover Aura
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="p-1 rounded-full border border-neutral-800 text-neutral-500 hover:text-white hover:border-white transition-colors duration-300"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
