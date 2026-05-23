import { useState, useEffect, useRef } from 'react';

export default function useNavScroll() {
  const prev = useRef(0);
  const accum = useRef(0);
  const [state, setState] = useState({ visible: true, scrolled: false, progress: 0 });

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
