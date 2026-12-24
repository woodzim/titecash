// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function RoadmapMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="roadmap relative z-2 mt-60 h-[calc(var(--screen-h)*4)] l:mt-0 l:h-[calc(var(--screen-h)*3)]">
      <div className="roadmap_pin sticky top-0 flex h-(--screen-h) flex-col overflow-x-clip">
        <div className="container max-w-none roadmap_intro mb-113 flex shrink-0 flex-col items-center gap-20 text-center l:mb-60 s:mb-40 px-cont">
          <p className="roadmap_note text-note font-hand">
            Modul TiteCash
          </p>
          <h2 className="h2 roadmap_heading max-w-840 l:max-w-584">
            Lima modul, satu sistem yang saling terhubung.
          </h2>
        </div>
        <div className="roadmap_stage relative min-h-0 flex-1">
          <svg className="roadmap_ring roadmap_ring--pc" viewBox="0 0 2700 2700" fill="none" style={{ "--arc": "23.3874" }} aria-hidden="true">
            <linearGradient id="roadmap-lit-pc" gradientUnits="userSpaceOnUse" x1="1349" x2="1351" y1="0" y2="0">
              <stop offset="0" stopOpacity="0" />
              <stop offset="0.2" />
              <stop offset="0.8" />
              <stop offset="1" stopOpacity="0" />
            </linearGradient>
            <circle cx="1350" cy="1350" r="1340" stroke="currentColor" strokeWidth="20" strokeDasharray="1 10.9935" />
            <circle className="roadmap_lit" cx="1350" cy="1350" r="1340" stroke="url(#roadmap-lit-pc)" strokeWidth="20" strokeDasharray="3 8.9935" />
          </svg>
          <svg className="roadmap_ring roadmap_ring--l" viewBox="0 0 1307 1307" fill="none" style={{ "--arc": "11.2312" }} aria-hidden="true">
            <linearGradient id="roadmap-lit-l" gradientUnits="userSpaceOnUse" x1="652.5" x2="654.5" y1="0" y2="0">
              <stop offset="0" stopOpacity="0" />
              <stop offset="0.2" />
              <stop offset="0.8" />
              <stop offset="1" stopOpacity="0" />
            </linearGradient>
            <circle cx="653.5" cy="653.5" r="643.5" stroke="currentColor" strokeWidth="20" strokeDasharray="1 10.9977" />
            <circle className="roadmap_lit" cx="653.5" cy="653.5" r="643.5" stroke="url(#roadmap-lit-l)" strokeWidth="20" strokeDasharray="3 8.9977" />
          </svg>
          <svg className="roadmap_ring roadmap_ring--s" viewBox="0 0 923 923" fill="none" style={{ "--arc": "7.8802" }} aria-hidden="true">
            <linearGradient id="roadmap-lit-s" gradientUnits="userSpaceOnUse" x1="460.5" x2="462.5" y1="0" y2="0">
              <stop offset="0" stopOpacity="0" />
              <stop offset="0.2" />
              <stop offset="0.8" />
              <stop offset="1" stopOpacity="0" />
            </linearGradient>
            <circle cx="461.5" cy="461.5" r="451.5" stroke="currentColor" strokeWidth="20" strokeDasharray="1 11.0206" />
            <circle className="roadmap_lit" cx="461.5" cy="461.5" r="451.5" stroke="url(#roadmap-lit-s)" strokeWidth="20" strokeDasharray="3 9.0206" />
          </svg>
          <div className="roadmap_wheel">
            <article className="roadmap_card flex flex-col" style={{ "--i": "0" }}>
              <div className="bg-[#004aad] roadmap_top relative overflow-clip rounded-20">
                <span className="roadmap_num roadmap_num--a" data-reel="0" translate="no" inert>
                  0
                </span>
                <span className="roadmap_num roadmap_num--b" data-reel="1" translate="no" inert>
                  1
                </span>
                <span className="roadmap_loop text-white" translate="no" inert>
                  MODUL
                </span>
                <span className="text-[#004aad] roadmap_badge text-note rounded-60 bg-white px-10 font-hand" inert>
                  Tersedia
                </span>
              </div>
              <div className="rounded-20 bg-white p-40 l:p-20">
                <ul className="flex flex-col divide-y divide-black/20">
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Kas kecil per cabang dan kategori.
                    </span>
                  </li>
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Manajemen pengeluaran dengan lampiran nota.
                    </span>
                  </li>
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Approval multi-level.
                    </span>
                  </li>
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Laporan kas realtime.
                    </span>
                  </li>
                </ul>
              </div>
            </article>
            <article className="roadmap_card flex flex-col" style={{ "--i": "1" }}>
              <div className="bg-main roadmap_top relative overflow-clip rounded-20">
                <span className="roadmap_num roadmap_num--a" data-reel="0" translate="no" inert>
                  0
                </span>
                <span className="roadmap_num roadmap_num--b" data-reel="2" translate="no" inert>
                  2
                </span>
                <span className="roadmap_loop text-white" translate="no" inert>
                  MODUL
                </span>
                <span className="text-[#e08a2e] roadmap_badge text-note rounded-60 bg-white px-10 font-hand" inert>
                  Tersedia
                </span>
              </div>
              <div className="rounded-20 bg-white p-40 l:p-20">
                <ul className="flex flex-col divide-y divide-black/20">
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Gaji, tunjangan, dan potongan karyawan.
                    </span>
                  </li>
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      PPh 21 karyawan tanpa rekap ulang.
                    </span>
                  </li>
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Data karyawan terpusat.
                    </span>
                  </li>
                </ul>
              </div>
            </article>
            <article className="roadmap_card flex flex-col" style={{ "--i": "2" }}>
              <div className="bg-steel roadmap_top relative overflow-clip rounded-20">
                <span className="roadmap_num roadmap_num--a" data-reel="0" translate="no" inert>
                  0
                </span>
                <span className="roadmap_num roadmap_num--b" data-reel="3" translate="no" inert>
                  3
                </span>
                <span className="roadmap_loop text-white" translate="no" inert>
                  MODUL
                </span>
                <span className="text-[#4a72b5] roadmap_badge text-note rounded-60 bg-white px-10 font-hand" inert>
                  Tersedia
                </span>
              </div>
              <div className="rounded-20 bg-white p-40 l:p-20">
                <ul className="flex flex-col divide-y divide-black/20">
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Jurnal akuntansi terintegrasi.
                    </span>
                  </li>
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Manajemen invoice.
                    </span>
                  </li>
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Laporan keuangan.
                    </span>
                  </li>
                </ul>
              </div>
            </article>
            <article className="roadmap_card flex flex-col" style={{ "--i": "3" }}>
              <div className="bg-[#001e48] roadmap_top relative overflow-clip rounded-20">
                <span className="roadmap_num roadmap_num--a" data-reel="0" translate="no" inert>
                  0
                </span>
                <span className="roadmap_num roadmap_num--b" data-reel="4" translate="no" inert>
                  4
                </span>
                <span className="roadmap_loop text-white" translate="no" inert>
                  MODUL
                </span>
                <span className="text-[#001e48] roadmap_badge text-note rounded-60 bg-white px-10 font-hand" inert>
                  Tersedia
                </span>
              </div>
              <div className="rounded-20 bg-white p-40 l:p-20">
                <ul className="flex flex-col divide-y divide-black/20">
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Sistem perpajakan perusahaan.
                    </span>
                  </li>
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Konsultasi &amp; kepatuhan pajak.
                    </span>
                  </li>
                  <li className="roadmap_item text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                    <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                      <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                    </span>
                    <span>
                      Jasa penggajian &amp; pajak karyawan.
                    </span>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
