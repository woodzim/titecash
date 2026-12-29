// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export type FaqItem = { id: string; q: string; a: string }

/** Pertanyaan FAQ beranda (urutan tampil). Item pertama terbuka saat awal. */
export const HOME_FAQS: FaqItem[] = [
  {
    id: "about",
    q: "Apa itu TiteCash?",
    a: "TiteCash adalah platform akuntansi berbasis cloud untuk perusahaan di Indonesia. Kas kecil, pengeluaran, payroll, jurnal, invoice, dan pajak dikelola dalam satu sistem yang saling terhubung.",
  },
  {
    id: "modules",
    q: "Modul apa saja yang tersedia?",
    a: "Ada lima modul: Petty Cash, Payroll Management, Journal Accounting, Invoice Management, dan Tax System. Semuanya terhubung, jadi data tidak perlu direkap ulang secara manual.",
  },
  {
    id: "price",
    q: "Berapa biaya TiteCash?",
    a: "Paket Starter gratis untuk UMKM yang baru merintis. Paket berbayar mulai Rp149.000 per bulan (Growth), Rp299.000 (Business Pro), dan Rp799.000 (Enterprise). Bayar tahunan untuk hemat sekitar 17%. Tanpa biaya tersembunyi.",
  },
  {
    id: "security",
    q: "Apakah data keuangan perusahaan saya aman?",
    a: "Ya. TiteCash memakai enkripsi data tingkat tinggi dan backup otomatis. Paket berbayar juga mencatat log audit keamanan, jadi setiap perubahan data bisa ditelusuri.",
  },
  {
    id: "mobile",
    q: "Bisakah TiteCash diakses dari smartphone?",
    a: "Bisa. TiteCash berbasis cloud, sehingga Anda bisa memantau keuangan kapan saja melalui desktop maupun smartphone.",
  },
  {
    id: "branches",
    q: "Apakah cocok untuk perusahaan multi-cabang?",
    a: "Cocok. Business Pro mendukung hingga 3 perusahaan, dan Enterprise tanpa batas untuk korporasi multi-cabang. Untuk kebutuhan khusus, tim sales kami siap merancang penawaran kustom.",
  },
  {
    id: "tax",
    q: "Apakah ada layanan konsultasi pajak?",
    a: "Ada. Selain platform, TiteCash menyediakan layanan konsultasi: jasa penggajian & pajak karyawan, perpajakan umum, kepatuhan pajak, sengketa pajak, hingga penilaian risiko pajak.",
  },
]

function jsonLd(items: FaqItem[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }).replace(/</g, "\\u003c")
}

export type FaqProps = {
  /** id section (anchor). */
  id?: string
  note?: string
  heading?: string
  items?: FaqItem[]
}

export function FaqMarkup({
  ref,
  id = "faq",
  note = "FAQ",
  heading = "Pertanyaan umum, jawaban yang jelas.",
  items = HOME_FAQS,
}: FaqProps & { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} id={id} className="faq relative z-2 py-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(items) }} />
      <div className="container max-w-none px-cont">
        <div className="grid grid-cols-2 gap-20 l:flex l:flex-col l:gap-0">
          <div className="faq_intro flex flex-col gap-16 pc:sticky pc:self-start l:mb-100 s:mb-50 s:gap-20">
            <p className="faq_note text-note font-hand">
              {note}
            </p>
            <h2 className="h2 faq_heading max-w-560 s:max-w-329">
              {heading}
            </h2>
          </div>
          <div className="faq_list flex flex-col">
            {items.map(({ id: fid, q, a }, i) => {
              const open = i === 0
              return (
                <div key={fid} id={`faq-${fid}`} className={`faq_item border-b border-black/20 py-24 l:py-20${open ? " is-open" : ""}`}>
                  <div className="faq_aside relative pr-60 s:pr-56" data-track={`faq-${fid}`}>
                    <h3 className="h3 faq_question">
                      {q}
                    </h3>
                    <button type="button" className="faq_toggle absolute top-0 right-0 size-36 s:size-28" aria-expanded={open} aria-controls={`faq-${fid}-answer`} aria-label={q} />
                  </div>
                  <div className="faq_body" id={`faq-${fid}-answer`} role="region" aria-label={q} inert={!open}>
                    <div className="faq_body-inner">
                      <p className="faq_answer max-w-720 pt-16 pr-60 l:pr-0">
                        {a}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
