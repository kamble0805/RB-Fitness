import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Apple, Scale, Activity, Flame, Shield, Sparkles } from 'lucide-react';

export default function Nutrition() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const guidanceItems = [
    { title: 'Calorie Management', desc: 'Precise energy intake balancing suited to your metabolic rate.', icon: Flame },
    { title: 'Macronutrients', desc: 'Optimized partitioning of proteins, fats, and carbohydrates for recovery.', icon: Scale },
    { title: 'Meal Planning', desc: 'Practical structuring of meals to fit busy lifestyles without sacrificing results.', icon: Apple },
    { title: 'Healthy Eating Habits', desc: 'Developing sustainable routines that prevent cravings and emotional eating.', icon: Shield },
    { title: 'Performance Nutrition', desc: 'Fueling correctly before, during, and after intensive athletic training.', icon: Activity }
  ];

  const weightPlans = [
    { name: 'Weight Loss', desc: 'Calculated calorie deficits coupled with thermogenic foods to optimize fat reduction while conserving skeletal muscle.' },
    { name: 'Muscle Gain', desc: 'Caloric surplus targets matched with progressive protein load schedules to expedite hyper-trophic cellular recovery.' },
    { name: 'Body Recomposition', desc: 'Precision macro cycling to burn adipose tissue and synthesize lean muscle mass simultaneously.' },
    { name: 'General Wellness', desc: 'Micro-nutrient rich diets configured to boost daily energy output, cognitive focus, and immune health.' }
  ];

  const supplements = [
    { title: 'Protein Supplements', desc: 'High-bioavailability isolate whey or plant-based proteins to support muscle fiber repair.' },
    { title: 'Recovery Nutrition', desc: 'Intra-workout BCAAs, Glutamine, and essential electrolytes to minimize post-training inflammation.' },
    { title: 'Daily Nutritional Needs', desc: 'Medical-grade multi-vitamins, Omega-3 fatty acids, and zinc/magnesium formulations for systemic health.' },
    { title: 'Performance Enhancement', desc: 'Safe, research-backed ergogenic aids such as Creatine Monohydrate to increase ATP stores and power output.' }
  ];

  return (
    <div className="w-full bg-dark-bg text-white pt-24">
      {/* Page Hero */}
      <section className="relative py-20 bg-black overflow-hidden text-center select-none">
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-dark-bg pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-bronze/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold">
            Fuel Your Body
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            NUTRITION FOR BETTER RESULTS
          </h1>
          <p className="font-serif text-base sm:text-lg md:text-xl italic text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Training is only half the journey. Proper nutrition helps maximize performance, recovery, and transformation.
          </p>
        </div>
      </section>

      {/* Guidance Cards */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 text-left">
        <div className="mb-16">
          <span className="font-sans text-[10px] uppercase tracking-widest text-bronze font-bold block mb-2">
            Clinical Coaching
          </span>
          <h2 className="font-heading text-3xl font-bold uppercase text-white">
            PERSONALIZED NUTRITION GUIDANCE
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {guidanceItems.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="rounded-3xl p-6 bg-white/[0.01] border border-white/5 hover:border-bronze/20 hover:bg-white/[0.02] transition-all duration-300 relative flex flex-col justify-between group min-h-[220px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-bronze/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-bronze mb-4 group-hover:scale-105 transition-transform duration-300">
                <item.icon className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold uppercase text-white mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Weight Management plans */}
      <section className="py-24 bg-black/45 border-y border-white/5 relative overflow-hidden text-left">
        <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <span className="font-sans text-[10px] uppercase tracking-widest text-bronze font-bold block mb-2">
              Body Composition Cycles
            </span>
            <h2 className="font-heading text-3xl font-bold uppercase text-white">
              WEIGHT MANAGEMENT PLANS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {weightPlans.map((plan, idx) => (
              <div
                key={idx}
                className="rounded-3xl p-8 bg-white/[0.01] border border-white/5 hover:border-bronze/20 transition-all duration-300"
              >
                <span className="font-heading text-5xl font-black text-white/5 block mb-4">
                  0{idx + 1}
                </span>
                <h3 className="font-heading text-xl font-bold uppercase text-white mb-2">
                  {plan.name}
                </h3>
                <p className="font-serif text-xs italic text-neutral-400 leading-relaxed">
                  {plan.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supplement Guidance */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 text-left">
        <div className="mb-16">
          <span className="font-sans text-[10px] uppercase tracking-widest text-bronze font-bold block mb-2">
            Optimal Supplementation
          </span>
          <h2 className="font-heading text-3xl font-bold uppercase text-white">
            SUPPLEMENT GUIDANCE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {supplements.map((supp, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-6 bg-white/[0.01] border border-white/5 rounded-2xl"
            >
              <div className="p-2 rounded-xl bg-bronze/10 border border-bronze/20 text-bronze shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading text-lg font-bold uppercase text-white">
                  {supp.title}
                </h3>
                <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                  {supp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
