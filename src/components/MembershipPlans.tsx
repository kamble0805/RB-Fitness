import { motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';

interface MembershipPlansProps {
  onSelectPlan: (planName: string, price: string) => void;
}

export default function MembershipPlans({ onSelectPlan }: MembershipPlansProps) {
  const plans = [
    {
      name: 'Club',
      price: '220',
      description: 'Essential luxury training for dedicated performance.',
      features: [
        'Full Strength & Athletic Floor access',
        'State-of-the-art cardiovascular suite',
        'Luxury locker suites & organic amenities',
        'Basic biometric body profiling (annual)',
        '3 Guest passes per quarter',
      ],
      recommended: false,
      ctaText: 'Apply For Club Access',
    },
    {
      name: 'Sanctuary',
      price: '380',
      description: 'The complete training, recovery, and wellness integration.',
      features: [
        'Everything in Club membership',
        'Unlimited Recovery Suites access',
        'Cryotherapy, Hyperbaric & Infrared chambers',
        'Quarterly DXA scans & VO2 Max tests',
        'Dedicated Coach & monthly periodization',
        '10% Spa & Organic Kitchen discount',
      ],
      recommended: true,
      ctaText: 'Apply For Sanctuary Access',
    },
    {
      name: 'Aura Elite',
      price: '750',
      description: 'The ultimate bespoke high-performance ecosystem.',
      features: [
        'Everything in Sanctuary membership',
        'Unlimited diagnostics & blood panels',
        'Unlimited priority 1:1 training sessions',
        'Bespoke daily nutritional chef prep',
        'Private locker & biometric lockbox',
        '24/7 Concierge and valet parking',
        'Global club access & guest privileges',
      ],
      recommended: false,
      ctaText: 'Request VIP Invitation',
    },
  ];

  return (
    <section id="membership" className="w-full py-24 bg-dark-bg relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-bronze/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-bronze font-semibold mb-3 block">
            LIMITED MEMBERSHIP NUMBERS
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none mb-6">
            MEMBERSHIP TIERS
          </h2>
          <p className="font-serif text-base md:text-lg italic text-neutral-400">
            Aura enforces strict membership caps to ensure uncompromised access to coaching staff, recovery suites, and facilities.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              key={plan.name}
              className={`flex flex-col justify-between rounded-3xl p-8 md:p-10 relative transition-all duration-300 ${
                plan.recommended
                  ? 'bg-neutral-900/60 border-2 border-bronze glow-gold shadow-2xl scale-100 lg:scale-[1.03] z-10'
                  : 'bg-white/[0.01] border border-white/5 hover:border-white/10 hover:bg-white/[0.02]'
              }`}
            >
              {/* Highlight Tag */}
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-bronze text-black font-sans text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full">
                  Recommended Tier
                </div>
              )}

              <div>
                {/* Header */}
                <div className="mb-8">
                  <h3 className="font-heading text-2xl font-bold uppercase text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-neutral-400 font-sans min-h-[32px]">
                    {plan.description}
                  </p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-xs text-neutral-500 font-sans uppercase tracking-widest">$</span>
                    <span className="text-5xl font-heading font-black text-white">{plan.price}</span>
                    <span className="text-xs text-neutral-500 font-sans">/ month</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-4 mb-8">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-4">
                    PLAN INCLUSIONS
                  </span>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 p-0.5 rounded-full bg-bronze/10 text-bronze border border-bronze/20">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs md:text-sm text-neutral-300 font-sans leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call To Action Button */}
              <button
                onClick={() => onSelectPlan(plan.name, plan.price)}
                className={`w-full font-sans text-xs uppercase font-bold tracking-wider py-4 rounded-full transition-all duration-300 cursor-pointer ${
                  plan.recommended
                    ? 'bg-bronze hover:bg-bronze-light text-black shadow-lg hover:shadow-bronze/20'
                    : 'bg-white hover:bg-bronze text-black hover:text-black shadow-sm'
                }`}
              >
                {plan.ctaText}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Cap notification warning */}
        <div className="mt-16 flex items-center justify-center gap-3 border border-white/5 bg-white/[0.01] rounded-2xl max-w-xl mx-auto py-4 px-6">
          <Info className="w-4 h-4 text-bronze shrink-0" />
          <p className="text-[11px] md:text-xs text-neutral-400 font-sans text-center">
            Currently onboarding for Q3 membership cohort. Caps are enforced at 400 active members to maintain premium facilities and trainer ratios.
          </p>
        </div>
      </div>
    </section>
  );
}
