import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Check, Sparkles, Trophy, Calendar } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: { name: string; price: string } | null;
}

export default function CheckoutModal({ isOpen, onClose, selectedPlan }: CheckoutModalProps) {
  const [step, setStep] = useState(1);
  const [addons, setAddons] = useState<Array<{ name: string; price: number }>>([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    goals: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [invitationId, setInvitationId] = useState('');

  if (!selectedPlan) return null;

  const basePrice = parseInt(selectedPlan.price);
  const addonsTotal = addons.reduce((acc, curr) => acc + curr.price, 0);
  const totalMonthly = basePrice + addonsTotal;

  const addonOptions = [
    { id: 'diet', name: 'Athletic Nutrition Meal Prep', price: 120, desc: '6 Daily chef-prepared protein meals' },
    { id: 'dna', name: 'DNA & Epigenetics Analysis', price: 60, desc: 'Advanced biomechanical sequencing report' },
    { id: 'priority', name: '24/7 Trainer Priority Support', price: 50, desc: 'Priority session scheduling via app' },
  ];

  const handleToggleAddon = (name: string, price: number) => {
    if (addons.some((a) => a.name === name)) {
      setAddons(addons.filter((a) => a.name !== name));
    } else {
      setAddons([...addons, { name, price }]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone) newErrors.phone = 'Phone number is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      if (validateStep2()) {
        // Generate random invitation ID
        const randomId = 'AURA-' + Math.floor(100000 + Math.random() * 900000) + '-X';
        setInvitationId(randomId);
        setStep(3);
      }
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleReset = () => {
    setStep(1);
    setAddons([]);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      goals: '',
    });
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center select-none px-4">
          
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleReset}
            className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-2xl rounded-3xl bg-neutral-900 border border-white/10 overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row h-[90vh] max-h-[680px] md:h-auto"
          >
            
            {/* Sidebar Summary (Desktop only) */}
            <div className="hidden md:flex flex-col justify-between w-64 bg-black/40 border-r border-white/5 p-8 text-left">
              <div>
                <span className="font-heading text-lg font-black tracking-widest text-white block mb-6">
                  APPLICATION
                </span>
                
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1">
                      SELECTED ACCESS
                    </span>
                    <span className="text-sm font-heading uppercase text-bronze font-bold">
                      {selectedPlan.name}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1">
                      BASE MEMBERSHIP
                    </span>
                    <span className="text-sm text-neutral-300 font-sans font-semibold">
                      ${basePrice} / mo
                    </span>
                  </div>

                  {addons.length > 0 && (
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                        ADD-ON UPGRADES
                      </span>
                      <div className="space-y-1">
                        {addons.map((add) => (
                          <div key={add.name} className="flex justify-between items-center text-xs text-neutral-400 font-sans">
                            <span className="truncate max-w-[130px]">{add.name}</span>
                            <span>+${add.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 mt-6">
                <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1">
                  TOTAL ESTIMATED
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-heading font-black text-white">${totalMonthly}</span>
                  <span className="text-[10px] text-neutral-500">/ mo</span>
                </div>
              </div>
            </div>

            {/* Main Interactive Panel */}
            <div className="flex-1 flex flex-col justify-between p-6 md:p-8 text-left overflow-y-auto max-h-full">
              
              {/* Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <span className="font-sans text-xs uppercase tracking-widest text-neutral-400 font-bold">
                  Step {step} of 3
                </span>
                <button
                  onClick={handleReset}
                  className="p-1.5 rounded-full hover:bg-white/5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Step Content */}
              <div className="flex-1 py-6">
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="font-heading text-xl md:text-2xl font-extrabold uppercase text-white mb-2">
                      Tailor your experience
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-400 font-sans mb-6">
                      Customize your membership program with optional biomedical diagnostics and meal kits.
                    </p>

                    <div className="space-y-4">
                      {addonOptions.map((option) => {
                        const isChecked = addons.some((a) => a.name === option.name);
                        return (
                          <div
                            key={option.id}
                            onClick={() => handleToggleAddon(option.name, option.price)}
                            className={`p-4 rounded-2xl border transition-all duration-300 flex items-start gap-4 cursor-pointer select-none ${
                              isChecked
                                ? 'bg-bronze/5 border-bronze'
                                : 'bg-white/[0.01] border-white/5 hover:border-white/10'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                isChecked
                                  ? 'bg-bronze border-bronze text-black'
                                  : 'border-neutral-700 bg-black/40'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </div>
                            <div>
                              <div className="flex justify-between items-center gap-4">
                                <span className="text-xs md:text-sm text-white font-bold font-sans">
                                  {option.name}
                                </span>
                                <span className="text-xs text-bronze font-bold font-sans shrink-0">
                                  +${option.price}/mo
                                </span>
                              </div>
                              <span className="text-[11px] text-neutral-400 font-sans block mt-1">
                                {option.desc}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="font-heading text-xl md:text-2xl font-extrabold uppercase text-white mb-2">
                      Secure Reservation
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-400 font-sans mb-6">
                      Aura operates a private membership roster. Fill in your details to secure your spot.
                    </p>

                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                            FIRST NAME
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            placeholder="John"
                            className={`w-full bg-black/40 border rounded-xl py-3 px-4 text-sm text-white placeholder-neutral-700 focus:outline-none focus:border-bronze font-sans transition-all ${
                              errors.firstName ? 'border-accent-red' : 'border-white/5'
                            }`}
                          />
                          {errors.firstName && (
                            <span className="text-[10px] text-accent-red font-sans block mt-1">
                              {errors.firstName}
                            </span>
                          )}
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                            LAST NAME
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            placeholder="Doe"
                            className={`w-full bg-black/40 border rounded-xl py-3 px-4 text-sm text-white placeholder-neutral-700 focus:outline-none focus:border-bronze font-sans transition-all ${
                              errors.lastName ? 'border-accent-red' : 'border-white/5'
                            }`}
                          />
                          {errors.lastName && (
                            <span className="text-[10px] text-accent-red font-sans block mt-1">
                              {errors.lastName}
                            </span>
                          )}
                        </div>
                      </div>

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
                          className={`w-full bg-black/40 border rounded-xl py-3 px-4 text-sm text-white placeholder-neutral-700 focus:outline-none focus:border-bronze font-sans transition-all ${
                            errors.email ? 'border-accent-red' : 'border-white/5'
                          }`}
                        />
                        {errors.email && (
                          <span className="text-[10px] text-accent-red font-sans block mt-1">
                            {errors.email}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                          PHONE NUMBER
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+1 (555) 000-0000"
                          className={`w-full bg-black/40 border rounded-xl py-3 px-4 text-sm text-white placeholder-neutral-700 focus:outline-none focus:border-bronze font-sans transition-all ${
                            errors.phone ? 'border-accent-red' : 'border-white/5'
                          }`}
                        />
                        {errors.phone && (
                          <span className="text-[10px] text-accent-red font-sans block mt-1">
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-1.5">
                          ATHLETIC GOALS (OPTIONAL)
                        </label>
                        <textarea
                          name="goals"
                          value={formData.goals}
                          onChange={handleInputChange}
                          rows={2}
                          placeholder="e.g. Olympic weight training periodization, cryo rejuvenation"
                          className="w-full bg-black/40 border border-white/5 rounded-xl py-3 px-4 text-sm text-white placeholder-neutral-700 focus:outline-none focus:border-bronze font-sans transition-all resize-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center flex flex-col items-center py-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-bronze/10 text-bronze border border-bronze/20 flex items-center justify-center mb-6">
                      <Sparkles className="w-8 h-8" />
                    </div>

                    <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-bronze font-semibold mb-3 block">
                      APPLICATION APPROVED
                    </span>
                    <h3 className="font-heading text-3xl font-extrabold uppercase text-white mb-4 leading-none">
                      Welcome to Aura
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-400 font-sans max-w-md leading-relaxed mb-8">
                      Your reservation request has been processed. Our membership concierge will reach out to you within 24 hours to schedule your onboarding DXA scan.
                    </p>

                    {/* Invitation Card */}
                    <div className="w-full max-w-sm rounded-2xl bg-black border border-white/10 overflow-hidden text-left relative glow-gold">
                      <div className="absolute inset-0 grid-overlay opacity-10" />
                      <div className="p-6 relative z-10">
                        <div className="flex justify-between items-start mb-6">
                          <div>
                            <span className="font-heading text-lg font-bold tracking-widest text-white">AURA</span>
                            <span className="text-[9px] uppercase tracking-wider text-neutral-500 block">ATHLETIC CLUB</span>
                          </div>
                          <Trophy className="w-5 h-5 text-bronze" />
                        </div>

                        <div className="space-y-4">
                          <div>
                            <span className="text-[8px] uppercase tracking-widest text-neutral-500 block mb-0.5">MEMBER PASS</span>
                            <span className="text-sm font-sans text-white font-bold">{formData.firstName} {formData.lastName}</span>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <span className="text-[8px] uppercase tracking-widest text-neutral-500 block mb-0.5">COHORT CODES</span>
                              <span className="text-xs font-mono text-bronze font-bold">{invitationId}</span>
                            </div>
                            <div>
                              <span className="text-[8px] uppercase tracking-widest text-neutral-500 block mb-0.5">ONBOARDING STATUS</span>
                              <span className="text-xs font-sans text-green-500 font-bold flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> Scheduled
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Bottom Navigation Buttons */}
              {step < 3 && (
                <div className="flex items-center gap-4 pt-4 border-t border-white/5 mt-4">
                  {step > 1 && (
                    <button
                      onClick={handlePrevStep}
                      className="border border-white/10 hover:border-white/20 text-white font-sans text-xs uppercase font-bold tracking-wider py-3.5 px-6 rounded-full transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                  )}
                  <button
                    onClick={handleNextStep}
                    className="flex-1 bg-white hover:bg-bronze text-black hover:text-black font-sans text-xs uppercase font-bold tracking-wider py-3.5 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 shadow-lg"
                  >
                    {step === 2 ? 'Submit Application' : 'Next Step'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
