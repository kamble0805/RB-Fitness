import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowUpRight, Calendar, User } from 'lucide-react';

export default function Blog() {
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

  const posts = [
    {
      title: '10 Effective Fat Loss Strategies',
      desc: 'Unlock optimal metabolic states and continuous calorie burn cycles using simple, science-backed dietary rules.',
      category: 'Nutrition',
      date: 'May 28, 2026',
      author: 'Ananya Mehta',
      img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=600',
    },
    {
      title: "Beginner's Guide To Strength Training",
      desc: 'Master the core compound motions, progress load variables safely, and lay down solid muscular foundations.',
      category: 'Training',
      date: 'May 15, 2026',
      author: 'Vikram Rathore',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600',
    },
    {
      title: 'Muscle Building Fundamentals',
      desc: 'Explore hyper-trophic biological mechanisms, load periodizations, and peak protein synthesis scheduling.',
      category: 'Science',
      date: 'May 02, 2026',
      author: 'Vikram Rathore',
      img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600',
    },
    {
      title: 'Nutrition Mistakes To Avoid',
      desc: 'Are you secretly undermining your training results? Discover the major dietary errors holding back transformations.',
      category: 'Nutrition',
      date: 'Apr 24, 2026',
      author: 'Ananya Mehta',
      img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=600',
    },
    {
      title: 'Home Workout Tips',
      desc: 'Maintain peak conditioning and muscular endurance when you are away from facilities using bodyweight resistance techniques.',
      category: 'Athletics',
      date: 'Apr 10, 2026',
      author: 'Rohan Sharma',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600',
    },
    {
      title: 'Importance Of Recovery',
      desc: 'Why rest is the ultimate performance enhancer. How targeted sleep, hydration, and stretching accelerate muscle tissue repair.',
      category: 'Recovery',
      date: 'Mar 28, 2026',
      author: 'Rohan Sharma',
      img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600',
    }
  ];

  return (
    <div className="w-full bg-dark-bg text-white pt-24 min-h-screen">
      {/* Page Hero */}
      <section className="relative py-20 bg-black overflow-hidden text-center select-none">
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-dark-bg pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-bronze/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold">
            Insights & Strategy
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            FITNESS INSIGHTS & EXPERT TIPS
          </h1>
          <p className="font-serif text-base sm:text-lg md:text-xl italic text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Stay informed with the latest fitness strategies, workout advice, nutrition tips, and motivational content.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 text-left">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {posts.map((post, idx) => (
            <motion.article
              key={idx}
              variants={cardVariants}
              className="rounded-3xl bg-white/[0.01] border border-white/5 overflow-hidden hover:border-bronze/20 hover:bg-white/[0.02] transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Visual Header */}
                <div className="relative w-full h-[220px] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-75"
                    style={{ backgroundImage: `url('${post.img}')` }}
                  />
                  <span className="absolute top-4 left-4 font-sans text-[8px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full bg-black/60 border border-white/10 text-bronze z-10">
                    {post.category}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4">
                  {/* Meta details */}
                  <div className="flex items-center gap-4 text-[10px] text-neutral-500 font-sans font-semibold uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {post.author}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold uppercase text-white group-hover:text-bronze transition-colors duration-300 leading-tight">
                    {post.title}
                  </h3>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                    {post.desc}
                  </p>
                </div>
              </div>

              {/* Read Action Footer */}
              <div className="p-6 pt-0 border-t border-white/5 mt-4 flex items-center justify-between text-neutral-500 group-hover:text-bronze transition-colors duration-300">
                <span className="font-sans text-[10px] uppercase tracking-widest font-bold">
                  Read Article
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
