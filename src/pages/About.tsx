import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Target, Compass, Award, Shield, Users, TrendingUp } from 'lucide-react';

export default function About() {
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

  const values = [
    {
      title: 'Excellence',
      desc: 'Delivering high-quality training and support.',
      icon: Award,
    },
    {
      title: 'Integrity',
      desc: 'Providing honest guidance and realistic fitness solutions.',
      icon: Shield,
    },
    {
      title: 'Community',
      desc: 'Creating an environment where everyone feels welcome.',
      icon: Users,
    },
    {
      title: 'Growth',
      desc: 'Encouraging continuous improvement in fitness and life.',
      icon: TrendingUp,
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
            Who We Are
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            ABOUT RB FITNESS GYM
          </h1>
          <p className="font-serif text-base sm:text-lg md:text-xl italic text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Empowering individuals to achieve their fitness goals through expert coaching, modern facilities, and a supportive community.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left Visual representation */}
          <div className="relative w-full h-[300px] md:h-[450px] rounded-3xl overflow-hidden glass-card">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-65"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-black/10" />
            <div className="absolute inset-0 border border-white/5 rounded-3xl" />
          </div>

          {/* Right Text Content */}
          <div className="space-y-6">
            <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold block">
              Established for Excellence
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-none">
              OUR STORY
            </h2>
            <div className="font-serif text-base sm:text-lg italic text-neutral-400 leading-relaxed space-y-4">
              <p>
                RB Fitness Gym & Nutrition was established with a vision to provide a professional fitness environment where people of all fitness levels can grow stronger, healthier, and more confident.
              </p>
              <p>
                Over the years, we have helped hundreds of members transform their bodies and lifestyles through structured training programs, nutritional guidance, and continuous support.
              </p>
              <p>
                Our commitment is simple: provide the tools, knowledge, and motivation needed to help every member succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-black/45 relative overflow-hidden text-left">
        <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Mission Card */}
            <div className="rounded-3xl p-8 md:p-10 bg-white/[0.01] border border-white/5 hover:border-bronze/20 transition-all duration-300 flex flex-col gap-6">
              <div className="w-12 h-12 rounded-2xl bg-bronze/10 border border-bronze/20 flex items-center justify-center text-bronze">
                <Target className="w-6 h-6" />
              </div>
              <div className="space-y-3">
                <h3 className="font-heading text-2xl font-bold uppercase text-white">
                  OUR MISSION
                </h3>
                <p className="font-serif text-base italic text-neutral-300 leading-relaxed">
                  To inspire and empower individuals to adopt healthier lifestyles through expert fitness coaching, personalized programs, and a positive training environment.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div className="rounded-3xl p-8 md:p-10 bg-white/[0.01] border border-white/5 hover:border-bronze/20 transition-all duration-300 flex flex-col gap-6">
              <div className="w-12 h-12 rounded-2xl bg-bronze/10 border border-bronze/20 flex items-center justify-center text-bronze">
                <Compass className="w-6 h-6" />
              </div>
              <div className="space-y-3">
                <h3 className="font-heading text-2xl font-bold uppercase text-white">
                  OUR VISION
                </h3>
                <p className="font-serif text-base italic text-neutral-300 leading-relaxed">
                  To become the most trusted fitness and wellness destination in Virar, helping people unlock their full physical and mental potential.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 text-left">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold mb-3 block">
            What we stand for
          </span>
          <h2 className="font-heading text-3xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            CORE VALUES
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((val, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="rounded-3xl p-8 bg-white/[0.01] border border-white/5 hover:border-bronze/35 hover:bg-white/[0.02] transition-all duration-300 relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-bronze/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-bronze mb-6">
                <val.icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-white mb-2">
                {val.title}
              </h3>
              <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
