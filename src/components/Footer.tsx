import React, { useState } from 'react';
import { Send, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  const quickLinks = [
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
    <footer className="w-full bg-black pt-24 pb-12 border-t border-white/5 relative overflow-hidden select-none text-left">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">
          
          {/* Newsletter / Statement Column */}
          <div className="md:col-span-2 space-y-6">
            <span className="font-heading text-xl font-bold tracking-widest text-white block">
              RB FITNESS GYM
            </span>
            <p className="font-serif text-sm italic text-neutral-400 max-w-sm leading-relaxed">
              Building Strength. Creating Confidence. Transforming Lives. Join a community dedicated to helping you become healthier, stronger, and more confident every day.
            </p>

            {/* Email Subscription Form */}
            <form onSubmit={handleSubmit} className="relative max-w-xs pt-4">
              <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-bold block mb-2">
                RECEIVE BRIEFINGS
              </span>
              <div className="relative flex items-center border-b border-white/10 focus-within:border-bronze transition-colors py-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="bg-transparent text-sm text-white placeholder-neutral-700 w-full focus:outline-none pr-10 font-sans"
                  disabled={submitted}
                />
                <button
                  type="submit"
                  className="absolute right-0 text-neutral-500 hover:text-white transition-colors cursor-pointer"
                  disabled={submitted}
                  aria-label="Subscribe"
                >
                  {submitted ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
              {submitted && (
                <span className="text-[10px] text-green-500 font-sans block mt-1">
                  Access secured. Expect instructions.
                </span>
              )}
            </form>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block">
              QUICK NAVIGATION
            </span>
            <ul className="grid grid-cols-2 gap-2 font-sans text-xs uppercase tracking-wider text-neutral-400">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors flex items-center gap-1">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block">
              OPERATIONS
            </span>
            <ul className="space-y-2 font-sans text-xs text-neutral-400">
              <li>
                <span className="text-neutral-500 uppercase tracking-widest font-semibold block text-[9px] mb-0.5">LOCATION</span>
                Virar, Maharashtra, India
              </li>
              <li>
                <span className="text-neutral-500 uppercase tracking-widest font-semibold block text-[9px] mb-0.5">WORKING HOURS</span>
                Monday – Saturday: 5:00 AM — 11:00 PM
              </li>
              <li>
                <span className="text-neutral-500 uppercase tracking-widest font-semibold block text-[9px] mb-0.5">INQUIRIES</span>
                info@rbfitnessgym.com
              </li>
            </ul>
          </div>

        </div>

        {/* Big Signature Typography Banner */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[11px] uppercase tracking-[0.2em] text-neutral-600 font-sans">
            © 2026 RB FITNESS GYM & NUTRITION. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-8 text-[11px] uppercase tracking-[0.2em] text-neutral-600 font-sans">
            <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS</a>
          </div>
        </div>

        {/* Giant Visual Text Signature */}
        <div className="overflow-hidden mt-16 select-none pointer-events-none">
          <span className="font-heading text-[12vw] font-black text-neutral-900/40 uppercase tracking-tighter leading-none block text-center">
            RB FITNESS GYM
          </span>
        </div>

      </div>
    </footer>
  );
}
