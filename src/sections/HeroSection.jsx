import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import heroBikes from '../assets/images/hero-bikes.jpg';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-heading', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: 0.2,
      })
        .from(
          '.hero-tagline',
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
          },
          '-=0.4'
        )
        .from(
          '.hero-cta',
          {
            opacity: 0,
            y: 30,
            duration: 0.6,
          },
          '-=0.3'
        );
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      id="hero"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Background Image */}
      <img
        src={heroBikes}
        alt="Tricore Fitness gym floor with equipment"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Heavy gradient overlay — bottom-up black fade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, #0A0A0A 0%, #0A0A0A 10%, rgba(10,10,10,0.85) 35%, rgba(10,10,10,0.5) 60%, rgba(10,10,10,0.3) 80%, rgba(10,10,10,0.15) 100%)',
        }}
      />

      {/* Subtle red accent glow at the top */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(229,0,0,0.08) 0%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-4xl">
        {/* Main heading */}
        <h1
          className="hero-heading font-heading antialiased text-6xl sm:text-8xl md:text-9xl lg:text-[96px] font-extrabold uppercase leading-[0.92] tracking-tightest"
          style={{ letterSpacing: '-0.015em' }}
        >
          TRICORE <span className="text-tricore-red">FITNESS</span>
        </h1>

        {/* Glowing accent line */}
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-tricore-red to-transparent mt-4 shadow-[0_0_20px_rgba(229,0,0,0.6)]" />

        {/* Tagline */}
        <p
          className="hero-tagline text-metallic-silver text-base sm:text-lg md:text-xl mt-4 sm:mt-6 max-w-xl leading-relaxed uppercase"
          style={{ fontFamily: 'var(--font-rajdhani)', fontWeight: 600 }}
        >
          Where raw determination meets elite equipment.
          Push past your limits. Become unstoppable.
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8 sm:mt-10">
          {/* Solid Red Button */}
          <button
            id="cta-join"
            className="group relative px-8 sm:px-10 py-3.5 sm:py-4 bg-tricore-red text-white font-semibold text-sm sm:text-base uppercase tracking-widest overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(229,0,0,0.4)] cursor-pointer"
            style={{ fontFamily: 'var(--font-rajdhani)' }}
          >
            {/* Hover sweep effect */}
            <span className="absolute inset-0 bg-white/15 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10">Join the Core</span>
          </button>

          {/* Glassmorphism Silver Button */}
          <button
            id="cta-facility"
            className="group relative px-8 sm:px-10 py-3.5 sm:py-4 border border-white/20 text-metallic-silver font-semibold text-sm sm:text-base uppercase tracking-widest overflow-hidden transition-all duration-300 hover:text-white hover:border-white/40 hover:shadow-[0_0_20px_rgba(156,163,175,0.2)] cursor-pointer backdrop-blur-md"
            style={{ fontFamily: 'var(--font-rajdhani)', background: 'rgba(255,255,255,0.08)' }}
          >
            <span className="absolute inset-0 bg-white/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10">View Facility</span>
          </button>
        </div>

        
      </div>
    </section>
  );
};

export default HeroSection;
