export interface DailyUsage {
  date: string;
  liters: number;
}

export interface CustomerData {
  id: string;
  name: string;
  saldo: number;
  lowBalance: boolean;
  volume: number;
  flowRate: number;
  valve: boolean;
  dailyUsage: DailyUsage[];
}

export interface TopupResult {
  success: boolean;
  added?: number;
  newSaldo?: number;
  message?: string;
}

const BASE_URL = "/api";

// ─── Raw backend shapes ───────────────────────────────────────────

interface RawCustomer {
  id: string;
  nama: string;
  saldo: number;
  low_balance?: boolean;
  volume: number;
  flowRate: number;
  valve: boolean;
}

interface RawUsageEntry {
  tanggal: string;
  volume: number;
}

interface RawUsageChart {
  per_pelanggan: {
    pelanggan_id: string;
    data: RawUsageEntry[];
  }[];
}

// ─── API calls ────────────────────────────────────────────────────

export async function fetchCustomer(id: string): Promise<CustomerData> {
  const [customerRes, usageRes] = await Promise.all([
    fetch(`${BASE_URL}/customer/${id}`, { cache: "no-store" }),
    fetch(`${BASE_URL}/admin/usage-chart`, { cache: "no-store" }),
  ]);

  if (!customerRes.ok) {
    throw new Error(`Pelanggan tidak ditemukan (${customerRes.status})`);
  }

  const raw: RawCustomer = await customerRes.json();

  // Map daily usage if available; silently fall back to empty array
  let dailyUsage: DailyUsage[] = [];
  if (usageRes.ok) {
    const usageData: RawUsageChart = await usageRes.json();
    const entry = usageData.per_pelanggan.find((p) => p.pelanggan_id === id);
    if (entry) {
      dailyUsage = entry.data.map((d) => ({
        date: d.tanggal,
        liters: d.volume,
      }));
    }
  }

  return {
    id: raw.id,
    name: raw.nama,
    saldo: raw.saldo,
    lowBalance: raw.low_balance ?? raw.saldo <= 5,
    volume: raw.volume,
    flowRate: raw.flowRate,
    valve: raw.valve,
    dailyUsage,
  };
}

export async function submitToken(
  customerId: string,
  token: string
): Promise<TopupResult> {
  const res = await fetch(`${BASE_URL}/customer/topup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // Backend expects pelanggan_id, not customerId
    body: JSON.stringify({ pelanggan_id: customerId, token }),
  });

  const data = await res.json();

  if (!res.ok || !data.success) {
    return { success: false, message: data.message || "Token tidak valid" };
  }

  return {
    success: true,
    added: data.nilai,        // backend field: nilai
    newSaldo: data.saldo_baru, // backend field: saldo_baru
    message: data.message,
  };
}
