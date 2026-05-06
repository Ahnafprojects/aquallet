# Aquallet — Customer Web App

Aplikasi web pelanggan untuk sistem PDAM prepaid **Aquantum**. Dibangun dengan Next.js 14 App Router, TypeScript, dan Tailwind CSS. Menampilkan saldo, debit air real-time, riwayat pemakaian, dan fasilitas topup via kode token.

---

## Daftar Isi

- [Tampilan](#tampilan)
- [Persyaratan](#persyaratan)
- [Instalasi](#instalasi)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [Konfigurasi](#konfigurasi)
- [Struktur Proyek](#struktur-proyek)
- [Halaman & Komponen](#halaman--komponen)
- [Integrasi API Backend](#integrasi-api-backend)
- [Alur Penggunaan](#alur-penggunaan)
- [Teknologi](#teknologi)

---

## Tampilan

| Halaman | Deskripsi |
|---------|-----------|
| **Login** `/` | Input ID Pelanggan, verifikasi ke backend, simpan sesi di `localStorage` |
| **Dashboard** `/dashboard` | Saldo, volume pemakaian, debit air, grafik 7 hari, tombol topup, dan warning low balance |
| **Modal Token** | Input kode token, tampilkan hasil sukses / gagal secara instan |

**Tema visual:**
- Dark mode — latar `#050a0e`
- Warna dominan hijau (`#00e676`, `#00c853`) dengan aksen teal/cyan
- Font: **Syne** (heading), **Space Mono** (angka & data)
- Efek: gradient mesh background, glow card saldo, animasi mengalir (flow rate), smooth number counter

---

## Persyaratan

| Kebutuhan         | Versi minimum |
|-------------------|---------------|
| Node.js           | v18 atau lebih baru |
| npm               | v9 atau lebih baru  |
| Aquantum Backend  | berjalan di `http://localhost:3000` |

> Pastikan server backend sudah aktif sebelum menjalankan Aquallet.

---

## Instalasi

```bash
cd aquallet
npm install
```

---

## Menjalankan Aplikasi

```bash
# Mode development (hot reload)
npm run dev
```

Aplikasi berjalan di **`http://localhost:3001`**

> Jika port 3001 sudah terpakai oleh proses lain, jalankan manual di port berbeda:
> ```bash
> npx next dev -p 3002
> ```

```bash
# Build untuk produksi
npm run build

# Jalankan hasil build
npm start
```

---

## Konfigurasi

### Proxy API

Seluruh request ke `/api/*` di-proxy otomatis ke backend (`http://localhost:3000`) melalui konfigurasi di `next.config.mjs`:

```js
async rewrites() {
  return [
    { source: "/api/:path*", destination: "http://localhost:3000/api/:path*" }
  ];
}
```

Jika backend berjalan di alamat atau port yang berbeda, ubah `destination` di file tersebut.

### Interval Polling

Data pelanggan diperbarui setiap **3 detik** secara otomatis. Untuk mengubah interval, edit baris berikut di `hooks/useCustomerData.ts`:

```ts
intervalRef.current = setInterval(() => {
  load(false);
}, 3000); // ubah 3000 ke nilai milidetik yang diinginkan
```

---

## Struktur Proyek

```
aquallet/
├── app/
│   ├── layout.tsx            ← Root layout, konfigurasi font Google
│   ├── globals.css           ← CSS variables, animasi, komponen utility
│   ├── page.tsx              ← Halaman login (/)
│   └── dashboard/
│       └── page.tsx          ← Halaman dashboard (/dashboard)
│
├── components/
│   ├── SaldoCard.tsx         ← Kartu saldo dengan animated counter & glow
│   ├── VolumeCard.tsx        ← Total volume air terpakai (liter & m³)
│   ├── FlowCard.tsx          ← Debit air real-time dengan bar visualizer
│   ├── TokenModal.tsx        ← Modal input & proses kode token
│   └── UsageChart.tsx        ← Grafik pemakaian 7 hari (Recharts AreaChart)
│
├── hooks/
│   └── useCustomerData.ts    ← Polling hook, ref-safe, auto cleanup
│
├── lib/
│   └── api.ts                ← Fetch wrapper + mapping field backend → frontend
│
├── next.config.mjs           ← Proxy /api/* → backend
├── tailwind.config.ts        ← Warna kustom, font, animasi keyframe
├── postcss.config.js
├── tsconfig.json
└── package.json
```

---

## Halaman & Komponen

### Login (`app/page.tsx`)

- Input ID Pelanggan (contoh: `P001`, `P002`)
- Validasi ke `GET /api/customer/:id` sebelum masuk
- Simpan `customerId` dan `nama` ke `localStorage`
- Redirect otomatis ke `/dashboard` jika sesi sudah ada
- Redirect ke `/` dari dashboard jika sesi tidak ada

### Dashboard (`app/dashboard/page.tsx`)

- Membaca sesi dari `localStorage` saat mount
- Memanggil `useCustomerData` yang poll tiap 3 detik
- Menampilkan indikator `LIVE` / `OFFLINE` berdasarkan status koneksi
- Menampilkan waktu pembaruan data terakhir
- Jika `lowBalance = true`, tampil banner warning oranye dengan animasi pulse
- Tombol `Input Token Sekarang` pada banner langsung membuka modal token
- Banner dapat di-dismiss dengan tombol `X`
- Tombol logout menghapus sesi dan redirect ke login

### `SaldoCard`

| Prop         | Tipe      | Keterangan                     |
|--------------|-----------|-------------------------------|
| `saldo`      | `number`  | Saldo kredit pelanggan         |
| `valve`      | `boolean` | Status valve (`true` = AKTIF)  |
| `lowBalance` | `boolean` | Penanda saldo hampir habis     |

- Angka saldo beranimasi smooth (easing cubic) saat nilai berubah
- Badge **AKTIF** (hijau) / **NONAKTIF** (merah) sesuai status valve
- Estimasi liter = `saldo × 10`
- Saldo normal (`> 5`) → warna hijau dengan glow hijau
- Saldo hampir habis (`<= 5`) → warna oranye dengan glow oranye & animasi pulse

### `VolumeCard`

| Prop     | Tipe     | Keterangan                               |
|----------|----------|------------------------------------------|
| `volume` | `number` | Total liter air yang telah mengalir      |

- Tampilkan volume dalam liter dan konversi m³
- Progress bar relatif terhadap 10.000 L baseline bulanan

### `FlowCard`

| Prop       | Tipe     | Keterangan                          |
|------------|----------|-------------------------------------|
| `flowRate` | `number` | Debit air saat ini (liter/menit)    |

- Bar visualizer 12 kolom beranimasi jika `flowRate > 0`
- Indikator `LIVE` muncul saat air mengalir
- Status teks: Tidak Ada Aliran / Aliran Lemah / Normal / Deras

### `TokenModal`

| Prop         | Tipe                              | Keterangan                        |
|--------------|-----------------------------------|-----------------------------------|
| `customerId` | `string`                          | ID pelanggan aktif                |
| `onClose`    | `() => void`                      | Callback tutup modal              |
| `onSuccess`  | `(added, newSaldo) => void`       | Callback setelah topup sukses     |

- State machine: `idle → loading → success | error`
- Sukses: tampilkan saldo yang ditambahkan dan estimasi liter
- Gagal: pesan error dari backend + tombol coba lagi
- Klik area gelap di luar modal untuk menutup

### `UsageChart`

| Prop   | Tipe           | Keterangan                        |
|--------|----------------|-----------------------------------|
| `data` | `DailyUsage[]` | Array `{ date, liters }` 7 hari   |

- Recharts `AreaChart` dengan gradient fill
- Custom tooltip dengan format angka Indonesia
- Hanya dirender jika data tersedia (`data.length > 0`)

---

## Integrasi API Backend

Semua komunikasi ke backend dilakukan melalui `lib/api.ts`.

### `fetchCustomer(id)`

Melakukan dua request paralel lalu menggabungkan hasilnya:

```
GET /api/customer/:id       → saldo, volume, flowRate, valve, nama
GET /api/admin/usage-chart  → data pemakaian harian per pelanggan
```

Field backend dipetakan ke interface frontend:
J
| Field Backend                              | Field Frontend       |
|--------------------------------------------|----------------------|
| `nama`                                     | `name`               |
| `low_balance`                              | `lowBalance`         |
| `per_pelanggan[].data[].tanggal`           | `dailyUsage[].date`  |
| `per_pelanggan[].data[].volume`            | `dailyUsage[].liters`|

Perilaku `lowBalance` di dashboard:

- `true` → banner warning oranye + kartu saldo berubah oranye
- `false` → banner tersembunyi + kartu saldo tetap hijau

### `submitToken(customerId, token)`

```
POST /api/customer/topup
Body: { pelanggan_id: customerId, token }
```

| Field Backend | Field Frontend |
|---------------|----------------|
| `nilai`       | `added`        |
| `saldo_baru`  | `newSaldo`     |

---

## Alur Penggunaan

```
1. Buka http://localhost:3001
2. Masukkan ID Pelanggan (P001 atau P002)
3. Klik "Masuk" → backend divalidasi → redirect ke /dashboard
4. Dashboard otomatis memperbarui data tiap 3 detik
5. Jika saldo <= 5, banner warning oranye muncul otomatis
6. Klik "Input Token Isi Ulang" atau "Input Token Sekarang" di banner
7. Masukkan kode token numerik
8. Token valid → saldo bertambah, dashboard diperbarui instan
9. Klik avatar / tombol logout → sesi dihapus, kembali ke login
```

**Token bawaan backend untuk uji coba:**

| Token  | Nilai      | Setara     |
|--------|------------|------------|
| `1111` | +10 kredit | +100 liter |
| `4444` | +20 kredit | +200 liter |

> Setiap token hanya dapat digunakan **satu kali**. Gunakan `POST /api/admin/generate-token` untuk membuat token baru.

---

## Teknologi

| Teknologi | Versi  | Peran                              |
|-----------|--------|------------------------------------|
| Next.js   | 14.2.3 | Framework React (App Router)       |
| React     | 18     | UI library                         |
| TypeScript| 5      | Type safety                        |
| Tailwind CSS | 3.4 | Styling utility-first             |
| Recharts  | 2.12   | Grafik pemakaian harian            |
| Google Fonts | —  | Syne + Space Mono                  |
