'use client';
import { useEffect, useState } from 'react';

const pad = (n: number) => String(n).padStart(2, '0');

export default function Countdown({ target }: { target: string }) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, new Date(target).getTime() - Date.now());
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const units: [string, number][] = [['Days', t.d], ['Hrs', t.h], ['Min', t.m], ['Sec', t.s]];
  return (
    <div className="flex gap-3 sm:gap-5">
      {units.map(([label, v]) => (
        <div key={label} className="glass rounded-2xl px-4 py-3 sm:px-6 sm:py-4 text-center min-w-[72px]">
          <div className="font-display text-3xl sm:text-5xl font-black gold-text tabular-nums">{pad(v)}</div>
          <div className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/50 mt-1">{label}</div>
        </div>
      ))}
    </div>
  );
}
