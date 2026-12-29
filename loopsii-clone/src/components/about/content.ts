import type { FaqItem } from "@/components/sections/faq/markup"

/** Isi halaman Tentang (sumber: titecash.com/about). */

export const CONSULT_URL =
  "https://wa.me/6282255387757?text=" + encodeURIComponent("Halo TiteCash, saya ingin konsultasi kebutuhan sistem keuangan perusahaan.")

export const ABOUT_FAQS: FaqItem[] = [
  {
    id: "fit",
    q: "Jenis usaha apa yang cocok menggunakan TiteCash?",
    a: "TiteCash cocok untuk berbagai skala bisnis, mulai dari UMKM, perusahaan menengah, hingga enterprise yang membutuhkan sistem keuangan yang stabil, terstruktur, dan terintegrasi.",
  },
  {
    id: "all-modules",
    q: "Apakah semua modul harus digunakan sekaligus?",
    a: "Tidak. TiteCash menggunakan sistem berlangganan yang fleksibel. Perusahaan dapat memilih modul sesuai kebutuhan bisnis dan menyesuaikannya kapan saja.",
  },
  {
    id: "subscribe",
    q: "Bagaimana cara berlangganan TiteCash?",
    a: "TiteCash ditawarkan melalui sistem berlangganan (subscription) yang dapat diakses melalui website resmi TiteCash. Paket langganan dapat disesuaikan dengan modul yang dibutuhkan perusahaan.",
  },
  {
    id: "modules",
    q: "Modul apa saja yang tersedia di TiteCash?",
    a: "TiteCash menyediakan beberapa modul utama, yaitu Payroll Management, Journal Accounting, Invoice Management, Petty Cash, dan Tax System. Setiap modul saling terintegrasi untuk mendukung pengelolaan keuangan yang menyeluruh.",
  },
  {
    id: "onboarding",
    q: "Bagaimana proses onboarding TiteCash?",
    a: "Proses onboarding meliputi konsultasi awal kebutuhan perusahaan, rekomendasi modul sesuai proses bisnis, demo sistem, registrasi dan aktivasi akun, training penggunaan sistem, serta pendampingan implementasi hingga siap digunakan secara mandiri.",
  },
]

export const DIVISIONS = [
  {
    name: "Finance",
    body: "Memantau arus kas, saldo kas kecil, dan pengajuan dana secara realtime.",
    tone: "bg-brand text-white",
    icon: "wallet",
  },
  {
    name: "Accounting",
    body: "Mengelola transaksi, jurnal, invoice, dan laporan keuangan dengan cepat dan akurat.",
    tone: "bg-main",
    icon: "ledger",
  },
  {
    name: "HRD",
    body: "Memproses gaji, tunjangan, serta pemotongan pajak karyawan tanpa rekap ulang.",
    tone: "bg-sky",
    icon: "people",
  },
  {
    name: "Tax Department",
    body: "Mengelola perhitungan dan pencatatan pajak perusahaan dalam satu sistem.",
    tone: "bg-black text-white",
    icon: "percent",
  },
] as const

export const POINTS = [
  "Berbasis cloud, dapat diakses kapan saja dan di mana saja.",
  "Keamanan data terjamin dengan sistem enkripsi yang andal.",
  "Sistem terintegrasi antar divisi untuk efisiensi operasional.",
  "Laporan dan analitik keuangan disajikan secara realtime.",
]

export const STEPS = [
  { title: "Konsultasi awal", body: "Kami mempelajari kebutuhan dan alur keuangan perusahaan Anda." },
  { title: "Rekomendasi modul", body: "Modul dipilih sesuai proses bisnis yang berjalan di perusahaan." },
  { title: "Demo sistem", body: "Tim Anda melihat langsung cara kerja TiteCash sebelum memulai." },
  { title: "Registrasi & aktivasi", body: "Akun perusahaan didaftarkan dan diaktifkan." },
  { title: "Training penggunaan", body: "Tim dilatih menggunakan sistem untuk pekerjaan sehari-hari." },
  { title: "Pendampingan implementasi", body: "Kami mendampingi hingga sistem siap digunakan secara mandiri." },
]
