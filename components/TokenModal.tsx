"use client";

import { useState, useRef, useEffect } from "react";
import { submitToken } from "@/lib/api";

interface TokenModalProps {
  customerId: string;
  onClose: () => void;
  onSuccess: (added: number, newSaldo: number) => void;
}

type ModalState = "idle" | "loading" | "success" | "error";

export default function TokenModal({ customerId, onClose, onSuccess }: TokenModalProps) {
  const [token, setToken] = useState("");
  const [state, setState] = useState<ModalState>("idle");
  const [message, setMessage] = useState("");
  const [added, setAdded] = useState(0);
  const [newSaldo, setNewSaldo] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim() || state === "loading") return;

    setState("loading");
    try {
      const result = await submitToken(customerId, token.trim());
      if (result.success) {
        setAdded(result.added ?? 0);
        setNewSaldo(result.newSaldo ?? 0);
        setState("success");
        onSuccess(result.added ?? 0, result.newSaldo ?? 0);
      } else {
        setMessage(result.message ?? "Token tidak valid atau sudah digunakan");
        setState("error");
      }
    } catch {
      setMessage("Koneksi gagal. Coba lagi.");
      setState("error");
    }
  };

  const handleReset = () => {
    setToken("");
    setState("idle");
    setMessage("");
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === backdropRef.current) onClose();
  };

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
    >
      <div className="w-full max-w-md relative animate-slide-up">
        {/* Modal panel */}
        <div className="card-glass-elevated rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
          {/* Top accent bar */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#00e676]/60 to-transparent" />

          {/* Header */}
          <div className="px-6 pt-6 pb-4 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-md bg-[#00e676]/10 border border-[#00e676]/20 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#00e676]">
                    <path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm-5 20c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm5-4H7V4h10v13z"/>
                  </svg>
                </div>
                <h2 className="font-syne font-bold text-white text-lg">Input Token</h2>
              </div>
              <p className="text-xs font-mono text-white/30">Masukkan kode token isi ulang</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all duration-200 group"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white/40 group-hover:fill-white/70 transition-colors">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="px-6 pb-6">
            {state === "success" ? (
              <div className="text-center py-4 animate-slide-up">
                <div className="w-16 h-16 rounded-2xl bg-[#00e676]/10 border border-[#00e676]/30 flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#00e676]">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
                <h3 className="font-syne font-bold text-xl text-[#00e676] text-glow-sm mb-1">Topup Berhasil!</h3>
                <p className="text-sm font-mono text-white/50 mb-4">Saldo berhasil ditambahkan</p>
                <div className="bg-[#00e676]/10 border border-[#00e676]/20 rounded-xl p-4 mb-4">
                  <p className="text-xs font-mono text-white/40 mb-1">Saldo Ditambahkan</p>
                  <p className="font-mono text-2xl font-bold text-[#00e676]">+{added.toLocaleString("id-ID")} kredit</p>
                  <p className="text-xs font-mono text-[#1de9b6]/60 mt-1">≈ +{(added * 10).toLocaleString("id-ID")} liter</p>
                </div>
                <div className="flex items-center justify-between text-xs font-mono px-1">
                  <span className="text-white/30">Saldo baru</span>
                  <span className="text-white font-bold">{newSaldo.toLocaleString("id-ID")} kredit</span>
                </div>
                <button onClick={onClose} className="btn-primary w-full mt-5 py-3 rounded-xl text-sm font-syne font-bold tracking-wide">
                  Selesai
                </button>
              </div>
            ) : state === "error" ? (
              <div className="text-center py-4 animate-slide-up">
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-red-400">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                </div>
                <h3 className="font-syne font-bold text-lg text-red-400 mb-1">Topup Gagal</h3>
                <p className="text-sm font-mono text-white/40 mb-5">{message}</p>
                <div className="flex gap-3">
                  <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-white/10 text-white/50 text-sm font-syne hover:bg-white/5 transition-all">
                    Batal
                  </button>
                  <button onClick={handleReset} className="flex-1 btn-primary py-3 rounded-xl text-sm font-syne font-bold">
                    Coba Lagi
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="text-xs font-mono text-white/40 tracking-wider uppercase block mb-2">
                    Kode Token
                  </label>
                  <input
                    ref={inputRef}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={token}
                    onChange={(e) => setToken(e.target.value.replace(/\D/g, ""))}
                    placeholder="0000-0000-0000"
                    maxLength={20}
                    className="input-aqua w-full px-4 py-3.5 rounded-xl text-lg text-center tracking-[0.3em] font-mono"
                    disabled={state === "loading"}
                  />
                  <p className="text-[10px] font-mono text-white/20 mt-2 text-center">
                    Hanya angka · {token.length} karakter dimasukkan
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={!token.trim() || state === "loading"}
                  className="btn-primary w-full py-3.5 rounded-xl font-syne font-bold tracking-wide flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {state === "loading" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                        <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
                      </svg>
                      Redeem Token
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
