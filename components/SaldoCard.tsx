"use client";

import { useEffect, useRef, useState } from "react";

interface SaldoCardProps {
  saldo: number;
  valve: boolean;
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return;

    const duration = 600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + (end - start) * eased));
      if (progress < 1) requestAnimationFrame(tick);
      else prevRef.current = end;
    };

    requestAnimationFrame(tick);
  }, [value]);

  return <>{display.toLocaleString("id-ID")}</>;
}

export default function SaldoCard({ saldo, valve }: SaldoCardProps) {
  const estimasiLiter = saldo * 10;

  return (
    <div className="relative rounded-2xl p-6 card-glass saldo-glow animate-glow-pulse overflow-hidden group transition-all duration-500">
      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
        <div className="absolute top-4 right-4 w-24 h-24 rounded-full border border-[#00e676]" />
        <div className="absolute top-8 right-8 w-16 h-16 rounded-full border border-[#00e676]" />
      </div>

      {/* Scan line effect */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00e676] to-transparent animate-scan-line opacity-40" style={{ animation: 'scan-line 3s linear infinite' }} />
      </div>

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-mono text-[#00e676]/60 tracking-[0.2em] uppercase mb-1">
            Saldo Aktif
          </p>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${valve ? 'bg-[#00e676] shadow-[0_0_8px_#00e676]' : 'bg-red-400'}`} />
            <span className={`text-xs font-mono font-bold tracking-widest px-2 py-0.5 rounded-full text-[10px] ${valve ? 'badge-active' : 'badge-inactive'}`}>
              {valve ? 'AKTIF' : 'NONAKTIF'}
            </span>
          </div>
        </div>

        {/* Water drop icon */}
        <div className="w-10 h-10 rounded-xl bg-[#00e676]/10 border border-[#00e676]/20 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#00e676]">
            <path d="M12 2C6.48 7.35 4 11.07 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8c0-2.93-2.48-6.65-8-12z"/>
          </svg>
        </div>
      </div>

      {/* Main saldo number */}
      <div className="mb-1">
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-syne font-bold text-glow text-[#00e676] leading-none tracking-tight font-mono">
            <AnimatedNumber value={saldo} />
          </span>
          <span className="text-lg font-mono text-[#00e676]/60 font-normal">kredit</span>
        </div>
      </div>

      {/* Estimasi liter */}
      <div className="flex items-center gap-2 mt-3 mb-4">
        <div className="h-px flex-1 bg-gradient-to-r from-[#00e676]/20 to-transparent" />
        <span className="text-xs font-mono text-white/40 tracking-wider">≈</span>
        <span className="font-mono text-sm font-bold text-[#1de9b6]">
          {estimasiLiter.toLocaleString("id-ID")} liter
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-[#00e676]/20 to-transparent" />
      </div>

      {/* Conversion note */}
      <div className="flex items-center gap-1.5 mt-2">
        <svg viewBox="0 0 16 16" className="w-3 h-3 fill-white/20" >
          <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm0 12.5A5.5 5.5 0 118 2.5a5.5 5.5 0 010 11zM7 5h1.5v4.5H11V11H7V5z"/>
        </svg>
        <p className="text-[10px] font-mono text-white/25 tracking-wide">
          1 kredit = 10 liter air
        </p>
      </div>
    </div>
  );
}
