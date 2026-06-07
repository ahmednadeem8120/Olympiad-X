'use client';
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

export default function StatCounter({ to, label, suffix = '' }: { to: number; label: string; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.floor(eased * to));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to]);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl sm:text-6xl font-black gold-text tabular-nums">
        {n.toLocaleString()}{suffix}
      </div>
      <div className="text-xs sm:text-sm tracking-[0.18em] uppercase text-white/50 mt-2">{label}</div>
    </div>
  );
}
