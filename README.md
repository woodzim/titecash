# TiteCash

Aplikasi pencatatan arus kas berbasis Next.js.

## Stack

| Bagian | Library |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Tampilan | Tailwind CSS 4, shadcn/ui (Radix UI, preset Nova) |
| Ikon | Lucide, Tabler, Iconify |
| Data & form | SWR, react-hook-form + Zod, TanStack Table v9 |
| Lainnya | ApexCharts, CKEditor 5, pdf-lib, framer-motion |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm run lint
```

## Struktur

```
src/
├─ app/
│  ├─ (dashboard)/          # halaman dengan sidebar
│  │  ├─ page.tsx           # Dashboard: kartu ringkasan, grafik, transaksi terbaru
│  │  ├─ transaksi/         # Tabel transaksi, form tambah, ekspor PDF
│  │  └─ catatan/           # CKEditor + unduh PDF
│  └─ api/transactions/     # API contoh (GET, POST), data di memori
├─ components/
│  ├─ ui/                   # komponen shadcn/ui (tambah: npx shadcn@latest add <nama>)
│  ├─ charts/               # wrapper ApexCharts + palet warna
│  ├─ editor/               # wrapper CKEditor (client-only)
│  ├─ transactions/         # tabel TanStack, form react-hook-form
│  └─ layout/               # sidebar, header, toggle tema
├─ hooks/use-transactions.ts  # hook SWR
└─ lib/
   ├─ schemas/              # skema Zod (dipakai form dan API)
   ├─ data/                 # penyimpanan contoh, ganti dengan database
   ├─ pdf.ts                # pembuatan PDF dengan pdf-lib
   └─ format.ts             # format Rupiah & tanggal
```

## Catatan

- **Data masih contoh.** `src/lib/data/transactions.ts` menyimpan data di memori, jadi data
  kembali ke awal setiap server restart. Ganti dengan database sungguhan.
- **Cache Components aktif** (`cacheComponents: true` di `next.config.ts`). Route handler yang
  datanya berubah harus memanggil `await connection()` agar tidak di-prerender saat build.
- **TanStack Table v9** memakai API baru (`useTable`, `tableFeatures`, `table.FlexRender`),
  berbeda dari v8. Panduannya ada di `node_modules/@tanstack/react-table/skills/`.
- **ApexCharts dan CKEditor** hanya dirender di browser (`next/dynamic` dengan `ssr: false`).
- **CKEditor** memakai `licenseKey: "GPL"`. Untuk pemakaian komersial tertutup, ganti dengan kunci
  lisensi komersial.
- **Ikon Iconify** dimuat dari API Iconify saat runtime (butuh internet).
