import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Dumbbell, Flame, Users, Activity, Heart, Sparkles } from 'lucide-react';

interface ProgramsProps {
  onJoinClick: () => void;
}

export default function Programs({ onJoinClick }: ProgramsProps) {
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

  const programs = [
    {
      title: 'Weight Loss Program',
      desc: 'Burn fat, improve endurance, and develop healthier habits through structured workouts and nutrition coaching.',
      details: ['Customized workout plans', 'Fat loss tracking', 'Diet guidance', 'Weekly progress reviews'],
      icon: Flame,
      num: '01'
    },
    {
      title: 'Muscle Gain Program',
      desc: 'Build lean muscle mass using progressive strength training techniques and optimized recovery strategies.',
      details: ['Strength training', 'Muscle growth programming', 'Recovery strategies', 'Supplement guidance'],
      icon: Dumbbell,
      num: '02'
    },
    {
      title: 'Personal Training',
      desc: 'One-on-one coaching sessions customized to your goals and fitness level.',
      details: ['One-on-one coaching', 'Tailored specifically to your goals', 'Form & technique focus', 'Continuous accountability'],
      icon: Users,
      num: '03'
    },
    {
      title: 'Functional Fitness',
      desc: 'Improve mobility, flexibility, balance, and overall physical performance.',
      details: ['Balance improvement', 'Mobility & joint health', 'Coordination drills', 'Athletic performance enhancement'],
      icon: Activity,
      num: '04'
    },
    {
      title: 'Senior Fitness Program',
      desc: 'Safe and effective workouts designed for older adults to maintain strength and vitality.',
      details: ['Safe exercises', 'Joint-friendly movements', 'Balance training', 'Strength maintenance'],
      icon: Heart,
      num: '05'
    },
    {
      title: 'HIIT Training',
      desc: 'High-intensity interval training sessions designed to maximize calorie burn and cardiovascular fitness.',
      details: ['Interval workouts', 'Max calorie burn', 'Cardiovascular endurance', 'Fast-paced execution'],
      icon: Sparkles,
      num: '06'
    }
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
            Our Offerings
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            FITNESS PROGRAMS DESIGNED FOR EVERY GOAL
          </h1>
          <p className="font-serif text-base sm:text-lg md:text-xl italic text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Whether you're looking to lose weight, gain muscle, improve strength, or simply stay active, we have a program designed for you.
          </p>
        </div>
      </section>

      {/* Program Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 text-left">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {programs.map((prog, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="rounded-3xl p-8 bg-white/[0.01] border border-white/5 hover:border-bronze/35 hover:bg-white/[0.02] transition-all duration-300 relative flex flex-col justify-between group min-h-[420px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-bronze/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-bronze group-hover:scale-110 transition-transform duration-300">
                    <prog.icon className="w-5 h-5" />
                  </div>
                  <span className="font-heading text-4xl font-black text-white/5 group-hover:text-bronze/10 transition-colors duration-500">
                    {prog.num}
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold uppercase text-white mb-3">
                  {prog.title}
                </h3>
                <p className="font-sans text-xs text-neutral-400 leading-relaxed mb-6">
                  {prog.desc}
                </p>

                {/* Features checklist */}
                <div className="space-y-2 mb-8">
                  {prog.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-bronze shrink-0" />
                      <span className="font-sans text-xs text-neutral-300">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Book Button */}
              <button
                onClick={onJoinClick}
                className="w-full font-sans text-xs uppercase font-bold tracking-widest py-3.5 rounded-full bg-white hover:bg-bronze text-black hover:text-black transition-colors cursor-pointer text-center"
              >
                Inquire & Book
              </button>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
