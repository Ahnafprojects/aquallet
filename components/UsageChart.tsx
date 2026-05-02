"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { DailyUsage } from "@/lib/api";

interface UsageChartProps {
  data: DailyUsage[];
}

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="card-glass rounded-xl px-3 py-2 border border-[#00e676]/20">
        <p className="text-[10px] font-mono text-white/40 mb-1">{label}</p>
        <p className="text-sm font-mono font-bold text-[#00e676]">
          {payload[0].value.toLocaleString("id-ID")} L
        </p>
      </div>
    );
  }
  return null;
};

export default function UsageChart({ data }: UsageChartProps) {
  const formattedData = data.map((d) => ({
    ...d,
    date: new Date(d.date).toLocaleDateString("id-ID", {
      weekday: "short",
      day: "numeric",
    }),
  }));

  return (
    <div className="rounded-2xl p-5 card-glass animate-slide-up delay-400" style={{ opacity: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-syne font-semibold text-white text-base">Pemakaian Harian</h3>
          <p className="text-xs font-mono text-white/30 mt-0.5">7 hari terakhir</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00e676]/10 border border-[#00e676]/20">
          <div className="w-2 h-2 rounded-full bg-[#00e676]" />
          <span className="text-[10px] font-mono text-[#00e676] tracking-wider">LITER</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={formattedData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00e676" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#00e676" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,0.04)"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "var(--font-space-mono)" }}
            axisLine={false}
            tickLine={false}
            dy={8}
          />
          <YAxis
            tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "var(--font-space-mono)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(0,230,118,0.2)", strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="liters"
            stroke="#00e676"
            strokeWidth={2}
            fill="url(#colorUsage)"
            dot={{ fill: "#00e676", strokeWidth: 0, r: 3 }}
            activeDot={{ fill: "#00e676", stroke: "rgba(0,230,118,0.4)", strokeWidth: 4, r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
