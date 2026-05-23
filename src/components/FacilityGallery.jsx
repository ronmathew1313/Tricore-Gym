import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import reception1 from '../assets/reception-1.jpg';
import reception2 from '../assets/reception-2.jpg';
import equipmentRed from '../assets/equipment-red.jpg';
import weightPlates from '../assets/weight-plates.jpg';
import airbikes from '../assets/airbikes.jpg';
import benchPress from '../assets/bench-press.jpg';
import gymFloor from '../assets/gym-floor.jpg';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  {
    src: gymFloor,
    alt: 'Full gym floor with premium equipment',
    label: 'The Arena',
    span: 'col-span-2 row-span-2',
  },
  {
    src: reception1,
    alt: 'Tricore Fitness reception desk',
    label: 'Reception',
    span: 'col-span-1 row-span-1',
  },
  {
    src: equipmentRed,
    alt: 'Red accent strength machines',
    label: 'Strength Zone',
    span: 'col-span-1 row-span-1',
  },
  {
    src: weightPlates,
    alt: 'Weight plates and deadlift platform',
    label: 'Iron Paradise',
    span: 'col-span-1 row-span-2',
  },
  {
    src: airbikes,
    alt: 'Air bikes and cardio equipment',
    label: 'Cardio Bay',
    span: 'col-span-1 row-span-1',
  },
  {
    src: benchPress,
    alt: 'Bench press and free weights area',
    label: 'Free Weights',
    span: 'col-span-1 row-span-1',
  },
  {
    src: reception2,
    alt: 'Tricore Fitness lobby and branding wall',
    label: 'The Entrance',
    span: 'col-span-1 row-span-1',
  },
];

const FacilityGallery = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      // Header animation
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.gallery-header',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
      headerTl.fromTo(
        '.gallery-header',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      );

      // Gallery items stagger animation
      const itemsTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
      itemsTl.fromTo(
        '.gallery-item',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
      );
    },
    { scope: container }
  );

  return (
    <section ref={container} id="facility-gallery" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-12 sm:mb-16">
        <div className="gallery-header text-center">
          <p
            className="text-tricore-red text-sm tracking-[0.3em] uppercase mb-3"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Our Space
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold uppercase text-white"
            style={{ fontFamily: 'var(--font-rajdhani)' }}
          >
            The <span className="text-tricore-red">Facility</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-tricore-red to-transparent mx-auto mt-5 shadow-[0_0_20px_rgba(229,0,0,0.5)]" />
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="gallery-grid max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 auto-rows-[180px] sm:auto-rows-[220px] md:auto-rows-[260px] gap-3 sm:gap-4">
        {galleryItems.map((item, index) => (
          <div
            key={index}
            className={`gallery-item group relative overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.05] ${item.span}`}
          >
            {/* Image */}
            <img
              src={item.src}
              alt={item.alt}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              loading="lazy"
            />

            {/* Permanent subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-tricore-red/0 group-hover:bg-tricore-red/10 transition-colors duration-500" />

            {/* Red accent border on hover */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-tricore-red/40 transition-colors duration-500" />

            {/* Label - Glassmorphism */}
            <div
              className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 backdrop-blur-xl border-t border-white/10"
              style={{
                background: 'rgba(10,10,10,0.35)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
              }}
            >
              <p
                className="text-white text-sm sm:text-base font-semibold uppercase tracking-wider opacity-80 group-hover:opacity-100 transition-opacity duration-300 translate-y-1 group-hover:translate-y-0"
                style={{ fontFamily: 'var(--font-rajdhani)' }}
              >
                {item.label}
              </p>
              <div className="w-0 group-hover:w-8 h-0.5 bg-tricore-red transition-all duration-500 mt-1.5" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FacilityGallery;
