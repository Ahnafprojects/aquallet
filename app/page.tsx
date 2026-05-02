"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [customerId, setCustomerId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("aquallet_customer_id");
    if (saved) router.replace("/dashboard");
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = customerId.trim().toUpperCase();
    if (!id) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/customer/${id}`);
      if (!res.ok) {
        setError("ID Pelanggan tidak ditemukan. Periksa kembali.");
        setLoading(false);
        return;
      }
      const data = await res.json();
      localStorage.setItem("aquallet_customer_id", id);
      localStorage.setItem("aquallet_customer_name", data.name ?? id);
      router.push("/dashboard");
    } catch {
      setError("Tidak dapat terhubung ke server. Coba lagi.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Mesh background */}
      <div className="mesh-bg">
        <div className="mesh-orb" />
      </div>

      {/* Grid overlay */}
      <div
        className="fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,230,118,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,230,118,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-sm mx-auto px-4">
        {/* Logo + branding */}
        <div className="text-center mb-10 animate-slide-up" style={{ opacity: 0 }}>
          {/* Aquallet logo mark */}
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-16 h-16 animate-float">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00e676]/20 to-[#00bcd4]/10 border border-[#00e676]/30" />
              <div className="absolute inset-0 rounded-2xl flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-9 h-9">
                  <defs>
                    <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00e676" />
                      <stop offset="100%" stopColor="#00bcd4" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M20 4C12 13 8 18 8 23c0 6.63 5.37 12 12 12s12-5.37 12-12C32 18 28 13 20 4z"
                    fill="url(#logoGrad)"
                    opacity="0.9"
                  />
                  <path
                    d="M20 10C15 17 13 20.5 13 23c0 3.87 3.13 7 7 7s7-3.13 7-7c0-2.5-2-6-7-13z"
                    fill="url(#logoGrad)"
                    opacity="0.4"
                  />
                </svg>
              </div>
            </div>
          </div>

          <h1 className="font-syne font-black text-4xl tracking-tight mb-2">
            <span className="text-white">Aqua</span>
            <span className="text-[#00e676] text-glow">llet</span>
          </h1>
          <p className="text-xs font-mono text-white/30 tracking-[0.2em] uppercase">
            Powered by Aquantum PDAM
          </p>
          <p className="font-syne text-sm text-white/50 mt-3 leading-relaxed">
            Kelola Air, Kendali Ada di<br />
            <span className="text-[#1de9b6]/70">Tangan Anda</span>
          </p>
        </div>

        {/* Login card */}
        <div className="card-glass-elevated rounded-2xl overflow-hidden shadow-2xl animate-slide-up delay-200" style={{ opacity: 0 }}>
          {/* Top glow line */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#00e676]/50 to-transparent" />

          <div className="p-6">
            <p className="text-xs font-mono text-white/30 tracking-[0.15em] uppercase mb-5">
              Masuk ke Akun Anda
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-white/40 block mb-2 tracking-wider">
                  ID PELANGGAN
                </label>
                <input
                  type="text"
                  value={customerId}
                  onChange={(e) => {
                    setCustomerId(e.target.value);
                    setError("");
                  }}
                  placeholder="contoh: P001"
                  className="input-aqua w-full px-4 py-3.5 rounded-xl text-base uppercase tracking-widest"
                  disabled={loading}
                  autoComplete="off"
                  autoCapitalize="characters"
                />
              </div>

              {/* Error message */}
              {error && (
                <div className="flex items-start gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 animate-slide-up" style={{ opacity: 0 }}>
                  <svg viewBox="0 0 20 20" className="w-4 h-4 fill-red-400 shrink-0 mt-0.5">
                    <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm1 15H9v-2h2v2zm0-4H9V5h2v6z"/>
                  </svg>
                  <p className="text-xs font-mono text-red-400">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={!customerId.trim() || loading}
                className="btn-primary w-full py-3.5 rounded-xl font-syne font-bold text-sm tracking-wide flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Memverifikasi...
                  </>
                ) : (
                  <>
                    Masuk
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Bottom accent */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#00bcd4]/20 to-transparent" />
          <div className="px-6 py-3 flex items-center justify-between">
            <p className="text-[10px] font-mono text-white/15 tracking-wide">v1.0.0</p>
            <p className="text-[10px] font-mono text-white/15">© 2024 Aquantum</p>
          </div>
        </div>

        {/* Feature pills */}
        <div className="flex items-center justify-center gap-3 mt-6 animate-fade-in delay-400" style={{ opacity: 0 }}>
          {["Real-time Monitor", "Topup Instan", "Riwayat Data"].map((f) => (
            <span key={f} className="text-[9px] font-mono text-white/20 tracking-wider px-2 py-1 rounded-full border border-white/10">
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
