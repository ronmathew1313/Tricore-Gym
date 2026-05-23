import { useEffect, useState } from 'react';

export default function useActiveSection(sectionIds = []) {
  const [active, setActive] = useState(sectionIds[0] || '');

  useEffect(() => {
    if (!sectionIds.length) return undefined;

    const map = new Map();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => map.set(entry.target.id, entry.intersectionRatio));
        let best = '';
        let max = 0;
        map.forEach((ratio, id) => {
          if (ratio > max) {
            max = ratio;
            best = id;
          }
        });
        if (best && max > 0) setActive(best);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) obs.observe(element);
    });

    return () => obs.disconnect();
  }, [sectionIds]);

  return active;
}
