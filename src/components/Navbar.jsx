import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.png';
import logoWordmark from '../assets/logo_1.png';

/* ── Nav data ─────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Home', href: '#hero', sectionId: 'hero' },
  { label: 'Programs', href: '#facility-gallery', sectionId: 'facility-gallery' },
  { label: 'Trainers', href: '#trainers', sectionId: 'trainers' },
  { label: 'Membership', href: '#pricing', sectionId: 'pricing' },
  { label: 'Transformations', href: '#transformations', sectionId: 'transformations' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

const CTA = { label: 'Join Now', href: '#pricing' };
const SECTION_IDS = NAV_LINKS.map((l) => l.sectionId);

/* ── Hooks ────────────────────────────────────────────────── */

function useNavScroll() {
  const prev = useRef(0);
  const accum = useRef(0);
  const [state, setState] = useState({
    visible: true,
    scrolled: false,
    progress: 0,
  });

  useEffect(() => {
    let raf = null;

    const tick = () => {
      const y = window.scrollY;
      const delta = y - prev.current;

      if (delta > 0) accum.current += delta;
      else accum.current = 0;

      setState({
        visible: delta <= 0 || accum.current < 120 || y < 80,
        scrolled: y > 30,
        progress: Math.min(y / 500, 1),
      });

      prev.current = y;
      raf = null;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return state;
}

function useActiveSection() {
  const [active, setActive] = useState(SECTION_IDS[0]);

  useEffect(() => {
    const map = new Map();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => map.set(e.target.id, e.intersectionRatio));
        let best = '';
        let max = 0;
        map.forEach((r, id) => {
          if (r > max) { max = r; best = id; }
        });
        if (best && max > 0) setActive(best);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return active;
}

/* ── Component ────────────────────────────────────────────── */

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { visible, scrolled, progress } = useNavScroll();
  const activeId = useActiveSection();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const blurPx = 10 + progress * 8;
  const bgAlpha = scrolled ? 0.72 : 0.45;

  return (
    <>
      {/* ── Scroll progress bar ── */}
      <div
        className="fixed top-0 left-0 h-[2px] z-[10060] pointer-events-none"
        style={{
          width: `${progress * 100}%`,
          background: 'linear-gradient(90deg, #e50000, #ff3b3b, #e50000)',
          boxShadow: '0 0 12px rgba(229,0,0,0.5)',
        }}
        aria-hidden
      />

      {/* ── Navbar ── */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-[10000]"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="mx-auto transition-all duration-500 ease-out"
          style={{
            maxWidth: scrolled ? '1100px' : '100%',
            margin: scrolled ? '12px auto 0' : '0 auto',
            padding: scrolled ? '0 16px' : '0',
          }}
        >
          <nav
            className="relative overflow-hidden transition-all duration-500"
            style={{
              backdropFilter: `blur(${blurPx}px)`,
              WebkitBackdropFilter: `blur(${blurPx}px)`,
              backgroundColor: `rgba(10, 10, 10, ${bgAlpha})`,
              borderRadius: scrolled ? '9999px' : '0',
              border: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
              borderBottom: scrolled ? undefined : '1px solid rgba(255,255,255,0.06)',
              boxShadow: scrolled
                ? '0 8px 32px rgba(0,0,0,0.5), 0 0 30px rgba(229,0,0,0.06)'
                : '0 4px 16px rgba(0,0,0,0.3)',
            }}
          >
            {/* Subtle top highlight */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 40%)',
                borderRadius: 'inherit',
              }}
              aria-hidden
            />

            {/* Inner layout */}
            <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-[68px]">
              {/* Logo */}
              <a
                href="#hero"
                className="flex shrink-0 items-center gap-3 group"
                aria-label="Tricore Fitness — Home"
              >
                <img
                  src={logo}
                  alt=""
                  className="hidden sm:block h-9 w-9 md:h-10 md:w-10 object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <img
                  src={logoWordmark}
                  alt="Tricore Fitness"
                  className="w-[100px] sm:w-[120px] md:w-[140px] h-auto object-contain"
                  loading="eager"
                />
              </a>

              {/* Desktop links */}
              <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeId === link.sectionId;
                  return (
                    <a
                      key={link.sectionId}
                      href={link.href}
                      className="relative px-3 xl:px-4 py-2 text-[13px] font-medium uppercase tracking-wider whitespace-nowrap rounded-full transition-colors duration-300"
                      style={{ color: isActive ? '#ffffff' : 'rgba(161,161,170,0.85)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                      onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.color = 'rgba(161,161,170,0.85)';
                      }}
                    >
                      {link.label}

                      {/* Active underline */}
                      <span
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full transition-all duration-300"
                        style={{
                          width: isActive ? '55%' : '0%',
                          opacity: isActive ? 1 : 0,
                          background: 'linear-gradient(90deg, transparent, #e50000, transparent)',
                          boxShadow: isActive ? '0 0 8px rgba(229,0,0,0.5)' : 'none',
                        }}
                      />
                    </a>
                  );
                })}
              </div>

              {/* Right side: CTA + hamburger */}
              <div className="flex items-center gap-3">
                {/* Desktop CTA */}
                <a
                  href={CTA.href}
                  className="hidden lg:inline-flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:shadow-[0_0_24px_rgba(229,0,0,0.35)] hover:scale-[1.03] active:scale-[0.97]"
                  style={{ background: 'linear-gradient(90deg, #e60000, #ff3b3b)' }}
                >
                  {CTA.label}
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </a>

                {/* Mobile hamburger */}
                <button
                  type="button"
                  className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition-all duration-300 hover:border-red-500/40 hover:shadow-[0_0_16px_rgba(229,0,0,0.25)]"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[10050] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Overlay */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }}
              onClick={closeMenu}
            />

            {/* Panel */}
            <motion.div
              className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-zinc-950/95 backdrop-blur-2xl"
              variants={{
                hidden: { x: '100%' },
                visible: { x: 0, transition: { type: 'spring', stiffness: 280, damping: 32 } },
                exit: { x: '100%', transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {/* Ambient glow */}
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background: 'radial-gradient(ellipse at 100% 0%, rgba(229,0,0,0.25) 0%, transparent 55%)',
                }}
                aria-hidden
              />

              {/* Header */}
              <div className="relative flex items-center justify-between border-b border-white/10 px-6 py-5">
                <span
                  className="text-lg font-black uppercase tracking-tight text-white"
                  style={{ fontFamily: 'var(--font-teko)' }}
                >
                  TRICORE
                </span>
                <button
                  type="button"
                  onClick={closeMenu}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Links */}
              <nav className="relative flex-1 overflow-y-auto px-4 py-6">
                <ul className="space-y-2">
                  {NAV_LINKS.map((link, i) => {
                    const isActive = activeId === link.sectionId;
                    return (
                      <motion.li
                        key={link.sectionId}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          transition: { delay: 0.08 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                        }}
                      >
                        <a
                          href={link.href}
                          onClick={closeMenu}
                          className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-base font-semibold transition-all duration-300 ${
                            isActive
                              ? 'border-tricore-red/50 bg-tricore-red/15 text-white shadow-[0_0_24px_rgba(229,0,0,0.2)]'
                              : 'border-white/10 bg-white/5 text-zinc-300 hover:border-white/20 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {link.label}
                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-tricore-red shadow-[0_0_8px_#E50000]" />
                          )}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Mobile CTA */}
              <motion.div
                className="relative border-t border-white/10 p-6"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
              >
                <a
                  href={CTA.href}
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:shadow-[0_0_24px_rgba(229,0,0,0.35)]"
                  style={{ background: 'linear-gradient(90deg, #e60000, #ff3b3b)' }}
                >
                  {CTA.label}
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
