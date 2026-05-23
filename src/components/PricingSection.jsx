import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Clock, Users, Crown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    duration: '1 Month',
    price: '₹2,000',
    perPerson: '/person',
    groupOffer: null,
    features: ['Full Gym Access', 'All Equipment', 'Locker Facility'],
    highlighted: false,
  },
  {
    duration: '3 Months',
    price: '₹4,000',
    perPerson: '/person',
    groupOffer: { price: '₹3,500', label: '/person for 2+' },
    features: ['Full Gym Access', 'All Equipment', 'Locker Facility', 'Diet Guidance'],
    highlighted: false,
  },
  {
    duration: '6 Months',
    price: '₹7,000',
    perPerson: '/person',
    groupOffer: { price: '₹6,000', label: '/person for 2+' },
    features: [
      'Full Gym Access',
      'All Equipment',
      'Locker Facility',
      'Diet Guidance',
      'Progress Tracking',
    ],
    highlighted: false,
  },
  {
    duration: '12 Months',
    price: '₹12,000',
    perPerson: '/person',
    groupOffer: { price: '₹10,000', label: '/person for 2+' },
    features: [
      'Full Gym Access',
      'All Equipment',
      'Locker Facility',
      'Diet Guidance',
      'Progress Tracking',
      'Priority Support',
    ],
    highlighted: true,
    badge: 'Best Value',
  },
];

