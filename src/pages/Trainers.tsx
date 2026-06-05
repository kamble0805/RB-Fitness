import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Trainers() {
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

  const coaches = [
    {
      name: 'Vikram Rathore',
      role: 'Head Strength Coach',
      bio: 'Former competitive weightlifter with 10+ years of coaching. Specializes in progressive overload and peak physical conditioning.',
      specialties: ['Olympic Weightlifting', 'Powerlifting', 'Hypertrophy'],
      img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600',
    },
    {
      name: 'Ananya Mehta',
      role: 'Nutrition & Biometrics Specialist',
      bio: 'Certified clinical nutritionist specializing in metabolic conditioning, body composition changes, and athletic food prep design.',
      specialties: ['Body Recomposition', 'Meal Planning', 'Metabolic Assessments'],
      img: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600',
    },
    {
      name: 'Rohan Sharma',
      role: 'Functional & HIIT Lead',
      bio: 'High-energy instructor focusing on functional mobility, dynamic movement patterns, and intensive metabolic interval training.',
      specialties: ['HIIT conditioning', 'Functional Mobility', 'Athletic Agility'],
      img: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?q=80&w=600',
    }
  ];

  const highlights = [
    'Personalized Attention',
    'Proven Experience',
    'Goal-Focused Coaching',
    'Continuous Accountability',
    'Scientific Training Methods',
    'Motivation & Support'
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
            The Experts
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            MEET OUR FITNESS EXPERTS
          </h1>
          <p className="font-serif text-base sm:text-lg md:text-xl italic text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Our trainers are passionate professionals committed to helping members achieve lasting transformations.
          </p>
        </div>
      </section>

      {/* Trainers Showcase */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 text-left">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {coaches.map((coach, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="rounded-3xl bg-white/[0.01] border border-white/5 overflow-hidden hover:border-bronze/20 hover:bg-white/[0.02] transition-all duration-300 group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative w-full h-[320px] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-80"
                  style={{ backgroundImage: `url('${coach.img}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-6 z-10">
                  <span className="font-heading text-xl font-bold uppercase text-white block">
                    {coach.name}
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-bronze font-bold">
                    {coach.role}
                  </span>
                </div>
              </div>

              {/* Bio Content */}
              <div className="p-6 md:p-8 space-y-6">
                <p className="font-serif text-xs italic text-neutral-400 leading-relaxed">
                  "{coach.bio}"
                </p>

                {/* Specialties */}
                <div className="space-y-2">
                  <span className="font-sans text-[8px] uppercase tracking-widest text-neutral-500 font-bold block">
                    AREAS OF SPECIALIZATION
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {coach.specialties.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="font-sans text-[10px] px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-neutral-300 uppercase tracking-wider font-semibold"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Train With Us */}
      <section className="py-24 bg-black/45 border-t border-white/5 relative overflow-hidden text-left">
        <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold mb-3 block">
                The RB Coaching Standard
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-none mb-6">
                WHY TRAIN WITH US
              </h2>
              <p className="font-serif text-base italic text-neutral-400 leading-relaxed mb-6">
                Our athletic department operates with high clinical accountability. Each trainer configures custom periodization programs aligned precisely with your individual metabolic and physical profiles.
              </p>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((high, index) => (
                <div
                  key={index}
                  className="rounded-2xl p-4 bg-white/[0.01] border border-white/5 flex items-center gap-3"
                >
                  <div className="p-1 rounded-lg bg-bronze/10 border border-bronze/20 text-bronze">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-300">
                    {high}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
