import { motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';

interface MembershipProps {
  onSelectPlan: (planName: string, price: string) => void;
}

export default function Membership({ onSelectPlan }: MembershipProps) {
  const plans = [
    {
      name: 'Basic Membership',
      price: '90',
      description: 'Ideal for beginners seeking premium facility access.',
      features: [
        'Unlimited Gym Access',
        'Full cardio equipment suite',
        'Luxury locker facility access',
        'Initial fitness assessment',
      ],
      recommended: false,
      ctaText: 'Select Basic Access',
    },
    {
      name: 'Premium Membership',
      price: '180',
      description: 'Perfect for structured progress with continuous coaching support.',
      features: [
        'Everything in Basic membership',
        'Personalized Workout Plans',
        'Monthly Progress Reviews',
        'Professional nutrition guidance',
        'Priority digital app support',
      ],
      recommended: true,
      ctaText: 'Select Premium Program',
    },
    {
      name: 'Elite Membership',
      price: '350',
      description: 'Complete transformation package with daily coaching interactions.',
      features: [
        'Everything in Premium membership',
        'Unlimited Personal Training Sessions',
        'Advanced biometrics & cellular testing',
        'Customized Nutrition Plans',
        'Exclusive members-only benefits',
      ],
      recommended: false,
      ctaText: 'Select Elite Invitation',
    },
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
            Tiers & Rates
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
            CHOOSE YOUR FITNESS JOURNEY
          </h1>
          <p className="font-serif text-base sm:text-lg md:text-xl italic text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Flexible membership plans designed to fit every lifestyle and fitness goal.
          </p>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-left">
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
              {/* Recommended Badge */}
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-bronze text-black font-sans text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full">
                  Best Value
                </div>
              )}

              <div>
                {/* Plan Header */}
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

                {/* Plan Inclusions */}
                <div className="space-y-4 mb-8">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-500 font-bold block mb-4">
                    PLAN INCLUSIONS
                  </span>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 p-0.5 rounded-full bg-bronze/10 text-bronze border border-bronze/20">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs md:text-sm text-neutral-300 font-sans leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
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

        {/* Footnote Cap Warning */}
        <div className="mt-16 flex items-center justify-center gap-3 border border-white/5 bg-white/[0.01] rounded-2xl max-w-xl mx-auto py-4 px-6">
          <Info className="w-4 h-4 text-bronze shrink-0" />
          <p className="text-[11px] md:text-xs text-neutral-400 font-sans text-center">
            Cohort numbers are limited to 400 total members in Virar to maintain safety standards, personalized trainer availability, and overall luxury environment space.
          </p>
        </div>
      </section>
    </div>
  );
}
