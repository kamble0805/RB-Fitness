import { motion } from 'framer-motion';
import { Activity, Dumbbell, Shield, Compass } from 'lucide-react';

export default function BentoShowcase() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="club" className="w-full py-24 bg-dark-bg relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-bronze/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] rounded-full bg-neutral-800/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold mb-3 block">
              Architected for elite standards
            </span>
            <h2 className="font-heading text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
              THE CLUB ENVIRONMENT
            </h2>
          </div>
          <p className="font-serif text-base md:text-lg italic text-neutral-400 max-w-md leading-relaxed">
            Our facilities merge medical-grade diagnostics with ultra-luxury design to build an ecosystem where performance knows no compromise.
          </p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Card 1: Olympic Strength Arena (Large 2-column) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 h-[380px] md:h-[450px] rounded-3xl overflow-hidden relative group glass-card cursor-pointer"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-40 group-hover:opacity-50"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2070')`,
              }}
            />
            {/* Shimmer gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

            <div className="absolute inset-0 z-20 p-8 md:p-10 flex flex-col justify-between">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-bronze">
                <Dumbbell className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-bronze font-semibold block mb-2">
                  STRENGTH LABS
                </span>
                <h3 className="font-heading text-2xl md:text-3xl font-extrabold uppercase text-white mb-3">
                  Olympic Performance Floor
                </h3>
                <p className="font-sans text-xs md:text-sm text-neutral-400 max-w-xl leading-relaxed">
                  Engineered with biomechanically optimized custom Arsenal strength rigs, Eleiko competition plates, and custom-calibrated Keiser pneumatic machines.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Diagnostics Lab (Small 1-column) */}
          <motion.div
            variants={cardVariants}
            className="h-[380px] md:h-[450px] rounded-3xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden glass-card group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-bronze/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex justify-between items-start z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-bronze">
                <Activity className="w-5 h-5" />
              </div>
              <span className="font-heading text-5xl font-black text-white/5 group-hover:text-bronze/10 transition-colors duration-500">
                01
              </span>
            </div>

            <div className="z-10">
              <span className="text-[10px] uppercase tracking-[0.2em] text-bronze font-semibold block mb-2">
                BIOMETRICS
              </span>
              <h3 className="font-heading text-2xl font-extrabold uppercase text-white mb-3">
                Biomedical Profiling
              </h3>
              <p className="font-sans text-xs md:text-sm text-neutral-400 leading-relaxed mb-6">
                Receive complete full-body DXA scans, cellular hydration monitoring, VO2 Max cardio assessments, and professional metabolic screening.
              </p>
              <div className="border-t border-white/5 pt-4 flex gap-6 text-[10px] uppercase tracking-wider text-neutral-500">
                <div>
                  <span className="block text-white font-bold text-lg">99.4%</span>
                  accuracy rating
                </div>
                <div>
                  <span className="block text-white font-bold text-lg">35m</span>
                  scan duration
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Personalized Coaching (Small 1-column) */}
          <motion.div
            variants={cardVariants}
            className="h-[380px] md:h-[450px] rounded-3xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden glass-card group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex justify-between items-start z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-bronze">
                <Shield className="w-5 h-5" />
              </div>
              <span className="font-heading text-5xl font-black text-white/5 group-hover:text-bronze/10 transition-colors duration-500">
                02
              </span>
            </div>

            <div className="z-10">
              <span className="text-[10px] uppercase tracking-[0.2em] text-bronze font-semibold block mb-2">
                EXCLUSIVITY
              </span>
              <h3 className="font-heading text-2xl font-extrabold uppercase text-white mb-3">
                Olympic Coaches
              </h3>
              <p className="font-sans text-xs md:text-sm text-neutral-400 leading-relaxed mb-6">
                Train under elite instructors, former Olympians, and athletic trainers who configure bespoke periodization programs tailored to your biometrics.
              </p>
              <div className="border-t border-white/5 pt-4 flex gap-6 text-[10px] uppercase tracking-wider text-neutral-500">
                <div>
                  <span className="block text-white font-bold text-lg">1:1</span>
                  Coach Ratio
                </div>
                <div>
                  <span className="block text-white font-bold text-lg">24/7</span>
                  app messaging
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Sanctuary Recovery Spa (Large 2-column) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 h-[380px] md:h-[450px] rounded-3xl overflow-hidden relative group glass-card cursor-pointer"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-40 group-hover:opacity-50"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070')`,
              }}
            />
            {/* Shimmer gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

            <div className="absolute inset-0 z-20 p-8 md:p-10 flex flex-col justify-between">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-bronze">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-bronze font-semibold block mb-2">
                  THE SANCTUARY
                </span>
                <h3 className="font-heading text-2xl md:text-3xl font-extrabold uppercase text-white mb-3">
                  Medical Recovery Suite
                </h3>
                <p className="font-sans text-xs md:text-sm text-neutral-400 max-w-xl leading-relaxed">
                  Reset cellular performance in our hyperbaric chambers, whole-body cryotherapy chambers cooling to -110°C, custom thermal pools, and medical-grade infrared light suites.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
