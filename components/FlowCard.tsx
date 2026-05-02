"use client";

interface FlowCardProps {
  flowRate: number;
}

const FLOW_LEVELS = [
  { max: 0, label: "Tidak Ada Aliran", color: "text-white/30" },
  { max: 5, label: "Aliran Lemah", color: "text-yellow-400" },
  { max: 10, label: "Aliran Normal", color: "text-[#00e676]" },
  { max: Infinity, label: "Aliran Deras", color: "text-[#1de9b6]" },
];

export default function FlowCard({ flowRate }: FlowCardProps) {
  const isFlowing = flowRate > 0;
  const level = FLOW_LEVELS.find((l) => flowRate <= l.max) ?? FLOW_LEVELS[2];

  return (
    <div className={`relative rounded-2xl p-5 card-glass overflow-hidden group transition-all duration-300 animate-slide-up delay-200 ${isFlowing ? 'hover:border-[#00e676]/30' : 'hover:border-white/10'}`} style={{ opacity: 0 }}>
      {/* Flowing water animation overlay */}
      {isFlowing && (
        <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden">
          <div className="absolute bottom-0 left-0 right-0 h-1 flow-line" />
        </div>
      )}

      {/* Background accent */}
      <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${isFlowing ? 'opacity-100' : 'opacity-0'} bg-gradient-to-br from-[#00e676]/5 to-transparent`} />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-300 ${isFlowing ? 'bg-[#00e676]/10 border-[#00e676]/20' : 'bg-white/5 border-white/10'}`}>
              <svg viewBox="0 0 24 24" className={`w-4 h-4 fill-current transition-colors duration-300 ${isFlowing ? 'text-[#00e676]' : 'text-white/30'}`}>
                <path d="M17.66 8L12 2.35 6.34 8C4.78 9.56 4 11.64 4 13.64s.78 4.11 2.34 5.67 3.61 2.35 5.66 2.35 4.1-.79 5.66-2.35S20 15.64 20 13.64 19.22 9.56 17.66 8zM6 14c.01-2 .62-3.27 1.76-4.4L12 5.27l4.24 4.38C17.38 10.77 17.99 12 18 14H6z"/>
              </svg>
            </div>
            <p className="text-xs font-mono text-white/40 tracking-[0.15em] uppercase">
              Debit Air
            </p>
          </div>

          {/* Live indicator */}
          {isFlowing && (
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00e676] shadow-[0_0_6px_#00e676] animate-pulse" />
              <span className="text-[10px] font-mono text-[#00e676]/60 tracking-wider">LIVE</span>
            </div>
          )}
        </div>

        {/* Flow rate value */}
        <div className="flex items-baseline gap-1.5 mb-1">
          <span className={`text-3xl font-mono font-bold tracking-tight transition-colors duration-300 ${isFlowing ? 'text-[#00e676]' : 'text-white/30'}`}>
            {flowRate.toFixed(1)}
          </span>
          <span className="text-sm font-mono text-white/30">L/mnt</span>
        </div>

        {/* Status label */}
        <p className={`text-xs font-mono tracking-wide mt-1 ${level.color}`}>
          {level.label}
        </p>

        {/* Flow visualization bars */}
        <div className="flex items-end gap-1 mt-4 h-8">
          {Array.from({ length: 12 }).map((_, i) => {
            const barHeight = isFlowing
              ? Math.max(20, Math.min(100, (flowRate / 15) * 100 * (0.6 + Math.sin(i * 0.8) * 0.4)))
              : 15;
            return (
              <div
                key={i}
                className={`flex-1 rounded-sm transition-all duration-300 ${isFlowing ? 'bg-[#00e676]/40' : 'bg-white/10'}`}
                style={{
                  height: `${barHeight}%`,
                  animationDelay: isFlowing ? `${i * 0.1}s` : '0s',
                  animation: isFlowing ? `digit-tick ${0.8 + i * 0.05}s ease-in-out infinite` : 'none',
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
