"use client";

interface VolumeCardProps {
  volume: number;
}

export default function VolumeCard({ volume }: VolumeCardProps) {
  const volumeM3 = (volume / 1000).toFixed(2);

  return (
    <div className="relative rounded-2xl p-5 card-glass overflow-hidden group transition-all duration-300 hover:border-[#1de9b6]/30 animate-slide-up delay-100" style={{ opacity: 0 }}>
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00bcd4]/5 to-transparent rounded-2xl" />

      <div className="relative">
        {/* Icon + label */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00bcd4]/10 border border-[#00bcd4]/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#00bcd4]">
                <path d="M19.5 3.5L18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM19 19c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1h14v1zm0-3H8V5h11v11z"/>
                <path d="M10 7h4v1.5h-4zm0 2.5h4V11h-4zm0 2.5h4V13.5h-4z"/>
              </svg>
            </div>
            <p className="text-xs font-mono text-[#00bcd4]/60 tracking-[0.15em] uppercase">
              Total Pemakaian
            </p>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-[#00bcd4]/40" />
        </div>

        {/* Main value */}
        <div className="flex items-baseline gap-1.5 mb-1">
          <span className="text-3xl font-mono font-bold text-white tracking-tight">
            {volume.toLocaleString("id-ID")}
          </span>
          <span className="text-sm font-mono text-white/40">liter</span>
        </div>

        {/* M3 conversion */}
        <div className="flex items-center gap-1.5 mt-2">
          <span className="text-xs font-mono text-[#00bcd4]/50">=</span>
          <span className="text-sm font-mono font-bold text-[#00bcd4]/70">{volumeM3} m³</span>
        </div>

        {/* Visual bar */}
        <div className="mt-4 h-1 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00bcd4]/60 to-[#1de9b6]/60 rounded-full transition-all duration-1000"
            style={{ width: `${Math.min((volume / 10000) * 100, 100)}%` }}
          />
        </div>
        <p className="text-[10px] font-mono text-white/20 mt-1.5 tracking-wide">
          dari 10.000 L rata-rata bulanan
        </p>
      </div>
    </div>
  );
}