const PricingSection = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      // Header animation
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.animate-header',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
      headerTl.fromTo(
        '.animate-header',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      );

      // Timings animation
      const timingsTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.animate-timings',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
      timingsTl.fromTo(
        '.animate-timings',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );

      // Pricing cards stagger animation
      const cardsTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.pricing-grid',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
      cardsTl.fromTo(
        '.pricing-card',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }
      );
    },
    { scope: container }
  );

  return (
    <section ref={container} id="pricing" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      {/* Subtle top divider glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent 10%, rgba(229,0,0,0.4) 50%, transparent 90%)',
          boxShadow: '0 0 15px rgba(229,0,0,0.3)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="animate-header text-center mb-10 sm:mb-14">
          <p
            className="text-tricore-red text-sm tracking-[0.3em] uppercase mb-3"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Invest in Yourself
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold uppercase text-white"
            style={{ fontFamily: 'var(--font-rajdhani)' }}
          >
            Membership <span className="text-tricore-red">Plans</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-tricore-red to-transparent mx-auto mt-5 shadow-[0_0_20px_rgba(229,0,0,0.5)]" />
        </div>

        {/* Gym Timings */}
        <div className="animate-timings flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-14 sm:mb-18">
          <div className="flex items-center gap-6 sm:gap-8 flex-wrap justify-center">
            <div
              className="flex items-center gap-2.5 px-5 py-3 rounded-lg backdrop-blur-xl border border-white/15"
              style={{
                background: 'rgba(255,255,255,0.06)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
              }}
            >
              <Clock size={18} className="text-tricore-red flex-shrink-0" />
              <span
                className="text-metallic-silver text-sm sm:text-base"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                <span className="text-white font-medium">Morning:</span> 5:30 AM –
                12:30 PM
              </span>
            </div>
            <div
              className="flex items-center gap-2.5 px-5 py-3 rounded-lg backdrop-blur-xl border border-white/15"
              style={{
                background: 'rgba(255,255,255,0.06)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
              }}
            >
              <Clock size={18} className="text-tricore-red flex-shrink-0" />
              <span
                className="text-metallic-silver text-sm sm:text-base"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                <span className="text-white font-medium">Evening:</span> 4:00 PM –
                10:30 PM
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="pricing-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card group relative flex flex-col rounded-xl backdrop-blur-2xl overflow-hidden transition-all duration-500 hover:-translate-y-3
                ${
                  plan.highlighted
                    ? 'border border-tricore-red/60'
                    : 'border border-white/10 hover:border-white/25'
                }
              `}
              style={{
                background: plan.highlighted
                  ? 'linear-gradient(135deg, rgba(229,0,0,0.08) 0%, rgba(20,20,20,0.5) 40%, rgba(229,0,0,0.04) 100%)'
                  : 'rgba(255,255,255,0.04)',
                boxShadow: plan.highlighted
                  ? '0 8px 40px rgba(229,0,0,0.2), inset 0 1px 0 rgba(229,0,0,0.15), inset 0 -1px 0 rgba(229,0,0,0.05)'
                  : '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
              }}
            >
              {/* Best Value Badge */}
              {/* Glassmorphism inner highlight */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent rounded-xl pointer-events-none" />

              {plan.badge && (
                <div className="absolute top-0 right-0">
                  <div className="flex items-center gap-1.5 text-white text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-bl-xl rounded-tr-xl backdrop-blur-xl border-b border-l border-tricore-red/30"
                    style={{
                      fontFamily: 'var(--font-rajdhani)',
                      background: 'rgba(229,0,0,0.7)',
                      boxShadow: '0 4px 15px rgba(229,0,0,0.3)',
                    }}
                  >
                    <Crown size={13} />
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Card Content */}
              <div className="flex flex-col flex-1 p-6 sm:p-7">
                {/* Duration */}
                <p
                  className="text-metallic-silver text-sm uppercase tracking-widest mb-4"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {plan.duration}
                </p>

                {/* Price */}
                <div className="mb-1">
                  <span
                    className={`text-4xl sm:text-5xl font-bold ${plan.highlighted ? 'text-tricore-red' : 'text-white'}`}
                    style={{ fontFamily: 'var(--font-rajdhani)' }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="text-metallic-silver text-sm ml-1"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {plan.perPerson}
                  </span>
                </div>

                {/* Group Offer */}
                {plan.groupOffer ? (
                  <div
                    className="flex items-center gap-2 mt-2 mb-6 px-3 py-2 rounded-lg backdrop-blur-xl border border-white/10"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 12px rgba(0,0,0,0.2)',
                    }}
                  >
                    <Users size={14} className="text-tricore-red flex-shrink-0" />
                    <p
                      className="text-xs sm:text-sm text-metallic-silver"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      Group:{' '}
                      <span className="text-white font-medium">
                        {plan.groupOffer.price}
                      </span>{' '}
                      {plan.groupOffer.label}
                    </p>
                  </div>
                ) : (
                  <div className="mt-2 mb-6" />
                )}

                {/* Divider */}
                <div
                  className="w-full h-px mb-5"
                  style={{
                    background:
                      plan.highlighted
                        ? 'linear-gradient(to right, rgba(229,0,0,0.3), transparent)'
                        : 'linear-gradient(to right, rgba(255,255,255,0.08), transparent)',
                  }}
                />

                {/* Features */}
                <ul className="flex flex-col gap-3 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${plan.highlighted ? 'bg-tricore-red' : 'bg-metallic-silver/50'}`}
                      />
                      <span
                        className="text-metallic-silver text-sm"
                        style={{ fontFamily: 'var(--font-inter)' }}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full mt-7 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer backdrop-blur-xl
                    ${
                      plan.highlighted
                        ? 'text-white hover:shadow-[0_0_30px_rgba(229,0,0,0.4)]'
                        : 'border border-white/15 text-metallic-silver hover:border-white/30 hover:text-white'
                    }
                  `}
                  style={{
                    fontFamily: 'var(--font-rajdhani)',
                    background: plan.highlighted
                      ? 'linear-gradient(135deg, rgba(229,0,0,0.9), rgba(200,0,0,0.8))'
                      : 'rgba(255,255,255,0.05)',
                    boxShadow: plan.highlighted
                      ? '0 4px 15px rgba(229,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.1)'
                      : 'inset 0 1px 0 rgba(255,255,255,0.05)',
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
