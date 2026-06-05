import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    'All',
    'Gym Interior',
    'Equipment',
    'Workout Sessions',
    'Fitness Events',
    'Member Transformations',
    'Community Activities',
  ];

  const galleryItems = [
    {
      category: 'Gym Interior',
      title: 'Strength Deck',
      img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800',
    },
    {
      category: 'Equipment',
      title: 'Olympic Eleiko Barbells',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800',
    },
    {
      category: 'Workout Sessions',
      title: 'Velocity Training Session',
      img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800',
    },
    {
      category: 'Fitness Events',
      title: 'Annual Performance Seminar',
      img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800',
    },
    {
      category: 'Member Transformations',
      title: 'Client Weight Loss Journey',
      img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800',
    },
    {
      category: 'Community Activities',
      title: 'Sunrise Athletics Cohort Run',
      img: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800',
    },
    {
      category: 'Gym Interior',
      title: 'Sanctuary Lounge & Juice Bar',
      img: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=800',
    },
    {
      category: 'Equipment',
      title: 'Keiser Pneumatic Rigging',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800',
    },
    {
      category: 'Workout Sessions',
      title: 'Bespoke 1:1 Periodization',
      img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800',
    },
  ];

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <div className="w-full bg-dark-bg text-white pt-24 min-h-screen">
      {/* Page Hero */}
      <section className="relative py-20 bg-black overflow-hidden text-center select-none">
        <div className="absolute inset-0 grid-overlay opacity-15 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-dark-bg pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-bronze/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold">
            Visual Gallery
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            EXPLORE RB FITNESS GYM
          </h1>
          <p className="font-serif text-base sm:text-lg md:text-xl italic text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Take a closer look at our facility, equipment, community events, and member transformations.
          </p>
        </div>
      </section>

      {/* Interactive Filters */}
      <section className="py-8 border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto flex items-center justify-start md:justify-center gap-3 scrollbar-none whitespace-nowrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`font-sans text-[10px] sm:text-xs uppercase tracking-widest font-bold px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-bronze text-black'
                  : 'bg-white/5 border border-white/5 hover:border-bronze/30 text-neutral-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.title}
                onClick={() => setLightboxIndex(idx)}
                className="group relative h-[280px] rounded-3xl overflow-hidden border border-white/5 cursor-pointer"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${item.img}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />
                
                {/* Hover overlay icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Bottom title info */}
                <div className="absolute bottom-6 left-6 z-10">
                  <span className="font-sans text-[8px] uppercase tracking-widest text-bronze font-bold block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-lg font-bold uppercase text-white leading-none">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 select-none">
            {/* Backdrop Close Click */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setLightboxIndex(null)} />

            {/* Top Close Bar */}
            <div className="absolute top-6 right-6 z-10 flex items-center gap-4">
              <span className="font-sans text-xs uppercase tracking-widest text-neutral-500 font-bold">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white z-10 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-4xl max-h-[80vh] px-4 z-10 flex flex-col items-center"
            >
              <img
                src={filteredItems[lightboxIndex].img}
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-[70vh] rounded-2xl object-contain border border-white/10"
              />
              <div className="text-center mt-6 space-y-1">
                <span className="font-sans text-[9px] uppercase tracking-widest text-bronze font-bold block">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="font-heading text-xl font-bold uppercase text-white">
                  {filteredItems[lightboxIndex].title}
                </h3>
              </div>
            </motion.div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white z-10 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
