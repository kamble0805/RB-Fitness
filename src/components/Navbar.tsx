import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onJoinClick: () => void;
  currentPath: string;
}

export default function Navbar({ onJoinClick, currentPath }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#/' },
    { name: 'About', href: '#/about' },
    { name: 'Programs', href: '#/programs' },
    { name: 'Trainers', href: '#/trainers' },
    { name: 'Membership', href: '#/membership' },
    { name: 'Nutrition', href: '#/nutrition' },
    { name: 'Gallery', href: '#/gallery' },
    { name: 'Blog', href: '#/blog' },
    { name: 'Contact', href: '#/contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        className={`fixed top-4 left-4 right-4 z-50 transition-all duration-300 rounded-full ${
          scrolled 
            ? 'bg-black/80 backdrop-blur-xl border border-white/5 shadow-2xl py-3 px-6' 
            : 'bg-transparent py-5 px-8 border border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#/" className="flex items-center gap-2 group cursor-pointer">
            <span className="font-heading text-xl md:text-2xl font-extrabold tracking-[0.25em] text-white transition-colors duration-300 group-hover:text-bronze">
              RB FITNESS
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-bronze group-hover:scale-150 transition-transform duration-300" />
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navLinks.map((link) => {
              const isActive = currentPath === link.href || (link.href === '#/' && (currentPath === '' || currentPath === '#/'));
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-sans text-[10px] xl:text-xs uppercase tracking-[0.15em] transition-colors duration-300 relative py-1 cursor-pointer ${
                    isActive ? 'text-bronze font-bold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 h-[1.5px] bg-bronze transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 hover:w-full'
                  }`} />
                </a>
              );
            })}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={onJoinClick}
              className="hidden lg:flex items-center gap-1 bg-white hover:bg-bronze hover:text-black text-black font-sans text-xs uppercase font-semibold tracking-wider py-2.5 px-6 rounded-full transition-all duration-300 cursor-pointer shadow-lg hover:shadow-bronze/20"
            >
              Join Gym
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-white hover:text-bronze transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28"
          >
            {/* Navigation links list */}
            <div className="flex flex-col gap-4 mt-4 overflow-y-auto max-h-[60vh] py-2">
              {navLinks.map((link, index) => {
                const isActive = currentPath === link.href || (link.href === '#/' && (currentPath === '' || currentPath === '#/'));
                return (
                  <motion.a
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`font-heading text-2xl font-bold tracking-widest uppercase transition-colors ${
                      isActive ? 'text-bronze' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
            </div>

            {/* CTA inside mobile menu */}
            <div className="flex flex-col gap-6 mb-4">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onJoinClick();
                }}
                className="w-full flex items-center justify-center gap-2 bg-bronze hover:bg-bronze-light text-black font-sans text-sm uppercase font-bold tracking-wider py-4 rounded-full transition-colors cursor-pointer"
              >
                Join Gym
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <div className="text-center text-[10px] uppercase tracking-widest text-neutral-600">
                RB Fitness Gym & Nutrition © 2026. All Rights Reserved.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
