# TiteCash — landing page (front-end)

Landing page TiteCash (platform manajemen kas kecil & keuangan perusahaan). Copy, warna, logo, dan data
contoh mengikuti brand TiteCash (https://titecash.com/). Masih versi pengembangan: `robots: noindex`
aktif di `src/app/layout.tsx`.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Sebelum dipublikasikan

- **Testimoni** di `src/components/sections/testimonials/markup.tsx` masih **contoh dengan nama fiktif**.
  Ganti dengan testimoni asli pelanggan (beserta izin dan fotonya) sebelum live.
- **Foto orang** (testimoni, latar bagian distraction, foto di mockup) masih placeholder netral.
- **Angka di mockup UI** (nominal, nama cabang, nomor transaksi) hanya ilustrasi.
- **Link CTA** sebagian masih `#`. Arahkan ke halaman daftar/konsultasi yang sebenarnya.
- Hapus `robots: { index: false, follow: false }` di `src/app/layout.tsx` bila sudah siap diindeks.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- GSAP 3 (ScrollTrigger, SplitText, CustomEase, DrawSVG) untuk animasi
- Lenis untuk smooth scroll
- OGL untuk efek WebGL (grid, footer, kertas di pricing)

## Brand

- Logo: `public/brand/` (wordmark berwarna/putih/hitam dan ikon SVG).
- Warna: biru `#004AAD`, navy `#001E48`, biru muda `#D6E3F7`, oranye `#FDAC58` (token di `src/app/globals.css`).
- Font: Figtree (Google Fonts), dengan Caveat untuk tulisan tangan dan Geist Mono untuk angka.

## Struktur

```
src/
├─ app/
│  ├─ layout.tsx            # font, metadata, kelas awal <html>
│  ├─ page.tsx              # merangkai semua bagian
│  └─ globals.css           # token Tailwind (spacing fluid 1920px, warna, varian l:/s:/pc:)
├─ components/
│  ├─ runtime/              # setup Lenis + GSAP, perilaku tombol global
│  └─ sections/<bagian>/
│     ├─ markup.tsx         # markup bagian (JSX)
│     └─ index.tsx          # komponen client + animasi bagian
├─ lib/
│  ├─ gsap.ts               # registrasi plugin GSAP
│  ├─ app.ts                # event bus (revealed, loaded, resize, …) + instance Lenis
│  └─ lottie.ts             # helper Lottie
└─ styles/
   ├─ base.css              # tipografi, tombol, grid, nav, loader, cookies
   └─ sections/*.css        # gaya per bagian
```

### Sistem ukuran

Semua ukuran memakai unit fluid: 1 unit spacing = lebar layar / 1920 (tablet: /768, ponsel: /375).
Jadi `pt-120` berarti 120px di layar 1920px dan mengecil proporsional. Breakpoint: `l:` untuk <= 1023px,
`s:` untuk <= 479px, `pc:` untuk >= 1024px.
