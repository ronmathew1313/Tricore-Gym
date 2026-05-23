import { motion } from 'framer-motion';
import { useState, useRef, useCallback, useEffect } from 'react';
import transformImg from '../assets/transformation_1.jpeg';

/* ── Before / After Slider ────────────────────────────── */

function BeforeAfterSlider({ image, beforeLabel = 'Before', afterLabel = 'After' }) {
  const containerRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [containerWidth, setContainerWidth] = useState(0);
  const isDragging = useRef(false);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const updatePosition = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = clientX - rect.left;
    const pct = Math.max(2, Math.min(98, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const onPointerDown = useCallback((e) => {
    e.preventDefault();
    isDragging.current = true;
    updatePosition(e.clientX);
  }, [updatePosition]);

  const onPointerMove = useCallback((e) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  }, [updatePosition]);

  const onPointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  useEffect(() => {
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [onPointerMove, onPointerUp]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/5] max-w-lg mx-auto rounded-2xl overflow-hidden select-none touch-none"
      style={{
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 40px rgba(229,0,0,0.06)',
      }}
      onPointerDown={onPointerDown}
    >
      {/* After image (full, right half visible) */}
      <img
        src={image}
        alt="After transformation"
        className="absolute inset-0 w-full h-full object-cover object-right"
        draggable={false}
      />

      {/* Before image (clipped, left half visible) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPos}%` }}
      >
        <img
          src={image}
          alt="Before transformation"
          className="absolute inset-0 h-full object-cover object-left"
          style={{ width: containerWidth > 0 ? `${containerWidth}px` : '100%', maxWidth: 'none' }}
          draggable={false}
        />
      </div>

      {/* Labels */}
      <div
        className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
      >
        {beforeLabel}
      </div>
      <div
        className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
        style={{ background: 'rgba(229,0,0,0.7)', backdropFilter: 'blur(8px)' }}
      >
        {afterLabel}
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-[2px]"
        style={{
          left: `${sliderPos}%`,
          transform: 'translateX(-50%)',
          background: 'rgba(255,255,255,0.9)',
          boxShadow: '0 0 12px rgba(255,255,255,0.3)',
        }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 z-20"
        style={{
          left: `${sliderPos}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className="flex items-center justify-center w-10 h-10 rounded-full cursor-grab active:cursor-grabbing"
          style={{
            background: 'linear-gradient(135deg, #e50000, #ff3b3b)',
            boxShadow: '0 0 20px rgba(229,0,0,0.5), 0 4px 12px rgba(0,0,0,0.4)',
            border: '2px solid rgba(255,255,255,0.3)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="7 15 4 12 7 9" />
            <polyline points="17 9 20 12 17 15" />
          </svg>
        </div>
      </div>

      {/* Hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
        <motion.div
          className="px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wider text-white/70"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 3, duration: 1 }}
        >
          ← Drag to compare →
        </motion.div>
      </div>
    </div>
  );
}

/* ── Transformations Section ──────────────────────────── */

const TRANSFORMATIONS = [
  {
    image: transformImg,
    name: 'Member Transformation',
    stat: '83 kg → 60 kg',
    duration: 'Personal Training Program',
    quote: 'Dedicated training and discipline brought real, visible results.',
  },
];

export default function Transformations() {
  return (
    <section id="transformations" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(229,0,0,0.04) 0%, transparent 60%)',
        }}
        aria-hidden
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight font-heading"
          >
            Real Transformations,{' '}
            <span className="text-tricore-red">Clearly Shown</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-tricore-red to-transparent mx-auto mt-4 shadow-[0_0_16px_rgba(229,0,0,0.5)]" />
          <p
            className="mt-4 text-metallic-silver text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: 'var(--font-rajdhani)', fontWeight: 500 }}
          >
            A focused look at visible member results. No clutter, no loud claims — just consistent
            progress captured over time.
          </p>
        </motion.div>

        {/* Slider cards */}
        <div className="space-y-16">
          {TRANSFORMATIONS.map((t, i) => (
            <motion.div
              key={i}
              className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              {/* Slider */}
              <div className="w-full lg:w-3/5">
                <BeforeAfterSlider
                  image={t.image}
                  beforeLabel="Before"
                  afterLabel="After"
                />
              </div>

              {/* Info panel */}
              <div className="w-full lg:w-2/5 text-center lg:text-left">
                <div
                  className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest mb-4"
                  style={{
                    background: 'rgba(229,0,0,0.12)',
                    color: '#ff4444',
                    border: '1px solid rgba(229,0,0,0.2)',
                  }}
                >
                  {t.duration}
                </div>

                <h3
                  className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight font-heading"
                >
                  {t.name}
                </h3>

                <div
                  className="mt-3 text-3xl sm:text-4xl font-black text-white font-heading"
                >
                  {t.stat}
                </div>

                <p className="mt-4 text-metallic-silver text-sm sm:text-base leading-relaxed italic">
                  "{t.quote}"
                </p>

                <div className="mt-6 w-16 h-[1px] bg-gradient-to-r from-tricore-red to-transparent mx-auto lg:mx-0" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          className="mt-20 relative overflow-hidden rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(20,20,20,0.8), rgba(10,10,10,0.9))',
            border: '1px solid rgba(255,255,255,0.06)',
            backdropFilter: 'blur(12px)',
          }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Accent glow */}
          <div
            className="pointer-events-none absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-30"
            style={{ background: 'radial-gradient(circle, rgba(229,0,0,0.3) 0%, transparent 70%)' }}
            aria-hidden
          />

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 sm:p-10">
            <div>
              <h3
                className="text-xl sm:text-2xl font-bold uppercase tracking-tight"
                style={{ fontFamily: 'var(--font-rajdhani)', fontWeight: 700 }}
              >
                Ready for your transformation?
              </h3>
              <p className="text-metallic-silver mt-1 text-sm sm:text-base">
                Start your journey with a tailored plan and expert coaching.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(229,0,0,0.35)] hover:scale-[1.03] active:scale-[0.97]"
              style={{ background: 'linear-gradient(90deg, #e60000, #ff3b3b)' }}
            >
              Book a Consult
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
