import type { Metadata, Viewport } from "next"
import { Caveat, Figtree, Geist_Mono } from "next/font/google"
import "./globals.css"

// Font brand TiteCash (sama dengan titecash.com).
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] })
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TiteCash — Platform Manajemen Kas Kecil & Keuangan Perusahaan",
  description:
    "Kelola transaksi kas kecil, pengajuan reimbursement, jurnal akuntansi, dan laporan keuangan perusahaan secara efisien, presisi, dan transparan.",
  // Masih versi pengembangan: jangan diindeks mesin pencari sampai siap dipublikasikan.
  robots: { index: false, follow: false },
  icons: { icon: "/brand/titecash-icon.svg" },
}

export const viewport: Viewport = {
  width: "device-width",
  themeColor: "#004aad",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scrollbar=""
      className={`is-loading ${figtree.variable} ${caveat.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
