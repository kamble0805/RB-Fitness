import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, Check } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    goal: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Full name is required';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.message) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', phone: '', email: '', goal: '', message: '' });
    setErrors({});
    setSubmitted(false);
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
            Get In Touch
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            CONNECT WITH US
          </h1>
          <p className="font-serif text-base sm:text-lg md:text-xl italic text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Have questions about memberships, training programs, or nutrition services? We're here to help.
          </p>
        </div>
      </section>

      {/* Main Grid Contact */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-2">
                Operations Dept
              </span>
              <h2 className="font-heading text-3xl font-bold uppercase text-white leading-none">
                CONTACT DETAILS
              </h2>
            </div>

            {/* List */}
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex gap-4 items-start p-5 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-bronze/20 transition-all duration-300">
                <div className="p-2.5 rounded-xl bg-bronze/10 border border-bronze/20 text-bronze shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-sans text-[8px] uppercase tracking-widest text-neutral-500 font-bold block mb-1">
                    TELEPHONE
                  </span>
                  <span className="font-sans text-sm sm:text-base font-bold text-white block">
                    +91 99999 99999
                  </span>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start p-5 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-bronze/20 transition-all duration-300">
                <div className="p-2.5 rounded-xl bg-bronze/10 border border-bronze/20 text-bronze shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-sans text-[8px] uppercase tracking-widest text-neutral-500 font-bold block mb-1">
                    EMAIL INQUIRIES
                  </span>
                  <a href="mailto:info@rbfitnessgym.com" className="font-sans text-sm sm:text-base font-bold text-white hover:text-bronze block transition-colors">
                    info@rbfitnessgym.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4 items-start p-5 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-bronze/20 transition-all duration-300">
                <div className="p-2.5 rounded-xl bg-bronze/10 border border-bronze/20 text-bronze shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-sans text-[8px] uppercase tracking-widest text-neutral-500 font-bold block mb-1">
                    ATHLETIC COMPLEX
                  </span>
                  <span className="font-sans text-sm sm:text-base font-bold text-white block">
                    Virar, Maharashtra, India
                  </span>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 items-start p-5 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-bronze/20 transition-all duration-300">
                <div className="p-2.5 rounded-xl bg-bronze/10 border border-bronze/20 text-bronze shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <span className="font-sans text-[8px] uppercase tracking-widest text-neutral-500 font-bold block">
                    WORKING HOURS
                  </span>
                  <div className="font-sans text-xs text-neutral-300 space-y-1">
                    <div>
                      <span className="text-neutral-500 font-bold tracking-widest text-[9px] mr-2">MON – SAT</span>
                      5:00 AM – 11:00 PM
                    </div>
                    <div>
                      <span className="text-neutral-500 font-bold tracking-widest text-[9px] mr-2">SUNDAY</span>
                      Limited Hours (Morning Session Only)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 rounded-3xl p-8 bg-neutral-900 border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 relative z-10"
                >
                  <h3 className="font-heading text-2xl font-bold uppercase text-white mb-2">
                    SEND INQUIRY
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                        FULL NAME
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className={`w-full bg-black/40 border rounded-xl py-3.5 px-4 text-sm text-white placeholder-neutral-700 focus:outline-none focus:border-bronze font-sans transition-all ${
                          errors.name ? 'border-accent-red' : 'border-white/5'
                        }`}
                      />
                      {errors.name && (
                        <span className="text-[10px] text-accent-red font-sans block mt-1">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                        PHONE NUMBER
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 99999 99999"
                        className={`w-full bg-black/40 border rounded-xl py-3.5 px-4 text-sm text-white placeholder-neutral-700 focus:outline-none focus:border-bronze font-sans transition-all ${
                          errors.phone ? 'border-accent-red' : 'border-white/5'
                        }`}
                      />
                      {errors.phone && (
                        <span className="text-[10px] text-accent-red font-sans block mt-1">
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className={`w-full bg-black/40 border rounded-xl py-3.5 px-4 text-sm text-white placeholder-neutral-700 focus:outline-none focus:border-bronze font-sans transition-all ${
                        errors.email ? 'border-accent-red' : 'border-white/5'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[10px] text-accent-red font-sans block mt-1">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Fitness Goal */}
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                      FITNESS GOAL
                    </label>
                    <select
                      name="goal"
                      value={formData.goal}
                      onChange={handleInputChange}
                      className="w-full bg-black/40 border border-white/5 rounded-xl py-3.5 px-4 text-sm text-neutral-400 focus:outline-none focus:border-bronze font-sans transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Select a Goal</option>
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Muscle Building">Muscle Building</option>
                      <option value="Strength & Conditioning">Strength & Conditioning</option>
                      <option value="Personal Training">Personal Training</option>
                      <option value="Functional Fitness">Functional Fitness</option>
                      <option value="Nutrition Coaching">Nutrition Coaching</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                      YOUR MESSAGE
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Tell us about your fitness targets..."
                      className={`w-full bg-black/40 border rounded-xl py-3.5 px-4 text-sm text-white placeholder-neutral-700 focus:outline-none focus:border-bronze font-sans transition-all resize-none ${
                        errors.message ? 'border-accent-red' : 'border-white/5'
                      }`}
                    />
                    {errors.message && (
                      <span className="text-[10px] text-accent-red font-sans block mt-1">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-white hover:bg-bronze text-black hover:text-black font-sans text-xs uppercase font-bold tracking-widest py-4 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                  >
                    Send Inquiry
                    <Send className="w-3.5 h-3.5" />
                  </button>

                </motion.form>
              ) : (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center flex flex-col items-center py-12 relative z-10"
                >
                  <div className="w-16 h-16 rounded-full bg-bronze/10 text-bronze border border-bronze/20 flex items-center justify-center mb-6">
                    <Check className="w-8 h-8" />
                  </div>
                  
                  <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-bronze font-semibold mb-3 block">
                    MESSAGE DELIVERED
                  </span>
                  <h3 className="font-heading text-3xl font-extrabold uppercase text-white mb-4 leading-none">
                    INQUIRY RECEIVED
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-400 font-sans max-w-sm leading-relaxed mb-8">
                    Thank you for reaching out. An RB Fitness coaching advisor has received your details and will call you within 2 hours to confirm your consultation schedule.
                  </p>

                  <button
                    onClick={resetForm}
                    className="border border-white/10 hover:border-bronze bg-transparent text-white font-sans text-xs uppercase font-bold tracking-widest py-3 px-6 rounded-full transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </section>
    </div>
  );
}
