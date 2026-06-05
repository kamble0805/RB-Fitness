import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowDown, Dumbbell, Activity, Shield, Award, Users, CheckCircle, Quote, ArrowUpRight } from 'lucide-react';

interface HomeProps {
  onJoinClick: () => void;
  onNavigate: (hash: string) => void;
}

export default function Home({ onJoinClick, onNavigate }: HomeProps) {
  // Framer Motion Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const textVariants: Variants = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const descVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut', delay: 0.8 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const whyChooseUs = [
    {
      title: 'Certified Trainers',
      desc: 'Professional coaches dedicated to helping you achieve measurable results safely and effectively.',
      icon: Award,
      num: '01'
    },
    {
      title: 'Modern Equipment',
      desc: 'Train using premium strength and cardio equipment designed for every fitness level.',
      icon: Dumbbell,
      num: '02'
    },
    {
      title: 'Personalized Programs',
      desc: 'Customized workout plans tailored to your body type, goals, and lifestyle.',
      icon: Activity,
      num: '03'
    },
    {
      title: 'Nutrition Guidance',
      desc: 'Expert advice on diet planning, supplementation, and healthy eating habits.',
      icon: Shield,
      num: '04'
    },
    {
      title: 'Supportive Community',
      desc: 'Train alongside motivated individuals in a positive and energetic environment.',
      icon: Users,
      num: '05'
    },
    {
      title: 'Proven Transformations',
      desc: 'Hundreds of successful fitness journeys achieved through dedication and expert coaching.',
      icon: CheckCircle,
      num: '06'
    }
  ];

  const testimonials = [
    {
      name: 'Rahul S.',
      quote: "RB Fitness Gym completely changed my lifestyle. I've lost over 15 kilograms and gained confidence I never thought possible.",
      role: 'Member'
    },
    {
      name: 'Priya M.',
      quote: "The trainers are incredibly supportive and knowledgeable. Every workout feels purposeful and motivating.",
      role: 'Member'
    },
    {
      name: 'Aman K.',
      quote: "Professional equipment, expert coaching, and an amazing environment. Highly recommended.",
      role: 'Member'
    }
  ];

  return (
    <div className="w-full bg-dark-bg text-white">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black select-none">
        {/* Background Image with Slow Zoom */}
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070')`,
            backgroundPosition: 'center 35%',
            backgroundSize: 'cover',
          }}
        />

        {/* Overlays */}
        <div className="absolute inset-0 grid-overlay opacity-25 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/30 to-dark-bg pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />

        {/* Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-bronze/5 blur-[120px] pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full flex flex-col items-center text-center mt-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center"
          >
            {/* Tagline Badge */}
            <motion.div variants={descVariants} className="flex items-center gap-2 mb-4 md:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-bronze animate-pulse" />
              <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.35em] text-bronze font-semibold">
                Virar's Trusted Fitness Destination
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-bronze animate-pulse" />
            </motion.div>

            {/* Massive Heading */}
            <div className="overflow-hidden mb-1 md:mb-2 py-2">
              <motion.h1
                variants={textVariants}
                className="font-heading text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight leading-none text-white"
              >
                BUILD THE
              </motion.h1>
            </div>

            <div className="overflow-hidden mb-2 md:mb-4 py-2">
              <motion.h1
                variants={textVariants}
                className="font-heading text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight leading-none text-stroke"
              >
                STRONGEST VERSION
              </motion.h1>
            </div>

            <div className="overflow-hidden mb-4 md:mb-6 py-2">
              <motion.h1
                variants={textVariants}
                className="font-heading text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight leading-none text-white"
              >
                OF YOURSELF
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              variants={descVariants}
              className="font-serif text-base sm:text-lg md:text-xl italic font-light text-neutral-300 max-w-3xl leading-relaxed mb-10 px-4"
            >
              At RB Fitness Gym & Nutrition, we believe fitness is more than just lifting weights—it's about building confidence, discipline, and a healthier lifestyle. Whether your goal is weight loss, muscle gain, strength development, or overall wellness, our expert trainers and modern facilities are here to guide you every step of the way.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={descVariants}
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto px-4"
            >
              <button
                onClick={onJoinClick}
                className="w-full sm:w-auto bg-white hover:bg-bronze text-black hover:text-black font-sans text-xs uppercase font-bold tracking-[0.15em] py-4 px-8 rounded-full transition-all duration-300 cursor-pointer shadow-lg hover:shadow-bronze/10"
              >
                Start Your Journey
              </button>
              <button
                onClick={onJoinClick}
                className="w-full sm:w-auto border border-white/10 hover:border-bronze bg-black/40 hover:bg-black/80 backdrop-blur-md text-white font-sans text-xs uppercase font-bold tracking-[0.15em] py-4 px-8 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                Book Free Trial
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => {
            document.getElementById('about-preview')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="font-sans text-[8px] uppercase tracking-[0.3em] text-neutral-500 hover:text-white transition-colors duration-300">
            Discover RB Fitness
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="p-1 rounded-full border border-neutral-800 text-neutral-500 hover:text-white hover:border-white transition-colors duration-300"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT PREVIEW SECTION */}
      <section id="about-preview" className="w-full py-24 bg-dark-bg relative overflow-hidden text-left">
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold mb-3 block">
                More Than a Gym. A Community Built for Results.
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white leading-none">
                OUR MISSION IS YOUR TRANSFORMATION
              </h2>
              <div className="space-y-4 font-serif text-base md:text-lg italic text-neutral-400 leading-relaxed">
                <p>
                  RB Fitness Gym & Nutrition was founded with one mission: helping people transform their lives through fitness.
                </p>
                <p>
                  Our facility combines professional coaching, modern equipment, personalized workout programs, and nutrition guidance to create an environment where beginners and experienced athletes can thrive.
                </p>
                <p>
                  We focus on sustainable results, proper training techniques, and creating a supportive fitness community that motivates every member to become their best version.
                </p>
              </div>
              <div className="pt-4">
                <button
                  onClick={() => onNavigate('#/about')}
                  className="group flex items-center gap-2 text-bronze hover:text-white font-sans text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer"
                >
                  Read Our Full Story
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
            </div>

            {/* Right Media */}
            <div className="relative w-full h-[320px] md:h-[480px] rounded-3xl overflow-hidden glass-card">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-60"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2070')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
              <div className="absolute inset-0 border border-white/5 rounded-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US (Bento Grid) */}
      <section className="w-full py-24 bg-black/40 relative overflow-hidden text-left">
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-bronze/5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold mb-3 block">
              What sets us apart
            </span>
            <h2 className="font-heading text-3xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
              WHY CHOOSE RB FITNESS
            </h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden glass-card group cursor-pointer min-h-[250px]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-bronze/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex justify-between items-start z-10">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-bronze">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-heading text-4xl font-black text-white/5 group-hover:text-bronze/10 transition-colors duration-500">
                    {item.num}
                  </span>
                </div>
                <div className="z-10 mt-8">
                  <h3 className="font-heading text-xl font-bold uppercase text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. TRANSFORMATIONS & TESTIMONIALS */}
      <section className="w-full py-24 bg-dark-bg relative overflow-hidden text-left">
        <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] rounded-full bg-neutral-800/10 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch">
            {/* Left Title block */}
            <div className="lg:col-span-1 flex flex-col justify-center space-y-6">
              <div>
                <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold mb-3 block">
                  Real People. Real Results.
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-none">
                  TRANSFORMING LIVES
                </h2>
              </div>
              <div className="font-serif text-base italic text-neutral-400 leading-relaxed space-y-4">
                <p>
                  Every transformation tells a story of dedication, consistency, and determination.
                </p>
                <p>
                  We are proud to have helped members lose weight, build muscle, improve confidence, and adopt healthier lifestyles.
                </p>
                <p className="text-white font-semibold">
                  Your success story could be next.
                </p>
              </div>
            </div>

            {/* Testimonials cards */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {testimonials.map((test, index) => (
                <div
                  key={index}
                  className="rounded-3xl p-6 md:p-8 bg-white/[0.01] border border-white/5 flex flex-col justify-between hover:border-bronze/20 transition-all duration-300"
                >
                  <div>
                    <Quote className="w-8 h-8 text-bronze/20 mb-6" />
                    <p className="font-serif text-sm italic text-neutral-300 leading-relaxed">
                      "{test.quote}"
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-white/5">
                    <span className="font-heading text-sm font-bold uppercase text-white block">
                      {test.name}
                    </span>
                    <span className="font-sans text-[9px] uppercase tracking-widest text-neutral-500 font-semibold">
                      {test.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION SECTION */}
      <section className="w-full py-24 bg-black border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-bronze/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-8">
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold">
            Ready to Transform Your Life?
          </span>
          <h2 className="font-heading text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            STOP WAITING FOR THE PERFECT TIME
          </h2>
          <p className="font-serif text-base sm:text-lg md:text-xl italic text-neutral-400 max-w-2xl mx-auto">
            Start today and take the first step toward a stronger, healthier, and more confident version of yourself.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-4">
            <button
              onClick={onJoinClick}
              className="w-full sm:w-auto bg-bronze hover:bg-bronze-light text-black font-sans text-xs uppercase font-bold tracking-wider py-4 px-8 rounded-full transition-all duration-300 cursor-pointer shadow-lg"
            >
              Join Now
            </button>
            <button
              onClick={onJoinClick}
              className="w-full sm:w-auto border border-white/10 hover:border-bronze bg-transparent text-white font-sans text-xs uppercase font-bold tracking-wider py-4 px-8 rounded-full transition-colors cursor-pointer"
            >
              Book Free Trial
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
