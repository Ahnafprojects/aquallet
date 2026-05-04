"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCustomerData } from "@/hooks/useCustomerData";
import SaldoCard from "@/components/SaldoCard";
import VolumeCard from "@/components/VolumeCard";
import FlowCard from "@/components/FlowCard";
import TokenModal from "@/components/TokenModal";
import UsageChart from "@/components/UsageChart";

export default function DashboardPage() {
  const router = useRouter();
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  useEffect(() => {
    const id = localStorage.getItem("aquallet_customer_id");
    const name = localStorage.getItem("aquallet_customer_name");
    if (!id) {
      router.replace("/");
      return;
    }
    setCustomerId(id);
    setCustomerName(name ?? id);
  }, [router]);

  const { data, loading, error, refresh } = useCustomerData(customerId);

  useEffect(() => {
    if (data) setLastUpdated(new Date());
  }, [data]);

  useEffect(() => {
    if (!data?.lowBalance) {
      setBannerDismissed(false);
    }
  }, [data?.lowBalance]);

  const handleLogout = () => {
    localStorage.removeItem("aquallet_customer_id");
    localStorage.removeItem("aquallet_customer_name");
    router.replace("/");
  };

  const handleTopupSuccess = async (added: number, newSaldo: number) => {
    await refresh();
  };

  if (!customerId) return null;

  return (
    <div className="min-h-screen relative">
      {/* Mesh background */}
      <div className="mesh-bg">
        <div className="mesh-orb" />
      </div>

      {/* Grid overlay */}
      <div
        className="fixed inset-0 z-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,230,118,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,230,118,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-lg mx-auto px-4 pb-8">
        {/* ── HEADER ── */}
        <header className="pt-6 pb-4 animate-slide-up" style={{ opacity: 0 }}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00e676]/20 to-[#00bcd4]/10 border border-[#00e676]/25 flex items-center justify-center shrink-0">
                <span className="font-syne font-bold text-[#00e676] text-sm">
                  {customerName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-xs font-mono text-white/30 tracking-widest uppercase">Selamat datang,</p>
                <h2 className="font-syne font-bold text-white text-base leading-tight">{customerName}</h2>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] font-mono text-[#00e676]/50 tracking-wider">ID:</span>
                  <span className="text-[10px] font-mono text-[#00e676]/70 tracking-widest">{customerId}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Connection pulse */}
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <div className={`w-1.5 h-1.5 rounded-full ${error ? 'bg-red-400' : 'bg-[#00e676] shadow-[0_0_6px_#00e676] animate-pulse'}`} />
                <span className={`text-[10px] font-mono tracking-wide ${error ? 'text-red-400' : 'text-[#00e676]/60'}`}>
                  {error ? "OFFLINE" : "LIVE"}
                </span>
              </div>

              {/* Logout button */}
              <button
                onClick={handleLogout}
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 flex items-center justify-center transition-all duration-200 group"
                title="Logout"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white/30 group-hover:fill-red-400 transition-colors">
                  <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* App logo strip */}
          <div className="mt-3 flex items-center gap-2">
            <svg viewBox="0 0 16 16" className="w-4 h-4">
              <defs>
                <linearGradient id="hGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00e676" />
                  <stop offset="100%" stopColor="#00bcd4" />
                </linearGradient>
              </defs>
              <path d="M8 1C5 5 4 7.5 4 9.5c0 2.21 1.79 4 4 4s4-1.79 4-4C12 7.5 11 5 8 1z" fill="url(#hGrad)" />
            </svg>
            <span className="text-xs font-syne font-bold tracking-tight">
              <span className="text-white">Aqua</span>
              <span className="text-[#00e676]">llet</span>
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-[#00e676]/20 to-transparent" />
            {lastUpdated && (
              <span className="text-[9px] font-mono text-white/20 tracking-wide">
                {lastUpdated.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </span>
            )}
          </div>
        </header>

        {/* ── LOADING STATE ── */}
        {loading && !data && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 rounded-full border-2 border-[#00e676]/20 animate-spin border-t-[#00e676]" />
            </div>
            <p className="text-xs font-mono text-white/30 tracking-wider animate-pulse">Memuat data pelanggan...</p>
          </div>
        )}

        {/* ── ERROR STATE ── */}
        {error && !data && (
          <div className="rounded-2xl card-glass p-6 text-center mt-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-3">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-red-400">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
            </div>
            <p className="font-syne font-semibold text-red-400 mb-1">Gagal Memuat Data</p>
            <p className="text-xs font-mono text-white/30">{error}</p>
          </div>
        )}

        {/* ── DASHBOARD DATA ── */}
        {data && (
          <div className="space-y-3">
            {data.lowBalance && !bannerDismissed && (
              <div className="relative overflow-hidden rounded-2xl border border-[#ff9100]/40 bg-[#ff9100]/16 px-4 py-4 shadow-[0_0_24px_rgba(255,145,0,0.16)] animate-warning-pulse">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),transparent_60%)] pointer-events-none" />
                <button
                  onClick={() => setBannerDismissed(true)}
                  className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-black/10 text-[#5d2f00] transition-colors hover:bg-black/15"
                  aria-label="Tutup peringatan saldo"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                  </svg>
                </button>
                <div className="relative z-10 pr-10">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#b85b00]/25 bg-[#fff3e0]/35">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#8a4300]">
                        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#7a3b00]/80">
                        Low Balance Warning
                      </p>
                      <p className="mt-1 text-sm font-syne font-bold leading-snug text-[#4a2500]">
                        Saldo kamu hampir habis! Segera masukkan token sebelum air terputus.
                      </p>
                      <button
                        onClick={() => setShowModal(true)}
                        className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#4a2500] px-4 py-2.5 text-sm font-syne font-bold text-[#ffd39b] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#331800]"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                        </svg>
                        Input Token Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Saldo card — full width */}
            <SaldoCard saldo={data.saldo} valve={data.valve} lowBalance={data.lowBalance} />

            {/* Volume + Flow — 2 col */}
            <div className="grid grid-cols-2 gap-3">
              <VolumeCard volume={data.volume} />
              <FlowCard flowRate={data.flowRate} />
            </div>

            {/* Usage Chart */}
            {data.dailyUsage && data.dailyUsage.length > 0 && (
              <UsageChart data={data.dailyUsage} />
            )}

            {/* Token input button */}
            <div className="animate-slide-up delay-500" style={{ opacity: 0 }}>
              <button
                onClick={() => setShowModal(true)}
                className="btn-primary w-full py-4 rounded-2xl font-syne font-bold text-base tracking-wide flex items-center justify-center gap-3 shadow-lg shadow-[#00e676]/10"
              >
                <div className="w-7 h-7 rounded-lg bg-black/20 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                  </svg>
                </div>
                Input Token Isi Ulang
              </button>
            </div>

            {/* Footer info */}
            <div className="flex items-center justify-between px-1 pb-2 animate-fade-in delay-500" style={{ opacity: 0 }}>
              <p className="text-[10px] font-mono text-white/15">Polling tiap 3 detik</p>
              <p className="text-[10px] font-mono text-white/15">Aquantum PDAM © 2024</p>
            </div>
          </div>
        )}
      </div>

      {/* Token Modal */}
      {showModal && customerId && (
        <TokenModal
          customerId={customerId}
          onClose={() => setShowModal(false)}
          onSuccess={handleTopupSuccess}
        />
      )}
    </div>
  );
}
