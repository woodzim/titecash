// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function HighlightsMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="highlights relative z-2 py-section s:pt-40">
      <div className="container max-w-none px-cont">
        <h2 className="h2 highlights_title mx-auto mb-80 max-w-740 text-center pc:relative pc:z-10">
          Semua urusan keuangan Anda, tertangani
        </h2>
        <div className="highlights_cards mx-auto flex max-w-1530 flex-col gap-30">
          <article className="highlights_card relative flex min-h-590 origin-top items-center gap-120 overflow-clip rounded-60 bg-white pl-80 shadow-[0_4px_45px_rgba(0,0,0,0.05)] l:min-h-0 l:flex-col l:gap-0 l:rounded-30 l:p-0 s:rounded-20" style={{ "--i": "0" }}>
            <div className="highlights_text flex flex-1 flex-col justify-between self-stretch py-64 l:w-full l:gap-40 l:p-40 s:gap-20 s:p-20">
              <div className="flex flex-col gap-16 l:gap-10">
                <div className="flex flex-col gap-20 l:flex-row l:items-baseline s:flex-col s:items-start s:gap-8">
                  <p className="highlights_step font-hand">
                    1
                    <span className="highlights_step-total">
                      /6
                    </span>
                  </p>
                  <h3 className="highlights_card-title">
                    Pantau posisi kas setiap saat
                  </h3>
                </div>
                <p className="text-lead-semi l:max-w-490">
                  Lihat dana yang terpakai, menunggu approval, dan sisa saldo terhadap anggaran bulanan.
                </p>
              </div>
              <ul className="highlights_points flex flex-col divide-y divide-black/20">
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Saldo kas kecil
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Anggaran bulanan
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Analitik realtime
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Pengeluaran per kategori
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-steel highlights_media flex w-755 shrink-0 items-center justify-center self-stretch overflow-clip rounded-r-60 l:w-full l:self-auto l:rounded-r-none l:rounded-b-30 l:py-40 s:rounded-b-20 s:p-20" translate="no">
              <div inert className="feature-visual income-gauge relative h-470 w-635 shrink-0 overflow-clip rounded-20 bg-grey" data-goal="10000">
                <p className="absolute left-40 top-40 w-170 visual-title text-black opacity-50">
                  Pengeluaran bulan ini
                </p>
                <div className="absolute left-80 top-125 h-237 w-475 overflow-clip">
                  <svg viewBox="0 0 475 475" fill="none" overflow="visible" className="absolute left-0 top-0 h-475 w-475">
                    <path d="M 29.6875 237.5 A 207.8125 207.8125 0 0 1 445.3125 237.5" className="stroke-[#e2e2e2]" strokeWidth="59.375" />
                    <path d="M 29.6875 237.5 A 207.8125 207.8125 0 0 1 445.3125 237.5" className="income-gauge_seg stroke-main" strokeWidth="59.375" pathLength="10000" strokeDasharray="3800 10000" strokeDashoffset="0" data-key="paid" data-value="3800" />
                    <path d="M 29.6875 237.5 A 207.8125 207.8125 0 0 1 445.3125 237.5" className="income-gauge_seg stroke-steel" strokeWidth="59.375" pathLength="10000" strokeDasharray="2000 10000" strokeDashoffset="-3800" data-key="invoiced" data-value="2000" />
                    <path d="M 29.6875 237.5 A 207.8125 207.8125 0 0 1 445.3125 237.5" className="income-gauge_seg stroke-sky" strokeWidth="59.375" pathLength="10000" strokeDasharray="1300 10000" strokeDashoffset="-5800" data-key="unbilled" data-value="1300" />
                    <path d="M 29.6875 237.5 A 207.8125 207.8125 0 0 1 445.3125 237.5" className="income-gauge_seg stroke-[#d2d2d2]" strokeWidth="59.375" pathLength="10000" strokeDasharray="1150 10000" strokeDashoffset="-7100" data-key="inconv" data-value="1150" />
                    <line className="income-gauge_needle" x1="237.5" y1="237.5" x2="515.5" y2="237.5" stroke="#b4b4b4" strokeDasharray="2 2" transform="rotate(-52.2 237.5 237.5)" />
                  </svg>
                  <div className="absolute left-163 top-120 h-75 w-149 bg-grey">
                    <div className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-end bg-grey">
                      <div className="relative flex items-center justify-center gap-10 text-center leading-none text-[#0b2150]">
                        <p className="income-gauge_counter ui-52 font-bold tabular-nums">
                          7,1
                        </p>
                        <p className="absolute left-full top-17 ml-6 ui-32 font-bold">
                          jt
                        </p>
                      </div>
                      <div className="flex items-center justify-center rounded-5 bg-[#e4e4e4] px-4 py-2">
                        <p className="whitespace-nowrap text-right ui-10 leading-1 text-[#6b6b66]">
                          <span className="income-gauge_percent font-bold tabular-nums">
                            71%
                          </span>
                          {" dari "}
                          <span className="font-bold">
                            Rp10 jt
                          </span>
                          {" anggaran"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute left-40 top-383 flex w-555 flex-wrap items-start justify-between gap-y-8 overflow-clip rounded-10 bg-white p-15">
                  <div className="flex shrink-0 items-center gap-6 overflow-clip income-gauge_chip transition-opacity duration-300">
                    <div className="size-11 shrink-0 rounded-3 bg-main" />
                    <p className="whitespace-nowrap text-center ui-13 leading-1 text-[#6b6b66]">
                      {"Terpakai "}
                      <span className="income-gauge_value tabular-nums" data-key="paid">
                        Rp3,8 jt
                      </span>
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-6 overflow-clip income-gauge_chip transition-opacity duration-300">
                    <div className="size-11 shrink-0 rounded-3 bg-steel" />
                    <p className="whitespace-nowrap text-center ui-13 leading-1 text-[#6b6b66]">
                      {"Disetujui "}
                      <span className="income-gauge_value tabular-nums" data-key="invoiced">
                        Rp2,0 jt
                      </span>
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-6 overflow-clip income-gauge_chip transition-opacity duration-300">
                    <div className="size-11 shrink-0 rounded-3 bg-sky" />
                    <p className="whitespace-nowrap text-center ui-13 leading-1 text-[#6b6b66]">
                      {"Menunggu "}
                      <span className="income-gauge_value tabular-nums" data-key="unbilled">
                        Rp1,3 jt
                      </span>
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-6 overflow-clip income-gauge_chip transition-opacity duration-300">
                    <div className="size-11 shrink-0 rounded-3 bg-[#d2d2d2]" />
                    <p className="whitespace-nowrap text-center ui-13 leading-1 text-[#6b6b66]">
                      {"Diajukan "}
                      <span className="income-gauge_value tabular-nums" data-key="inconv">
                        Rp1,15 jt
                      </span>
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-6 overflow-clip">
                    <div className="size-11 shrink-0 rounded-3 bg-[#e2e2e2] border-1 border-[#e3e0d9]" />
                    <p className="whitespace-nowrap text-center ui-13 leading-1 text-[#6b6b66]">
                      {"Sisa "}
                      <span className="income-gauge_value tabular-nums" data-key="gap">
                        Rp1,75 jt
                      </span>
                    </p>
                  </div>
                </div>
                <img src="/highlights/line-dash-h.svg" alt="" className="absolute left-40 top-362 h-1 w-555" />
                <div className="absolute left-1/2 top-359 size-6 -translate-x-1/2 rounded-full bg-[#b4b4b4]" />
              </div>
            </div>
            <div className="highlights_trame pointer-events-none absolute inset-0 rounded-60 bg-black opacity-0 l:rounded-30 s:rounded-20" />
          </article>
          <article className="highlights_card relative flex min-h-590 origin-top items-center gap-120 overflow-clip rounded-60 bg-white pl-80 shadow-[0_4px_45px_rgba(0,0,0,0.05)] l:min-h-0 l:flex-col l:gap-0 l:rounded-30 l:p-0 s:rounded-20" style={{ "--i": "1" }}>
            <div className="highlights_text flex flex-1 flex-col justify-between self-stretch py-64 l:w-full l:gap-40 l:p-40 s:gap-20 s:p-20">
              <div className="flex flex-col gap-16 l:gap-10">
                <div className="flex flex-col gap-20 l:flex-row l:items-baseline s:flex-col s:items-start s:gap-8">
                  <p className="highlights_step font-hand">
                    2
                    <span className="highlights_step-total">
                      /6
                    </span>
                  </p>
                  <h3 className="highlights_card-title">
                    Approval tanpa kejar-kejaran
                  </h3>
                </div>
                <p className="text-lead-semi l:max-w-490">
                  Satu tempat untuk mengajukan, meninjau, dan menyetujui pengeluaran secara berjenjang.
                </p>
              </div>
              <ul className="highlights_points flex flex-col divide-y divide-black/20">
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Approval multi-level
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Lampiran nota
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Catatan &amp; revisi
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Status pengajuan
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-main highlights_media flex w-755 shrink-0 items-center justify-center self-stretch overflow-clip rounded-r-60 l:w-full l:self-auto l:rounded-r-none l:rounded-b-30 l:py-40 s:rounded-b-20 s:p-20" translate="no">
              <div inert className="feature-visual chapters relative h-470 w-635 shrink-0 overflow-clip rounded-20 bg-grey">
                <p className="absolute left-40 top-40 whitespace-nowrap visual-title text-black opacity-50">
                  Alur approval
                </p>
                <div className="absolute left-40 top-111 flex h-319 w-555 items-start gap-5">
                  <div className="chapters_column flex h-full min-w-px flex-1 flex-col items-start gap-20 rounded-15 border-0.5 border-[rgba(0,0,0,0.1)] bg-[rgba(0,0,0,0.02)] p-5">
                    <div className="flex w-full flex-col items-start justify-center rounded-10 p-15 bg-steel">
                      <p className="whitespace-nowrap ui-12 font-medium leading-none text-[#0b2150]">
                        Draft
                      </p>
                    </div>
                    <div className="flex w-full flex-col items-start gap-5">
                      <div className="chapters_card relative flex w-full flex-col justify-center rounded-10 bg-white p-15">
                        <div className="flex w-full flex-col items-start gap-20">
                          <div className="h-5 w-full bg-[#d9d9d9]" />
                          <div className="flex items-center justify-center rounded-7 px-4 py-2 bg-[rgba(255,110,110,0.5)]">
                            <p className="whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                              Mendesak
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="chapters_card relative flex w-full flex-col justify-center rounded-10 bg-white p-15">
                        <div className="flex w-full flex-col items-start gap-20">
                          <div className="h-5 w-full bg-[#d9d9d9]" />
                          <div className="flex items-center justify-center rounded-7 px-4 py-2 bg-[#d9d9d9] chapters_tag">
                            <p className="whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                              Rendah
                            </p>
                          </div>
                        </div>
                        <div className="chapters_dropdown absolute left-15 top-56 flex w-56 flex-col items-start gap-3 rounded-3 border-0.5 border-[rgba(0,0,0,0.3)] bg-white p-5 shadow-[0_4px_7px_rgba(0,0,0,0.1)]">
                          <p className="chapters_option whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                            Rendah
                          </p>
                          <p className="chapters_option whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                            Normal
                          </p>
                          <p className="chapters_option whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                            Sedang
                          </p>
                          <p className="chapters_option whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                            Tinggi
                          </p>
                          <p className="chapters_option whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                            Mendesak
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="chapters_column flex h-full min-w-px flex-1 flex-col items-start gap-20 rounded-15 border-0.5 border-[rgba(0,0,0,0.1)] bg-[rgba(0,0,0,0.02)] p-5">
                    <div className="flex w-full flex-col items-start justify-center rounded-10 p-15 bg-coral">
                      <p className="whitespace-nowrap ui-12 font-medium leading-none text-[#0b2150]">
                        Diajukan
                      </p>
                    </div>
                    <div className="flex w-full flex-col items-start gap-5">
                      <div className="chapters_card relative flex w-full flex-col justify-center rounded-10 bg-white p-15">
                        <div className="flex w-full flex-col items-start gap-20">
                          <div className="h-5 w-full bg-[#d9d9d9]" />
                          <div className="flex items-center justify-center rounded-7 px-4 py-2 bg-[rgba(157,184,227,0.5)]">
                            <p className="whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                              Normal
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="chapters_column flex h-full min-w-px flex-1 flex-col items-start gap-20 rounded-15 border-0.5 border-[rgba(0,0,0,0.1)] bg-[rgba(0,0,0,0.02)] p-5">
                    <div className="flex w-full flex-col items-start justify-center rounded-10 p-15 bg-main">
                      <p className="whitespace-nowrap ui-12 font-medium leading-none text-[#0b2150]">
                        Ditinjau atasan
                      </p>
                    </div>
                    <div className="flex w-full flex-col items-start gap-5">
                      <div className="chapters_card relative flex w-full flex-col justify-center rounded-10 bg-white p-15">
                        <div className="flex w-full flex-col items-start gap-20">
                          <div className="h-5 w-full bg-[#d9d9d9]" />
                          <div className="flex items-center justify-center rounded-7 px-4 py-2 bg-[rgba(255,110,110,0.5)]">
                            <p className="whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                              Mendesak
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="chapters_card relative flex w-full flex-col justify-center rounded-10 bg-white p-15">
                        <div className="flex w-full flex-col items-start gap-20">
                          <div className="h-5 w-full bg-[#d9d9d9]" />
                          <div className="flex items-center justify-center rounded-7 px-4 py-2 bg-[rgba(157,184,227,0.5)]">
                            <p className="whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                              Sedang
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="chapters_column flex h-full min-w-px flex-1 flex-col items-start gap-20 rounded-15 border-0.5 border-[rgba(0,0,0,0.1)] bg-[rgba(0,0,0,0.02)] p-5">
                    <div className="flex w-full flex-col items-start justify-center rounded-10 p-15 bg-sage">
                      <p className="whitespace-nowrap ui-12 font-medium leading-none text-[#0b2150]">
                        Disetujui
                      </p>
                    </div>
                    <div className="flex w-full flex-col items-start gap-5">
                      <div className="chapters_card relative flex w-full flex-col justify-center rounded-10 bg-white p-15">
                        <div className="flex w-full flex-col items-start gap-20">
                          <div className="h-5 w-full bg-[#d9d9d9]" />
                          <div className="flex items-center justify-center rounded-7 px-4 py-2 bg-[rgba(255,110,110,0.5)]">
                            <p className="whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                              Mendesak
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="unit-pos chapters_drag flex w-125 flex-col items-start justify-center rounded-10 border-1 border-[#ff6e6e] bg-white p-15 shadow-[0_4px_12px_rgba(0,0,0,0.05)]" style={{ "--x": "248", "--y": "339" }}>
                  <div className="flex w-full flex-col items-start gap-20">
                    <div className="h-5 w-full bg-[#d9d9d9]" />
                    <div className="chapters_drag-tag flex items-center justify-center rounded-7 px-4 py-2 bg-[rgba(255,110,110,0.5)]">
                      <p className="whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                        Mendesak
                      </p>
                    </div>
                  </div>
                  <div className="chapters_comment absolute bottom-15 right-15 flex items-center gap-3 rounded-7 bg-[#f0f0f0] px-4 py-2 opacity-0">
                    <img src="/highlights/icon-message.svg" alt="" className="h-8 w-8" />
                    <p className="whitespace-nowrap ui-8 leading-1.1 text-[rgba(0,0,0,0.4)]">
                      1
                    </p>
                  </div>
                </div>
                <div className="unit-pos chapters_client" style={{ "--x": "79", "--y": "304" }}>
                  <img src="/highlights/cursor-arrow.svg" alt="" className="block h-14 w-13" />
                  <div className="absolute flex h-23 items-start rounded-14 rounded-tl-1 border-1 border-[#6f6f6f] bg-black py-5 pl-9 pr-12 ui-9 font-medium leading-1.5 text-white left-10 top-12">
                    Atasan
                  </div>
                </div>
                <div className="unit-pos chapters_you" style={{ "--x": "358", "--y": "387" }}>
                  <img src="/highlights/cursor-hand.svg" alt="" className="block h-9 w-8" />
                  <div className="absolute flex h-23 items-start rounded-14 rounded-tl-1 border-1 border-[#6f6f6f] bg-black py-5 pl-9 pr-12 ui-9 font-medium leading-1.5 text-white left-8 top-11">
                    Anda
                  </div>
                </div>
              </div>
            </div>
            <div className="highlights_trame pointer-events-none absolute inset-0 rounded-60 bg-black opacity-0 l:rounded-30 s:rounded-20" />
          </article>
          <article className="highlights_card relative flex min-h-590 origin-top items-center gap-120 overflow-clip rounded-60 bg-white pl-80 shadow-[0_4px_45px_rgba(0,0,0,0.05)] l:min-h-0 l:flex-col l:gap-0 l:rounded-30 l:p-0 s:rounded-20" style={{ "--i": "2" }}>
            <div className="highlights_text flex flex-1 flex-col justify-between self-stretch py-64 l:w-full l:gap-40 l:p-40 s:gap-20 s:p-20">
              <div className="flex flex-col gap-16 l:gap-10">
                <div className="flex flex-col gap-20 l:flex-row l:items-baseline s:flex-col s:items-start s:gap-8">
                  <p className="highlights_step font-hand">
                    3
                    <span className="highlights_step-total">
                      /6
                    </span>
                  </p>
                  <h3 className="highlights_card-title">
                    Gaji beres tanpa rekap ulang
                  </h3>
                </div>
                <p className="text-lead-semi l:max-w-490">
                  Proses gaji, tunjangan, dan potongan pajak karyawan dari data yang sama, setiap periode.
                </p>
              </div>
              <ul className="highlights_points flex flex-col divide-y divide-black/20">
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Jadwal penggajian
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Tunjangan &amp; potongan
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    PPh 21 karyawan
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Data karyawan
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-coral highlights_media flex w-755 shrink-0 items-center justify-center self-stretch overflow-clip rounded-r-60 l:w-full l:self-auto l:rounded-r-none l:rounded-b-30 l:py-40 s:rounded-b-20 s:p-20" translate="no">
              <div inert className="feature-visual timeline relative h-470 w-635 shrink-0 overflow-clip rounded-20 bg-grey">
                <div className="absolute left-40 top-40 whitespace-nowrap visual-title text-black opacity-50">
                  <p>
                    Jadwal
                  </p>
                  <p>
                    payroll
                  </p>
                </div>
                <div className="timeline_hatch unit-pos unit-w h-200 overflow-clip" style={{ "--x": "399", "--y": "148", "--w": "184" }}>
                  <img src="/highlights/hatch.svg" alt="" className="absolute right-0 top-0 h-200 w-184 max-w-none" />
                </div>
                <div className="absolute left-420 top-67 flex w-72 flex-col items-start gap-5 ui-12 leading-none">
                  <p className="w-full font-medium text-[#0b2150]">
                    Aktif
                  </p>
                  <p className="w-full whitespace-nowrap text-black">
                    <span className="timeline_free tabular-nums">
                      48
                    </span>
                    {" karyawan"}
                  </p>
                </div>
                <p className="absolute left-420 top-111 whitespace-nowrap ui-12 font-medium leading-none text-[#0b2150]">
                  {"Gajian "}
                  <span className="timeline_start">
                    25 Sep
                  </span>
                </p>
                <div className="timeline_world absolute left-40 top-40 h-390 w-555" style={{ "--shift": "0" }}>
                  <div className="timeline_bar unit-pos unit-w flex h-56 items-center overflow-clip rounded-full px-24 bg-main" style={{ "--x": "10", "--y": "112", "--w": "346" }} data-x="10" data-w="346" data-lane="0">
                    <p className="whitespace-nowrap ui-16 font-medium leading-none text-[#0b2150]">
                      Payroll · Juli
                    </p>
                    <span className="timeline_check absolute right-16 top-20 flex size-16 items-center justify-center rounded-full bg-[rgba(0,0,0,0.12)] ui-10 leading-none text-[#0b2150] opacity-0">
                      ✓
                    </span>
                  </div>
                  <div className="timeline_bar unit-pos unit-w flex h-56 items-center overflow-clip rounded-full px-24 bg-steel" style={{ "--x": "156", "--y": "180", "--w": "387" }} data-x="156" data-w="387" data-lane="1">
                    <p className="whitespace-nowrap ui-16 font-medium leading-none text-[#0b2150]">
                      Payroll · Agustus
                    </p>
                    <span className="timeline_check absolute right-16 top-20 flex size-16 items-center justify-center rounded-full bg-[rgba(0,0,0,0.12)] ui-10 leading-none text-[#0b2150] opacity-0">
                      ✓
                    </span>
                  </div>
                  <div className="timeline_bar unit-pos unit-w flex h-56 items-center overflow-clip rounded-full px-24 bg-sage" style={{ "--x": "74", "--y": "248", "--w": "279" }} data-x="74" data-w="279" data-lane="2">
                    <p className="whitespace-nowrap ui-16 font-medium leading-none text-[#0b2150]">
                      THR
                    </p>
                    <span className="timeline_check absolute right-16 top-20 flex size-16 items-center justify-center rounded-full bg-[rgba(0,0,0,0.12)] ui-10 leading-none text-[#0b2150] opacity-0">
                      ✓
                    </span>
                  </div>
                  <div className="timeline_month unit-pos flex -translate-x-1/2 flex-col items-center" style={{ "--x": "10", "--y": "82" }} data-x="10">
                    <div className="timeline_month-line flex h-281 w-0 items-center justify-center">
                      <img src="/highlights/line-dash-v.svg" alt="" className="h-1 w-281 max-w-none shrink-0 rotate-90" />
                    </div>
                    <p className="mt-7 whitespace-nowrap ui-15 leading-1 text-[#6b6b66]">
                      Jul
                    </p>
                  </div>
                  <div className="timeline_month unit-pos flex -translate-x-1/2 flex-col items-center" style={{ "--x": "187.5", "--y": "82" }} data-x="187.5">
                    <div className="timeline_month-line flex h-281 w-0 items-center justify-center">
                      <img src="/highlights/line-dash-v.svg" alt="" className="h-1 w-281 max-w-none shrink-0 rotate-90" />
                    </div>
                    <p className="mt-7 whitespace-nowrap ui-15 leading-1 text-[#6b6b66]">
                      Agu
                    </p>
                  </div>
                  <div className="timeline_month unit-pos flex -translate-x-1/2 flex-col items-center" style={{ "--x": "365", "--y": "82" }} data-x="365">
                    <div className="timeline_month-line flex h-281 w-0 items-center justify-center opacity-0">
                      <img src="/highlights/line-dash-v.svg" alt="" className="h-1 w-281 max-w-none shrink-0 rotate-90" />
                    </div>
                    <p className="mt-7 whitespace-nowrap ui-15 leading-1 font-semibold text-[#0b2150]">
                      Sep
                    </p>
                  </div>
                  <div className="timeline_month unit-pos flex -translate-x-1/2 flex-col items-center" style={{ "--x": "542.5", "--y": "82" }} data-x="542.5">
                    <div className="timeline_month-line flex h-281 w-0 items-center justify-center">
                      <img src="/highlights/line-dash-v.svg" alt="" className="h-1 w-281 max-w-none shrink-0 rotate-90" />
                    </div>
                    <p className="mt-7 whitespace-nowrap ui-15 leading-1 text-[#6b6b66]">
                      Okt
                    </p>
                  </div>
                  <div className="timeline_month unit-pos flex -translate-x-1/2 flex-col items-center" style={{ "--x": "720", "--y": "82" }} data-x="720">
                    <div className="timeline_month-line flex h-281 w-0 items-center justify-center">
                      <img src="/highlights/line-dash-v.svg" alt="" className="h-1 w-281 max-w-none shrink-0 rotate-90" />
                    </div>
                    <p className="mt-7 whitespace-nowrap ui-15 leading-1 text-[#6b6b66]">
                      Nov
                    </p>
                  </div>
                </div>
                <div className="absolute left-397 top-40 flex h-363 w-0 items-center justify-center">
                  <img src="/highlights/line-today.svg" alt="" className="h-2 w-363 max-w-none shrink-0 rotate-90" />
                </div>
                <div className="absolute left-394 top-40 size-8 bg-black s:size-6" />
                <img src="/highlights/line-dash-h.svg" alt="" className="absolute left-40 top-403 h-1 w-555" />
                <div className="timeline_you unit-pos opacity-0" style={{ "--x": "300", "--y": "380" }}>
                  <img src="/highlights/cursor-hand.svg" alt="" className="block h-9 w-8" />
                  <div className="absolute flex h-23 items-start rounded-14 rounded-tl-1 border-1 border-[#6f6f6f] bg-black py-5 pl-9 pr-12 ui-9 font-medium leading-1.5 text-white left-8 top-11">
                    Anda
                  </div>
                </div>
              </div>
            </div>
            <div className="highlights_trame pointer-events-none absolute inset-0 rounded-60 bg-black opacity-0 l:rounded-30 s:rounded-20" />
          </article>
          <article className="highlights_card relative flex min-h-590 origin-top items-center gap-120 overflow-clip rounded-60 bg-white pl-80 shadow-[0_4px_45px_rgba(0,0,0,0.05)] l:min-h-0 l:flex-col l:gap-0 l:rounded-30 l:p-0 s:rounded-20" style={{ "--i": "3" }}>
            <div className="highlights_text flex flex-1 flex-col justify-between self-stretch py-64 l:w-full l:gap-40 l:p-40 s:gap-20 s:p-20">
              <div className="flex flex-col gap-16 l:gap-10">
                <div className="flex flex-col gap-20 l:flex-row l:items-baseline s:flex-col s:items-start s:gap-8">
                  <p className="highlights_step font-hand">
                    4
                    <span className="highlights_step-total">
                      /6
                    </span>
                  </p>
                  <h3 className="highlights_card-title">
                    Setiap transaksi tercatat ke jurnal
                  </h3>
                </div>
                <p className="text-lead-semi l:max-w-490">
                  Transaksi kas kecil dan invoice langsung menjadi jurnal akuntansi, lengkap dengan akun dan riwayatnya.
                </p>
              </div>
              <ul className="highlights_points flex flex-col divide-y divide-black/20">
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Jurnal otomatis
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Akun &amp; kategori
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Riwayat perubahan
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Log audit keamanan
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-sage highlights_media flex w-755 shrink-0 items-center justify-center self-stretch overflow-clip rounded-r-60 l:w-full l:self-auto l:rounded-r-none l:rounded-b-30 l:py-40 s:rounded-b-20 s:p-20" translate="no">
              <div inert className="feature-visual requests relative h-470 w-635 shrink-0 overflow-clip rounded-20 bg-grey">
                <div className="absolute left-40 top-40 whitespace-nowrap visual-title text-black opacity-50">
                  <p>
                    Transaksi
                  </p>
                  <p>
                    terbaru
                  </p>
                </div>
                <div className="requests_list absolute left-40 top-110 h-360 w-555 overflow-clip">
                  <div className="requests_stack absolute inset-0">
                    <div className="requests_row unit-pos flex h-82 w-555 items-center gap-40 overflow-clip rounded-15 bg-white py-5 pl-5 pr-16" style={{ "--x": "0", "--y": "52" }}>
                      <div className="requests_icon flex aspect-square shrink-0 items-center justify-center self-stretch overflow-clip rounded-10 bg-sky">
                        <img src="/highlights/icon-wallet.svg" alt="" className="h-50 w-50 shrink-0" />
                      </div>
                      <div className="flex min-w-px flex-1 items-start justify-between gap-4 overflow-clip">
                        <div className="flex min-w-px flex-1 flex-col items-start gap-4 leading-none">
                          <p className="requests_quote ui-16 font-medium text-[#0b2150]">
                            Beli ATK kantor
                          </p>
                          <p className="requests_meta ui-12 text-[#999991]">
                            via kas kecil · 1 Jul
                          </p>
                        </div>
                        <div className="requests_tag flex shrink-0 items-center justify-center overflow-clip rounded-7 bg-[#d9d9d9] px-5 py-2">
                          <p className="whitespace-nowrap ui-12 font-medium leading-none text-[#9c9c9c]">
                            tercatat
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="requests_row unit-pos flex h-82 w-555 items-center gap-40 overflow-clip rounded-15 bg-white py-5 pl-5 pr-16" style={{ "--x": "0", "--y": "145" }}>
                      <div className="requests_icon flex aspect-square shrink-0 items-center justify-center self-stretch overflow-clip rounded-10 bg-apricot">
                        <img src="/highlights/icon-invoice.svg" alt="" className="h-50 w-50 shrink-0" />
                      </div>
                      <div className="flex min-w-px flex-1 items-start justify-between gap-4 overflow-clip">
                        <div className="flex min-w-px flex-1 flex-col items-start gap-4 leading-none">
                          <p className="requests_quote ui-16 font-medium text-[#0b2150]">
                            Bayar invoice vendor
                          </p>
                          <p className="requests_meta ui-12 text-[#999991]">
                            via invoice · 2 Jul
                          </p>
                        </div>
                        <div className="requests_tag flex shrink-0 items-center justify-center overflow-clip rounded-7 bg-[#d9d9d9] px-5 py-2">
                          <p className="whitespace-nowrap ui-12 font-medium leading-none text-[#9c9c9c]">
                            jurnal · Rp180 rb
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="requests_row unit-pos flex h-82 w-555 items-center gap-40 overflow-clip rounded-15 bg-white py-5 pl-5 pr-16" style={{ "--x": "0", "--y": "238" }}>
                      <div className="requests_icon flex aspect-square shrink-0 items-center justify-center self-stretch overflow-clip rounded-10 bg-lime-light">
                        <img src="/highlights/icon-receipt.svg" alt="" className="h-50 w-50 shrink-0" />
                      </div>
                      <div className="flex min-w-px flex-1 items-start justify-between gap-4 overflow-clip">
                        <div className="flex min-w-px flex-1 flex-col items-start gap-4 leading-none">
                          <p className="requests_quote ui-16 font-medium text-[#0b2150]">
                            Reimburse perjalanan dinas
                          </p>
                          <p className="requests_meta ui-12 text-[#999991]">
                            diajukan · 2 Jul
                          </p>
                        </div>
                        <div className="requests_tag flex shrink-0 items-center justify-center overflow-clip rounded-7 bg-[#d9d9d9] px-5 py-2">
                          <p className="whitespace-nowrap ui-12 font-medium leading-none text-[#9c9c9c]">
                            menunggu approval
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="requests_fade pointer-events-none absolute inset-x-0 top-0 h-60" />
                  <div className="requests_fade requests_fade--bottom pointer-events-none absolute inset-x-0 bottom-0 h-120" />
                </div>
              </div>
            </div>
            <div className="highlights_trame pointer-events-none absolute inset-0 rounded-60 bg-black opacity-0 l:rounded-30 s:rounded-20" />
          </article>
          <article className="highlights_card relative flex min-h-590 origin-top items-center gap-120 overflow-clip rounded-60 bg-white pl-80 shadow-[0_4px_45px_rgba(0,0,0,0.05)] l:min-h-0 l:flex-col l:gap-0 l:rounded-30 l:p-0 s:rounded-20" style={{ "--i": "4" }}>
            <div className="highlights_text flex flex-1 flex-col justify-between self-stretch py-64 l:w-full l:gap-40 l:p-40 s:gap-20 s:p-20">
              <div className="flex flex-col gap-16 l:gap-10">
                <div className="flex flex-col gap-20 l:flex-row l:items-baseline s:flex-col s:items-start s:gap-8">
                  <p className="highlights_step font-hand">
                    5
                    <span className="highlights_step-total">
                      /6
                    </span>
                  </p>
                  <h3 className="highlights_card-title">
                    Terhubung dengan sistem Anda
                  </h3>
                </div>
                <p className="text-lead-semi l:max-w-490">
                  Akses API integrasi menghubungkan TiteCash dengan aplikasi yang sudah dipakai perusahaan, tanpa input data ulang.
                </p>
              </div>
              <ul className="highlights_points flex flex-col divide-y divide-black/20">
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Akses API integrasi
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Kas kecil &amp; invoice
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Data karyawan
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Laporan keuangan
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-apricot highlights_media flex w-755 shrink-0 items-center justify-center self-stretch overflow-clip rounded-r-60 l:w-full l:self-auto l:rounded-r-none l:rounded-b-30 l:py-40 s:rounded-b-20 s:p-20" translate="no">
              <div inert className="feature-visual agent relative h-470 w-635 shrink-0 overflow-clip rounded-20 bg-grey">
                <div className="absolute left-40 top-40 whitespace-nowrap visual-title text-black opacity-50">
                  <p>
                    API ·
                  </p>
                  <p>
                    Terhubung ke TiteCash
                  </p>
                </div>
                <div className="agent_chat absolute left-40 top-110 h-320 w-555 overflow-clip">
                  <div className="agent_thread absolute left-0 top-0 flex w-555 flex-col items-start gap-14" style={{ "--shift": "56" }}>
                    <div className="agent_user flex w-full items-start justify-end">
                      <div className="flex flex-col items-start rounded-15 rounded-br-5 bg-white px-18 py-16">
                        <p className="agent_question min-h-42 w-318 ui-16 font-medium leading-1.3 text-[#0b2150]">
                          Berapa sisa kas kecil cabang Samarinda?
                        </p>
                      </div>
                    </div>
                    <div className="agent_tools flex items-center gap-8">
                      <div className="agent_tool flex items-center gap-7 overflow-clip rounded-9 border border-[#e2e2dd] bg-white px-11 py-7">
                        <img src="/highlights/icon-gear-search.svg" alt="" className="agent_tool-icon size-14 shrink-0" />
                        <p className="whitespace-nowrap ui-12 font-medium leading-none text-[#77776f]">
                          <span className="text-[#0b2150]">
                            titecash
                          </span>
                          {" · "}
                          <span className="agent_tool-name">
                            balance
                          </span>
                        </p>
                      </div>
                      <p className="agent_arrow whitespace-nowrap ui-13 font-medium text-[#b5b5ad]">
                        →
                      </p>
                      <div className="agent_tool flex items-center gap-7 overflow-clip rounded-9 border border-[#e2e2dd] bg-white px-11 py-7">
                        <img src="/highlights/icon-gear-ask.svg" alt="" className="agent_tool-icon size-14 shrink-0" />
                        <p className="whitespace-nowrap ui-12 font-medium leading-none text-[#77776f]">
                          <span className="text-[#0b2150]">
                            titecash
                          </span>
                          {" · "}
                          <span className="agent_tool-name">
                            get_branch
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="agent_answer flex w-full items-start gap-14 overflow-clip rounded-15 bg-white p-20">
                      <div className="agent_spark flex size-34 shrink-0 items-center justify-center rounded-10 bg-apricot">
                        <img src="/highlights/icon-api.svg" alt="" className="size-18 shrink-0" />
                      </div>
                      <div className="flex min-w-px flex-1 flex-col items-start gap-10">
                        <p className="agent_line w-full ui-16 font-medium leading-none text-[#0b2150]">
                          Sisa kas kecil cabang Samarinda Rp2.350.000.
                        </p>
                        <div className="agent_quote flex w-full items-start gap-11">
                          <div className="w-3 shrink-0 self-stretch rounded-2 bg-apricot" />
                          <p className="agent_quote-text min-w-px flex-1 ui-15 leading-1.4 text-[#56564f]">
                            “Top up kas kecil Rp5 jt disetujui.”
                          </p>
                        </div>
                        <div className="agent_meta flex w-full items-center justify-between">
                          <p className="agent_source whitespace-nowrap ui-12 leading-none text-[#999991]">
                            Direktur · Approval · 2 Jul
                          </p>
                          <div className="flex shrink-0 items-center overflow-clip rounded-7 bg-[#d9d9d9] px-5 py-2">
                            <p className="agent_tag whitespace-nowrap ui-12 font-medium leading-none text-[#9c9c9c]">
                              dari log approval
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="agent_fade pointer-events-none absolute inset-x-0 top-0 h-60" />
                </div>
              </div>
            </div>
            <div className="highlights_trame pointer-events-none absolute inset-0 rounded-60 bg-black opacity-0 l:rounded-30 s:rounded-20" />
          </article>
          <article className="highlights_card relative flex min-h-590 origin-top items-center gap-120 overflow-clip rounded-60 bg-white pl-80 shadow-[0_4px_45px_rgba(0,0,0,0.05)] l:min-h-0 l:flex-col l:gap-0 l:rounded-30 l:p-0 s:rounded-20 highlights_card--last" style={{ "--i": "5" }}>
            <div className="highlights_text flex flex-1 flex-col justify-between self-stretch py-64 l:w-full l:gap-40 l:p-40 s:gap-20 s:p-20">
              <div className="flex flex-col gap-16 l:gap-10">
                <div className="flex flex-col gap-20 l:flex-row l:items-baseline s:flex-col s:items-start s:gap-8">
                  <p className="highlights_step font-hand">
                    6
                    <span className="highlights_step-total">
                      /6
                    </span>
                  </p>
                  <h3 className="highlights_card-title">
                    Pantau dari mana saja
                  </h3>
                </div>
                <p className="text-lead-semi l:max-w-490">
                  Berbasis cloud, TiteCash bisa dibuka kapan saja lewat desktop maupun smartphone.
                </p>
              </div>
              <ul className="highlights_points flex flex-col divide-y divide-black/20">
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Desktop &amp; smartphone
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Berbasis cloud
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Enkripsi data
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-10 py-15.5 first:pt-0 last:pb-0">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Backup otomatis
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-sky highlights_media flex w-755 shrink-0 items-center justify-center self-stretch overflow-clip rounded-r-60 l:w-full l:self-auto l:rounded-r-none l:rounded-b-30 l:py-40 s:rounded-b-20 s:p-20" translate="no">
              <div inert className="feature-visual dictate relative h-470 w-635 shrink-0 overflow-clip rounded-20 bg-grey">
                <p className="absolute left-40 top-40 whitespace-nowrap visual-title text-black opacity-50">
                  Akses cloud
                </p>
                <div className="dictate_stage absolute inset-x-60 top-110 bottom-150 hidden items-center justify-center">
                  <p className="dictate_text w-full text-center font-medium text-[#0b2150]">
                    <span className="dictate_word inline-block">
                      Saldo
                    </span>
                    {" "}
                    <span className="dictate_word inline-block">
                      kas
                    </span>
                    {" "}
                    <span className="dictate_word inline-block">
                      kecil
                    </span>
                    {" "}
                    <span className="dictate_word inline-block">
                      Samarinda:
                    </span>
                    {" "}
                    <span className="dictate_word inline-block">
                      Rp2.350.000.
                    </span>
                  </p>
                </div>
                <div className="dictate_frame absolute inset-x-60 top-95 bottom-128 flex flex-col gap-14 rounded-15 bg-white px-26 pt-16 pb-18">
                  <div className="flex items-center gap-10 border-b border-[#ececea] pb-14">
                    <span className="dictate_app-dot size-12 shrink-0 rounded-full bg-steel" />
                    <p className="whitespace-nowrap ui-14 font-medium leading-none text-[#0b2150]">
                      <span className="dictate_app">
                        Desktop
                      </span>
                      <span className="text-[#999991]">
                        {" · "}
                        <span className="dictate_label">
                          Ringkasan kas
                        </span>
                      </span>
                    </p>
                  </div>
                  <div className="dictate_area relative flex-1 font-medium text-[#0b2150]">
                    <p>
                      Saldo kas kecil Samarinda: Rp2.350.000.
                    </p>
                    <p className="dictate_gap">
                      3 pengajuan menunggu approval.
                    </p>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-40 flex justify-center">
                  <div className="dictate_pill flex h-64 items-center gap-20 rounded-full border border-[#8d8d8d]/30 bg-white px-10 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                    <span className="dictate_side flex size-44 items-center justify-center rounded-full bg-black/10">
                      <svg className="size-18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" stroke="#0b2150" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span className="flex h-32 w-42 items-center justify-between">
                      <span className="dictate_bar h-full w-4 bg-[#0b2150]" style={{ transform: "scaleY(0.394)" }} />
                      <span className="dictate_bar h-full w-4 bg-[#0b2150]" style={{ transform: "scaleY(0.669)" }} />
                      <span className="dictate_bar h-full w-4 bg-[#0b2150]" style={{ transform: "scaleY(0.875)" }} />
                      <span className="dictate_bar h-full w-4 bg-[#0b2150]" style={{ transform: "scaleY(0.566)" }} />
                      <span className="dictate_bar h-full w-4 bg-[#0b2150]" style={{ transform: "scaleY(0.359)" }} />
                    </span>
                    <span className="dictate_side flex size-44 items-center justify-center rounded-full bg-main">
                      <svg className="size-20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="#001e48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="highlights_trame pointer-events-none absolute inset-0 rounded-60 bg-black opacity-0 l:rounded-30 s:rounded-20" />
          </article>
        </div>
      </div>
    </section>
  )
}
