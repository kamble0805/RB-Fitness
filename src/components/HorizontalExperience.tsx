import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalExperience() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const trigger = triggerRef.current;

    if (!scroller || !trigger) return;

    // Calculate how much we need to scroll horizontally
    const getScrollAmount = () => {
      return -(scroller.scrollWidth - window.innerWidth);
    };

    // GSAP Timeline for horizontal pin scroll
    const ctx = gsap.context(() => {
      gsap.to(scroller, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: trigger,
          pin: true,
          scrub: 0.5,
          start: 'top top',
          end: () => `+=${scroller.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  const experiences = [
    {
      num: '01',
      tag: 'THE VESTIBULE',
      title: 'Architectural Sanctum',
      desc: 'Step into a space engineered with acoustics and ambient lighting designed to instantly lower cortical stress, preparing the mind for performance.',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070',
    },
    {
      num: '02',
      tag: 'THE TRAINING',
      title: 'Biomechanical Rigor',
      desc: 'Our high-performance strength floors utilize sports science tracking systems that automatically capture motion metrics, velocity, and power outputs.',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2070',
    },
    {
      num: '03',
      tag: 'THE RECOVERY',
      title: 'Cellular Restoration',
      desc: 'A collection of state-of-the-art thermal facilities, ozone-infused cold plunges, and compression tech designed to expedite muscle and tissue repair.',
      img: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070',
    },
    {
      num: '04',
      tag: 'THE SOCIAL',
      title: 'Elite Club Fellowship',
      desc: 'Exchange ideas in our members-only co-working suites, pre-workout oxygen bars, and custom organic kitchen featuring menus compiled by team dietitians.',
      img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070',
    },
  ];

  return (
    <div id="experience" ref={triggerRef} className="relative bg-black overflow-hidden">
      {/* Scroll Trigger container */}
      <div ref={scrollerRef} className="flex h-screen w-[400vw] items-center relative select-none">
        
        {/* Experience Panels */}
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="w-screen h-screen flex-shrink-0 flex items-center justify-center relative overflow-hidden px-6 md:px-16"
          >
            {/* Split Screen Container */}
            <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center z-10">
              
              {/* Left Column: Typography & Description */}
              <div className="flex flex-col items-start text-left">
                <span className="font-heading text-6xl md:text-8xl font-black text-bronze/10 block mb-4">
                  {exp.num}
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-bronze font-semibold mb-2 block">
                  {exp.tag}
                </span>
                <h3 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white mb-6 leading-none">
                  {exp.title}
                </h3>
                <p className="font-serif text-base md:text-lg italic text-neutral-400 leading-relaxed max-w-md">
                  {exp.desc}
                </p>
              </div>

              {/* Right Column: Parallax Cinematic Image */}
              <div className="relative w-full h-[280px] md:h-[480px] rounded-3xl overflow-hidden glass-card">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:scale-105 transition-transform duration-1000"
                  style={{ backgroundImage: `url('${exp.img}')` }}
                />
                {/* Visual shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
                <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none" />
              </div>
            </div>

            {/* Background floating numbers */}
            <div className="absolute bottom-12 right-12 text-[10vw] font-heading font-black text-white/[0.01] pointer-events-none select-none">
              AURA {exp.num}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
