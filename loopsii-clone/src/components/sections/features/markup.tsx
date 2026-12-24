// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function FeaturesMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} id="features" className="features relative z-2 py-section">
      <div className="container max-w-none px-cont">
        <div className="mb-80 flex flex-col gap-16 l:mb-100 s:mb-50 s:gap-20">
          <p className="features_note text-note font-hand">
            Yang Anda dapatkan
          </p>
          <h2 className="h2 features_heading max-w-900 l:max-w-560 s:max-w-329">
            Semua yang dibutuhkan tim keuangan, di setiap tahap.
          </h2>
        </div>
        <div className="flex flex-col gap-40">
          <div className="features_item flex gap-20 l:flex-col l:gap-0 l:border-b l:border-black/20 l:pb-20 is-open">
            <div className="features_aside relative flex w-603 shrink-0 flex-col items-start gap-10 pt-20 pc:sticky pc:self-start l:w-full l:pt-0 l:pr-60 s:pr-95">
              <span className="features_phase rounded-full border border-black px-10 py-4">
                Pengajuan
              </span>
              <h3 className="h3">
                {"Dari nota "}
                <br className="l:hidden" />
                jadi pengajuan
              </h3>
              <button type="button" data-track="features-pengajuan" className="features_toggle absolute right-0 bottom-0 hidden size-36 l:block s:bottom-6" aria-expanded="true" aria-label="Pengajuan" />
            </div>
            <div className="features_body flex-1">
              <div className="features_body-inner">
                <div className="features_grid grid grid-cols-3 gap-20 l:grid-cols-1 l:gap-10 l:pt-20 s:grid-cols-1 s:pt-40">
                  <article className="bg-sky features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Kas kecil
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Catat setiap transaksi kas kecil per cabang dan kategori.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 322 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 322 111" width="322" height="111" data-icon="deposit-invoice">
                        <defs>
                          <clipPath id="deposit-invoice-m1">
                            <rect x="-136.08" y="-55.66" width="272.15" height="111.32" fill="#000" transform="translate(0.59 59.5) scale(1.18 1.08) translate(178.24 -125) translate(-42.16 120.78)" />
                          </clipPath>
                        </defs>
                        <g clipPath="url(#deposit-invoice-m1)">
                          <g data-l="Pre-comp 2" data-i="2" data-x="389" data-y="-65.5" data-r="0" data-sx="1" data-sy="1" transform="translate(389 -65.5)">
                            <g transform="translate(-786 -196.5)">
                              <g data-l="Null 20" data-i="6" data-x="786" data-y="196.5" data-r="0" data-sx="1" data-sy="1" transform="translate(786 196.5)">
                                <g data-l="Vector 52" data-i="10" data-x="-79.62" data-y="121.04" data-r="-180" data-sx="-0.97" data-sy="-1" transform="translate(-79.62 121.04) rotate(-180) scale(-0.97 -1)">
                                  <g transform="rotate(-90)">
                                    <path d="M-55 0 C-55 7.1 -30.37 12.86 0 12.86 C30.38 12.86 55 7.1 55 0 C55 -7.1 30.38 -12.86 0 -12.86 C-30.37 -12.86 -55 -7.1 -55 0 Z" fill="currentColor" />
                                  </g>
                                </g>
                                <g data-l="Vector 53" data-i="9" data-x="-115.52" data-y="121.04" data-r="-180" data-sx="-1.83" data-sy="-1" transform="translate(-115.52 121.04) rotate(-180) scale(-1.83 -1)">
                                  <g transform="rotate(-90)">
                                    <path d="M-55 0 C-55 7.1 -30.37 12.86 0 12.86 C30.38 12.86 55 7.1 55 0 C55 -7.1 30.38 -12.86 0 -12.86 C-30.37 -12.86 -55 -7.1 -55 0 Z" fill="currentColor" />
                                  </g>
                                </g>
                                <g data-l="Vector 54" data-i="8" data-x="-169.35" data-y="121.04" data-r="-180" data-sx="-2.38" data-sy="-1" transform="translate(-169.35 121.04) rotate(-180) scale(-2.38 -1)">
                                  <g transform="rotate(-90)">
                                    <path d="M-55 0 C-55 7.1 -30.37 12.86 0 12.86 C30.38 12.86 55 7.1 55 0 C55 -7.1 30.38 -12.86 0 -12.86 C-30.37 -12.86 -55 -7.1 -55 0 Z" fill="currentColor" />
                                  </g>
                                </g>
                                <g data-l="Vector 55" data-i="7" data-x="-240.19" data-y="121.04" data-r="-180" data-sx="-3.18" data-sy="-1" transform="translate(-240.19 121.04) rotate(-180) scale(-3.18 -1)">
                                  <g transform="rotate(-90)">
                                    <path d="M-55 0 C-55 7.1 -30.37 12.86 0 12.86 C30.38 12.86 55 7.1 55 0 C55 -7.1 30.38 -12.86 0 -12.86 C-30.37 -12.86 -55 -7.1 -55 0 Z" fill="currentColor" />
                                  </g>
                                </g>
                                <g data-l="Vector 57" data-i="5" data-x="-334.54" data-y="121.04" data-r="-180" data-sx="-4.19" data-sy="-1" transform="translate(-334.54 121.04) rotate(-180) scale(-4.19 -1)">
                                  <g transform="rotate(-90)">
                                    <path d="M-55 0 C-55 7.1 -30.37 12.86 0 12.86 C30.38 12.86 55 7.1 55 0 C55 -7.1 30.38 -12.86 0 -12.86 C-30.37 -12.86 -55 -7.1 -55 0 Z" fill="currentColor" />
                                  </g>
                                </g>
                                <g data-l="Vector 58" data-i="4" data-x="-429.57" data-y="121.04" data-r="-180" data-sx="-3.18" data-sy="-1" transform="translate(-429.57 121.04) rotate(-180) scale(-3.18 -1)">
                                  <g transform="rotate(-90)">
                                    <path d="M-55 0 C-55 7.1 -30.37 12.86 0 12.86 C30.38 12.86 55 7.1 55 0 C55 -7.1 30.38 -12.86 0 -12.86 C-30.37 -12.86 -55 -7.1 -55 0 Z" fill="currentColor" />
                                  </g>
                                </g>
                                <g data-l="Vector 59" data-i="3" data-x="-499.84" data-y="121.04" data-r="-180" data-sx="-2.38" data-sy="-1" transform="translate(-499.84 121.04) rotate(-180) scale(-2.38 -1)">
                                  <g transform="rotate(-90)">
                                    <path d="M-55 0 C-55 7.1 -30.37 12.86 0 12.86 C30.38 12.86 55 7.1 55 0 C55 -7.1 30.38 -12.86 0 -12.86 C-30.37 -12.86 -55 -7.1 -55 0 Z" fill="currentColor" />
                                  </g>
                                </g>
                                <g data-l="Vector 60" data-i="2" data-x="-553.63" data-y="121.04" data-r="-180" data-sx="-1.83" data-sy="-1" transform="translate(-553.63 121.04) rotate(-180) scale(-1.83 -1)">
                                  <g transform="rotate(-90)">
                                    <path d="M-55 0 C-55 7.1 -30.37 12.86 0 12.86 C30.38 12.86 55 7.1 55 0 C55 -7.1 30.38 -12.86 0 -12.86 C-30.37 -12.86 -55 -7.1 -55 0 Z" fill="currentColor" />
                                  </g>
                                </g>
                                <g data-l="Vector 61" data-i="1" data-x="-589.25" data-y="121.04" data-r="-180" data-sx="-0.97" data-sy="-1" transform="translate(-589.25 121.04) rotate(-180) scale(-0.97 -1)">
                                  <g transform="rotate(-90)">
                                    <path d="M-55 0 C-55 7.1 -30.37 12.86 0 12.86 C30.38 12.86 55 7.1 55 0 C55 -7.1 30.38 -12.86 0 -12.86 C-30.37 -12.86 -55 -7.1 -55 0 Z" fill="currentColor" />
                                  </g>
                                </g>
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-steel features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Manajemen pengeluaran
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Pengeluaran operasional lengkap dengan lampiran nota.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 152 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 152 152" width="152" height="152" data-icon="reusable">
                        <g data-l="Vector" data-i="1" data-x="75.96" data-y="76.51" data-r="0" data-sx="1" data-sy="1" transform="translate(75.96 76.51)">
                          <path d="M60.62 -35 L74.8 -10.45 L28.35 16.37 L60.62 35 L46.45 59.55 L0 32.74 L0 70 L-28.35 70 L-28.35 16.37 L-60.62 35 L-74.8 10.45 L-28.35 -16.37 L-60.62 -35 L-46.45 -59.55 L0 -32.73 L0 -70 L28.35 -70 L28.35 -16.37 L60.62 -35 Z" fill="currentColor" />
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-[#004aad] features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-white l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Reimbursement
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Karyawan mengajukan klaim lengkap dengan bukti dan status.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 230 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 116" width="230" height="116" data-icon="agreements">
                        <g data-l="Graphic_2" data-i="1" data-x="181.5" data-y="-60.5" data-r="0" data-sx="1" data-sy="1" transform="translate(181.5 -60.5)">
                          <g transform="translate(-196.5 -196.5)">
                            <g data-l="Shape Layer 2" data-i="1" data-x="130.22" data-y="372.63" data-r="0" data-sx="1" data-sy="1" transform="translate(130.22 372.63)">
                              <g transform="translate(66.28 -176.13)">
                                <g data-trim="">
                                  <g transform="translate(-66.5 175.5) scale(0.97 0.97)">
                                    <path d="M-79 0 A79 79 0 0 1 79 0" fill="none" stroke="currentColor" strokeWidth="80" strokeLinecap="butt" strokeLinejoin="miter" />
                                  </g>
                                </g>
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-main features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Multi-perusahaan
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Kelola beberapa perusahaan dalam satu akun.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 251 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 251 95" width="251" height="95" data-icon="client-portal">
                        <defs>
                          <clipPath id="client-portal-m1">
                            <path d="M-46.95 -74.27 C-38.01 -57.46 -20.32 -44.77 0.05 -44.77 C20.42 -44.77 38.11 -57.46 47.05 -74.27 L47.34 142.68 C47.39 149.11 31.33 173.31 0.29 174.1 C-26.98 174.8 -46.51 151.58 -46.66 143.05 L-46.95 -74.27 Z" fill="#000" transform="translate(176.34 47.55) rotate(-360) scale(-1.01 -1.01) rotate(-90)" />
                          </clipPath>
                        </defs>
                        <g clipPath="url(#client-portal-m1)">
                          <g data-l="Null 7" data-i="2" data-x="190.5" data-y="-81.5" data-r="0" data-sx="1" data-sy="1" transform="translate(190.5 -81.5)">
                            <g data-l="Vector" data-i="9" data-x="-222.16" data-y="129.05" data-r="0" data-sx="-1" data-sy="-1" transform="translate(-222.16 129.05) scale(-1 -1)">
                              <g transform="rotate(-90)">
                                <path d="M-47 -58.46 C-38.06 -41.64 -20.37 -30.19 0 -30.19 C20.37 -30.19 38.06 -41.64 47 -58.46 L47 11.46 C47 37.42 25.96 58.46 0 58.46 C-25.96 58.46 -47 37.42 -47 11.46 L-47 -58.46 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector" data-i="8" data-x="-118.15" data-y="129.05" data-r="0" data-sx="-1" data-sy="-1" transform="translate(-118.15 129.05) scale(-1 -1)">
                              <g transform="rotate(-90)">
                                <path d="M-47 -58.46 C-38.06 -41.64 -20.37 -30.19 0 -30.19 C20.37 -30.19 38.06 -41.64 47 -58.46 L47 11.46 C47 37.42 25.96 58.46 0 58.46 C-25.96 58.46 -47 37.42 -47 11.46 L-47 -58.46 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector 3" data-i="7" data-x="-14.16" data-y="129.05" data-r="0" data-sx="-1" data-sy="-1" transform="translate(-14.16 129.05) scale(-1 -1)">
                              <g transform="rotate(-90)">
                                <path d="M-47 -58.46 C-38.06 -41.64 -20.37 -30.19 0 -30.19 C20.37 -30.19 38.06 -41.64 47 -58.46 L47 11.46 C47 37.42 25.96 58.46 0 58.46 C-25.96 58.46 -47 37.42 -47 11.46 L-47 -58.46 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector 4" data-i="6" data-x="-326.57" data-y="129.05" data-r="0" data-sx="-1" data-sy="-1" transform="translate(-326.57 129.05) scale(-1 -1)">
                              <g transform="rotate(-90)">
                                <path d="M-47 -58.46 C-38.06 -41.64 -20.37 -30.19 0 -30.19 C20.37 -30.19 38.06 -41.64 47 -58.46 L47 11.46 C47 37.42 25.96 58.46 0 58.46 C-25.96 58.46 -47 37.42 -47 11.46 L-47 -58.46 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector 5" data-i="5" data-x="-535.97" data-y="129.05" data-r="0" data-sx="-1" data-sy="-1" transform="translate(-535.97 129.05) scale(-1 -1)">
                              <g transform="rotate(-90)">
                                <path d="M-47 -58.46 C-38.06 -41.64 -20.37 -30.19 0 -30.19 C20.37 -30.19 38.06 -41.64 47 -58.46 L47 11.46 C47 37.42 25.96 58.46 0 58.46 C-25.96 58.46 -47 37.42 -47 11.46 L-47 -58.46 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector 6" data-i="4" data-x="-431.96" data-y="129.05" data-r="0" data-sx="-1" data-sy="-1" transform="translate(-431.96 129.05) scale(-1 -1)">
                              <g transform="rotate(-90)">
                                <path d="M-47 -58.46 C-38.06 -41.64 -20.37 -30.19 0 -30.19 C20.37 -30.19 38.06 -41.64 47 -58.46 L47 11.46 C47 37.42 25.96 58.46 0 58.46 C-25.96 58.46 -47 37.42 -47 11.46 L-47 -58.46 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector 8" data-i="3" data-x="-640.37" data-y="129.05" data-r="0" data-sx="-1" data-sy="-1" transform="translate(-640.37 129.05) scale(-1 -1)">
                              <g transform="rotate(-90)">
                                <path d="M-47 -58.46 C-38.06 -41.64 -20.37 -30.19 0 -30.19 C20.37 -30.19 38.06 -41.64 47 -58.46 L47 11.46 C47 37.42 25.96 58.46 0 58.46 C-25.96 58.46 -47 37.42 -47 11.46 L-47 -58.46 Z" fill="currentColor" />
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
          <div className="features_item flex gap-20 l:flex-col l:gap-0 l:border-b l:border-black/20 l:pb-20">
            <div className="features_aside relative flex w-603 shrink-0 flex-col items-start gap-10 pt-20 pc:sticky pc:self-start l:w-full l:pt-0 l:pr-60 s:pr-95">
              <span className="features_phase rounded-full border border-black px-10 py-4">
                Persetujuan
              </span>
              <h3 className="h3">
                {"Alur kerja "}
                <br className="l:hidden" />
                tetap berjalan
              </h3>
              <button type="button" data-track="features-persetujuan" className="features_toggle absolute right-0 bottom-0 hidden size-36 l:block s:bottom-6" aria-expanded="false" aria-label="Persetujuan" />
            </div>
            <div className="features_body flex-1">
              <div className="features_body-inner">
                <div className="features_grid grid grid-cols-3 gap-20 l:grid-cols-1 l:gap-10 l:pt-20 s:grid-cols-1 s:pt-40">
                  <article className="bg-lime-light features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Approval multi-level
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-note font-hand">
                          Pro
                        </p>
                        <p className="features_card-desc text-lead-semi">
                          Persetujuan berjenjang sesuai struktur perusahaan.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 251 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 251 102" width="251" height="102" data-icon="todays-plate">
                        <g data-l="Layer 2 Outlines" data-i="1" data-x="127.84" data-y="50.96" data-r="0" data-sx="1" data-sy="1" transform="translate(127.84 50.96)">
                          <g transform="translate(-165.04 -88.22)">
                            <g data-trim="">
                              <g transform="translate(165.04 88.22)">
                                <path d="M117.54 -40.72 L-104.11 -40.72 C-111.53 -40.72 -117.54 -35.71 -117.54 -28.3 L-117.54 -27.2 C-117.54 -19.78 -111.53 -13.77 -104.11 -13.77 L100.12 -13.77 C107.53 -13.77 113.54 -7.76 113.54 -0.35 L113.54 0.45 C113.54 7.86 107.53 13.87 100.12 13.87 L-104.11 13.87 C-111.53 13.87 -117.54 19.88 -117.54 27.3 C-117.54 34.71 -111.53 40.72 -104.11 40.72 L117.54 40.72" fill="none" stroke="currentColor" strokeWidth="19" strokeLinecap="butt" strokeLinejoin="miter" />
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-steel features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Payroll
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Gaji, tunjangan, dan potongan diproses dari satu data.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 224 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 224 110" width="224" height="110" data-icon="meetings-hub">
                        <defs>
                          <mask id="meetings-hub-m1">
                            <rect x="-2000" y="-2000" width="5000" height="5000" fill="#fff" />
                            <g data-l="Pre-comp 5" data-i="1" data-x="112" data-y="55" data-r="0" data-sx="1" data-sy="1" transform="translate(112 55)">
                              <g transform="translate(-112 -55)">
                                <g data-l="Shape Layer 3" data-i="3" data-x="168.8" data-y="55" data-r="0" data-sx="1" data-sy="1" transform="translate(168.8 55)">
                                  <g transform="translate(121.78 -121.58)">
                                    <g transform="translate(-121.86 121.47)">
                                      <ellipse cx="0" cy="0" rx="39.62" ry="39.62" fill="#000" />
                                    </g>
                                  </g>
                                </g>
                                <g data-l="Shape Layer 2" data-i="2" data-x="55" data-y="55" data-r="0" data-sx="1" data-sy="1" transform="translate(55 55)">
                                  <g transform="translate(121.78 -121.58)">
                                    <g transform="translate(-121.86 121.47)">
                                      <ellipse cx="0" cy="0" rx="39.62" ry="39.62" fill="#000" />
                                    </g>
                                  </g>
                                </g>
                                <g data-l="Shape Layer 4" data-i="1" data-x="-51.73" data-y="55" data-r="0" data-sx="1" data-sy="1" transform="translate(-51.73 55)">
                                  <g transform="translate(121.78 -121.58)">
                                    <g transform="translate(-121.86 121.47)">
                                      <ellipse cx="0" cy="0" rx="39.62" ry="39.62" fill="#000" />
                                    </g>
                                  </g>
                                </g>
                              </g>
                            </g>
                          </mask>
                        </defs>
                        <g mask="url(#meetings-hub-m1)">
                          <g data-l="Vector 2" data-i="2" data-x="111.98" data-y="55" data-r="0" data-sx="1" data-sy="1" transform="translate(111.98 55)">
                            <path d="M56.98 -55 C87.36 -55 111.98 -30.38 111.98 0 C111.98 30.37 87.36 55 56.98 55 L0 55 L-56.98 55 C-87.36 55 -111.98 30.38 -111.98 0 C-111.98 -30.38 -87.36 -55 -56.98 -55 L0 -55 L56.98 -55 Z" fill="currentColor" />
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-sage features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        PPh 21 karyawan
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Potongan pajak karyawan tanpa rekap ulang.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 159 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 159 160" width="159" height="160" data-icon="ai-meeting">
                        <g data-l="Shape Layer 2" data-i="1" data-x="79.06" data-y="79.77" data-r="0" data-sx="1" data-sy="1" transform="translate(79.06 79.77)">
                          <g transform="translate(106.45 -105.27)">
                            <g data-l="Vector" data-i="5" data-x="-82.94" data-y="59.12" data-r="-0.09" data-sx="1" data-sy="1" transform="translate(-82.94 59.12) rotate(-0.09)">
                              <path d="M-46.67 23.33 C-46.67 -2.44 -25.77 -23.33 0 -23.33 C25.77 -23.33 46.67 -2.44 46.67 23.33 L-46.67 23.33 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector" data-i="4" data-x="-60.1" data-y="128.73" data-r="-0.09" data-sx="1" data-sy="1" transform="translate(-60.1 128.73) rotate(-0.09)">
                              <path d="M-23.33 -46.67 C2.44 -46.67 23.33 -25.77 23.33 0 C23.33 25.77 2.44 46.67 -23.33 46.67 L-23.33 -46.67 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector" data-i="3" data-x="-130.08" data-y="152" data-r="-0.09" data-sx="1" data-sy="1" transform="translate(-130.08 152) rotate(-0.09)">
                              <path d="M46.67 -23.33 C46.67 2.44 25.77 23.33 0 23.33 C-25.77 23.33 -46.67 2.44 -46.67 -23.33 L46.67 -23.33 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector" data-i="2" data-x="-152.93" data-y="81.9" data-r="-0.09" data-sx="1" data-sy="1" transform="translate(-152.93 81.9) rotate(-0.09)">
                              <path d="M23.33 46.67 C-2.44 46.67 -23.33 25.77 -23.33 0 C-23.33 -25.77 -2.44 -46.67 23.33 -46.67 L23.33 46.67 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-sky features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Invoice management
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Buat dan pantau invoice dari satu tempat.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 146 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 146 146" width="146" height="146" data-icon="time-tracking">
                        <g data-l="Time tracking" data-i="2" data-x="72.88" data-y="73" data-r="0" data-sx="1" data-sy="1" transform="translate(72.88 73)">
                          <g transform="translate(-90.88 -302)">
                            <g data-l="Vector" data-i="2" data-x="134.34" data-y="302" data-r="0" data-sx="1" data-sy="1" transform="translate(134.34 302)">
                              <path d="M-27.42 31.42 C-2.27 20.09 -2.26 -20.08 -27.42 -31.41 L-27.42 -70 C45.68 -54.9 45.72 54.88 -27.42 70 L-27.42 31.42 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector" data-i="1" data-x="47.42" data-y="302" data-r="0" data-sx="1" data-sy="1" transform="translate(47.42 302)">
                              <path d="M27.42 -31.41 C2.27 -20.09 2.26 20.08 27.42 31.42 L27.42 70 C-45.68 54.9 -45.72 -54.88 27.42 -70 L27.42 -31.41 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-[#004aad] features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-white l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Akses API integrasi
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-note font-hand">
                          Pro
                        </p>
                        <p className="features_card-desc text-lead-semi">
                          Hubungkan TiteCash dengan aplikasi lain.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 315 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 315 81" width="315" height="81" data-icon="gantt">
                        <defs>
                          <clipPath id="gantt-m1">
                            <rect x="-113.48" y="-40.17" width="226.97" height="80.35" fill="#000" transform="translate(1.67 40.5) scale(1.4 1) translate(175.83 -135) translate(-63.55 134.84)" />
                          </clipPath>
                        </defs>
                        <g clipPath="url(#gantt-m1)">
                          <g data-l="Null 8" data-i="2" data-x="-29.42" data-y="1.65" data-r="0" data-sx="1" data-sy="1" transform="translate(-29.42 1.65)">
                            <g data-l="Vector" data-i="22" data-x="4.36" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(4.36 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 2" data-i="21" data-x="37.79" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(37.79 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 3" data-i="20" data-x="71.23" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(71.23 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 4" data-i="19" data-x="104.66" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(104.66 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 5" data-i="18" data-x="138.1" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(138.1 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 6" data-i="17" data-x="171.52" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(171.52 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 7" data-i="16" data-x="204.96" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(204.96 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 8" data-i="15" data-x="238.39" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(238.39 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 9" data-i="14" data-x="271.82" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(271.82 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 11" data-i="13" data-x="305.7" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(305.7 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 12" data-i="12" data-x="339.14" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(339.14 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 13" data-i="11" data-x="-296.22" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(-296.22 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 14" data-i="10" data-x="-262.79" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(-262.79 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 15" data-i="9" data-x="-229.35" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(-229.35 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 16" data-i="8" data-x="-195.92" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(-195.92 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 17" data-i="7" data-x="-162.48" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(-162.48 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 18" data-i="6" data-x="-129.06" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(-129.06 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 19" data-i="5" data-x="-95.63" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(-95.63 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 20" data-i="4" data-x="-62.19" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(-62.19 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 10" data-i="3" data-x="-28.76" data-y="38.85" data-r="0" data-sx="1" data-sy="1" transform="translate(-28.76 38.85)">
                              <path d="M8.36 -40 L-8.36 -40 L-8.36 40 L8.36 40 L8.36 -40 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-main features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Akses mobile
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Pantau keuangan dari desktop atau smartphone.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 150 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 120" width="150" height="120" data-icon="dictation">
                        <rect data-bar="0" x="0" y="36" width="22" height="48" rx="11" fill="currentColor" />
                        <rect data-bar="1" x="32" y="16" width="22" height="88" rx="11" fill="currentColor" />
                        <rect data-bar="2" x="64" y="0" width="22" height="120" rx="11" fill="currentColor" />
                        <rect data-bar="3" x="96" y="22" width="22" height="76" rx="11" fill="currentColor" />
                        <rect data-bar="4" x="128" y="40" width="22" height="40" rx="11" fill="currentColor" />
                      </svg>
                    </div>
                  </article>
                  <article className="bg-apricot features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Backup otomatis
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Data keuangan tersimpan aman dengan backup otomatis.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 259 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 259 112" width="259" height="112" data-icon="qa-change-log">
                        <defs>
                          <clipPath id="qa-change-log-m5">
                            <path d="M128.97 55.04 C128.97 20.54 129.09 -56.07 129.09 -56.07 L-130.23 -55.9 L-130.19 54.8 L128.97 55.04 Z" fill="#000" transform="translate(130.05 56)" />
                          </clipPath>
                        </defs>
                        <g clipPath="url(#qa-change-log-m5)">
                          <g data-l="Null 12" data-i="1" data-x="130.05" data-y="56" data-r="0" data-sx="1" data-sy="1" transform="translate(130.05 56)">
                            <g data-l="Vector 9" data-i="4" data-x="-516.14" data-y="0" data-r="0" data-sx="1" data-sy="1" transform="translate(-516.14 0)">
                              <path d="M-19.05 55 L129.05 55 C129.05 -5.75 79.8 -55 19.05 -55 L-129.05 -55 C-129.05 5.75 -79.8 55 -19.05 55 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 7" data-i="3" data-x="-258.29" data-y="0" data-r="0" data-sx="-1" data-sy="1" transform="translate(-258.29 0) scale(-1 1)">
                              <path d="M-19.05 55 L129.05 55 C129.05 -5.75 79.8 -55 19.05 -55 L-129.05 -55 C-129.05 5.75 -79.8 55 -19.05 55 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 8" data-i="2" data-x="0" data-y="0" data-r="0" data-sx="1" data-sy="1">
                              <path d="M-19.05 55 L129.05 55 C129.05 -5.75 79.8 -55 19.05 -55 L-129.05 -55 C-129.05 5.75 -79.8 55 -19.05 55 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
          <div className="features_item flex gap-20 l:flex-col l:gap-0 l:border-b l:border-black/20 l:pb-20">
            <div className="features_aside relative flex w-603 shrink-0 flex-col items-start gap-10 pt-20 pc:sticky pc:self-start l:w-full l:pt-0 l:pr-60 s:pr-95">
              <span className="features_phase rounded-full border border-black px-10 py-4">
                Pelaporan
              </span>
              <h3 className="h3">
                {"Tutup buku "}
                <br className="l:hidden" />
                tanpa lembur
              </h3>
              <button type="button" data-track="features-pelaporan" className="features_toggle absolute right-0 bottom-0 hidden size-36 l:block s:bottom-6" aria-expanded="false" aria-label="Pelaporan" />
            </div>
            <div className="features_body flex-1">
              <div className="features_body-inner">
                <div className="features_grid grid grid-cols-3 gap-20 l:grid-cols-1 l:gap-10 l:pt-20 s:grid-cols-1 s:pt-40">
                  <article className="bg-[#004aad] features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-white l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Laporan keuangan &amp; kas
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Laporan keuangan dan kas, siap dibagikan.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 245 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 245 96" width="245" height="96" data-icon="retro-notes">
                        <defs>
                          <clipPath id="retro-notes-m9">
                            <rect x="-136" y="-52.5" width="272" height="105" fill="#000" transform="translate(121.53 47.98) scale(0.9 0.91) translate(46.98 -117.47) translate(-46.5 117)" />
                          </clipPath>
                        </defs>
                        <g clipPath="url(#retro-notes-m9)">
                          <g data-l="Vector" data-i="8" data-x="48.06" data-y="48.27" data-r="0" data-sx="1" data-sy="1" transform="translate(48.06 48.27)">
                            <g transform="rotate(-45)">
                              <path d="M0 54.21 C13.02 54.21 23.57 29.94 23.57 0 C23.57 -29.94 13.02 -54.21 0 -54.21 C-13.02 -54.21 -23.57 -29.94 -23.57 0 C-23.57 29.94 -13.02 54.21 0 54.21 Z" fill="currentColor" />
                            </g>
                          </g>
                          <g data-l="Vector" data-i="7" data-x="97.46" data-y="48.27" data-r="0" data-sx="1" data-sy="1" transform="translate(97.46 48.27)">
                            <g transform="rotate(-45)">
                              <path d="M0 54.21 C13.02 54.21 23.57 29.94 23.57 0 C23.57 -29.94 13.02 -54.21 0 -54.21 C-13.02 -54.21 -23.57 -29.94 -23.57 0 C-23.57 29.94 -13.02 54.21 0 54.21 Z" fill="currentColor" />
                            </g>
                          </g>
                          <g data-l="Vector" data-i="6" data-x="146.85" data-y="48.27" data-r="0" data-sx="1" data-sy="1" transform="translate(146.85 48.27)">
                            <g transform="rotate(-45)">
                              <path d="M0 54.21 C13.02 54.21 23.57 29.94 23.57 0 C23.57 -29.94 13.02 -54.21 0 -54.21 C-13.02 -54.21 -23.57 -29.94 -23.57 0 C-23.57 29.94 -13.02 54.21 0 54.21 Z" fill="currentColor" />
                            </g>
                          </g>
                          <g data-l="Vector" data-i="5" data-x="196.77" data-y="48.8" data-r="0" data-sx="1" data-sy="1" transform="translate(196.77 48.8)">
                            <g transform="rotate(-45)">
                              <path d="M0 54.21 C13.02 54.21 23.57 29.94 23.57 0 C23.57 -29.94 13.02 -54.21 0 -54.21 C-13.02 -54.21 -23.57 -29.94 -23.57 0 C-23.57 29.94 -13.02 54.21 0 54.21 Z" fill="currentColor" />
                            </g>
                          </g>
                          <g data-l="Vector 2" data-i="4" data-x="-59.94" data-y="-65.73" data-r="0" data-sx="1" data-sy="1" transform="translate(-59.94 -65.73)">
                            <g transform="rotate(-45)">
                              <path d="M0 54.21 C13.02 54.21 23.57 29.94 23.57 0 C23.57 -29.94 13.02 -54.21 0 -54.21 C-13.02 -54.21 -23.57 -29.94 -23.57 0 C-23.57 29.94 -13.02 54.21 0 54.21 Z" fill="currentColor" />
                            </g>
                          </g>
                          <g data-l="Vector 3" data-i="3" data-x="-10.54" data-y="-65.73" data-r="0" data-sx="1" data-sy="1" transform="translate(-10.54 -65.73)">
                            <g transform="rotate(-45)">
                              <path d="M0 54.21 C13.02 54.21 23.57 29.94 23.57 0 C23.57 -29.94 13.02 -54.21 0 -54.21 C-13.02 -54.21 -23.57 -29.94 -23.57 0 C-23.57 29.94 -13.02 54.21 0 54.21 Z" fill="currentColor" />
                            </g>
                          </g>
                          <g data-l="Vector 4" data-i="2" data-x="38.85" data-y="-65.73" data-r="0" data-sx="1" data-sy="1" transform="translate(38.85 -65.73)">
                            <g transform="rotate(-45)">
                              <path d="M0 54.21 C13.02 54.21 23.57 29.94 23.57 0 C23.57 -29.94 13.02 -54.21 0 -54.21 C-13.02 -54.21 -23.57 -29.94 -23.57 0 C-23.57 29.94 -13.02 54.21 0 54.21 Z" fill="currentColor" />
                            </g>
                          </g>
                          <g data-l="Vector 5" data-i="1" data-x="88.25" data-y="-65.73" data-r="0" data-sx="1" data-sy="1" transform="translate(88.25 -65.73)">
                            <g transform="rotate(-45)">
                              <path d="M0 54.21 C13.02 54.21 23.57 29.94 23.57 0 C23.57 -29.94 13.02 -54.21 0 -54.21 C-13.02 -54.21 -23.57 -29.94 -23.57 0 C-23.57 29.94 -13.02 54.21 0 54.21 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-steel features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Jurnal akuntansi
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Setiap transaksi tercatat ke jurnal dengan akun yang tepat.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 151 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 151 149" width="151" height="149" data-icon="final-invoice">
                        <g data-l="Vector" data-i="1" data-x="75.23" data-y="74.26" data-r="0" data-sx="1" data-sy="1" transform="translate(75.23 74.26)">
                          <path d="M69.13 4.77 C70.73 7.54 72.06 10.39 73.15 13.29 C60.41 -2.25 40.6 -9.75 21.23 -7.21 C39.26 10.73 43.75 39.19 30.43 62.25 C28.83 65.03 27.03 67.6 25.06 70 C32.15 51.2 28.74 30.29 16.86 14.78 C10.33 39.37 -12.06 57.49 -38.7 57.49 C-41.9 57.49 -45.03 57.21 -48.09 56.71 C-28.26 53.45 -11.86 40.04 -4.37 21.99 C-28.92 28.63 -55.81 18.3 -69.13 -4.77 C-70.73 -7.54 -72.06 -10.39 -73.15 -13.29 C-60.42 2.25 -40.6 9.75 -21.24 7.21 C-39.26 -10.73 -43.75 -39.19 -30.44 -62.25 C-28.83 -65.03 -27.03 -67.6 -25.06 -70 C-32.15 -51.19 -28.75 -30.29 -16.86 -14.78 C-10.34 -39.37 12.06 -57.48 38.69 -57.48 C41.89 -57.48 45.03 -57.21 48.09 -56.71 C28.26 -53.44 11.86 -40.04 4.37 -21.99 C28.92 -28.63 55.81 -18.3 69.13 4.77 Z" fill="currentColor" />
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-sage features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Dokumen tanpa merek
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-note font-hand">
                          Pro
                        </p>
                        <p className="features_card-desc text-lead-semi">
                          Invoice dan dokumen dengan identitas perusahaan Anda.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 189 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 189 112" width="189" height="112" data-icon="deliverables">
                        <g data-l="Layer 5 Outlines" data-i="1" data-x="93.96" data-y="56.36" data-r="0" data-sx="1" data-sy="1" transform="translate(93.96 56.36)">
                          <g transform="translate(-161.99 -123.5)">
                            <g transform="translate(161.99 123.5)" data-trim="">
                              <path d="M0 0.23 C0 21.49 -17.23 38.5 -38.49 38.5 C-59.75 38.5 -76.99 21.26 -76.99 0 C-76.99 -21.26 -59.75 -38.5 -38.49 -38.5 C-17.37 -38.5 -0.22 -21.52 0 -0.46 L0 -0.18 L0 0.14 C0 21.4 17.23 38.5 38.49 38.5 C59.75 38.5 76.99 21.26 76.99 0 C76.99 -21.26 59.75 -38.5 38.49 -38.5 C17.37 -38.5 0.22 -21.58 -0.01 -0.51 L0 -0.14 L0 0.23 Z" fill="none" stroke="currentColor" strokeWidth="34" strokeLinecap="butt" strokeLinejoin="miter" />
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
          <div className="features_item flex gap-20 l:flex-col l:gap-0 l:border-b l:border-black/20 l:pb-20">
            <div className="features_aside relative flex w-603 shrink-0 flex-col items-start gap-10 pt-20 pc:sticky pc:self-start l:w-full l:pt-0 l:pr-60 s:pr-95">
              <span className="features_phase rounded-full border border-black px-10 py-4">
                Analitik
              </span>
              <h3 className="h3">
                {"Ambil keputusan "}
                <br className="l:hidden" />
                lebih cepat
              </h3>
              <button type="button" data-track="features-analitik" className="features_toggle absolute right-0 bottom-0 hidden size-36 l:block s:bottom-6" aria-expanded="false" aria-label="Analitik" />
            </div>
            <div className="features_body flex-1">
              <div className="features_body-inner">
                <div className="features_grid grid grid-cols-3 gap-20 l:grid-cols-1 l:gap-10 l:pt-20 s:grid-cols-1 s:pt-40">
                  <article className="bg-steel features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Dashboard realtime
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Arus kas dan kesehatan keuangan dalam satu layar.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 142 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 142 142" width="142" height="142" data-icon="follow-ups">
                        <g data-l="Vector" data-i="1" data-x="71" data-y="71" data-r="0" data-sx="1" data-sy="1" transform="translate(71 71)">
                          <path d="M35 -8.86 C54.33 -8.86 70 -4.89 70 0 C70 4.89 54.33 8.86 35 8.86 C34.33 8.86 33.67 8.85 33.01 8.85 C33.59 9.17 34.16 9.49 34.74 9.83 C51.48 19.49 63.07 30.76 60.62 35 C58.17 39.24 42.62 34.84 25.88 25.17 C25.3 24.84 24.73 24.51 24.17 24.17 C24.51 24.73 24.84 25.3 25.17 25.88 C34.84 42.62 39.24 58.18 35 60.62 C30.76 63.07 19.49 51.48 9.83 34.74 C9.49 34.16 9.17 33.59 8.85 33.01 C8.85 33.67 8.86 34.33 8.86 35 C8.86 54.33 4.89 70 0 70 C-4.89 70 -8.86 54.33 -8.86 35 C-8.86 34.33 -8.85 33.67 -8.85 33.01 C-9.17 33.59 -9.49 34.16 -9.83 34.74 C-19.49 51.48 -30.76 63.07 -35 60.62 C-39.24 58.17 -34.84 42.62 -25.17 25.88 C-24.84 25.3 -24.51 24.73 -24.17 24.17 C-24.73 24.51 -25.3 24.84 -25.88 25.17 C-42.62 34.84 -58.18 39.24 -60.62 35 C-63.07 30.76 -51.48 19.49 -34.74 9.83 C-34.16 9.49 -33.59 9.17 -33.01 8.85 C-33.67 8.85 -34.33 8.86 -35 8.86 C-54.33 8.86 -70 4.89 -70 0 C-70 -4.89 -54.33 -8.86 -35 -8.86 C-34.33 -8.86 -33.67 -8.85 -33.01 -8.85 C-33.59 -9.17 -34.16 -9.49 -34.74 -9.83 C-51.48 -19.49 -63.07 -30.76 -60.62 -35 C-58.17 -39.24 -42.62 -34.84 -25.88 -25.17 C-25.3 -24.84 -24.73 -24.51 -24.17 -24.17 C-24.51 -24.73 -24.84 -25.3 -25.17 -25.88 C-34.84 -42.62 -39.24 -58.17 -35 -60.62 C-30.76 -63.07 -19.49 -51.48 -9.83 -34.74 C-9.49 -34.16 -9.17 -33.59 -8.85 -33.01 C-8.85 -33.67 -8.86 -34.33 -8.86 -35 C-8.86 -54.33 -4.89 -70 0 -70 C4.89 -70 8.86 -54.33 8.86 -35 C8.86 -34.33 8.85 -33.67 8.85 -33.01 C9.17 -33.59 9.49 -34.16 9.83 -34.74 C19.49 -51.48 30.76 -63.07 35 -60.62 C39.24 -58.17 34.84 -42.62 25.17 -25.88 C24.84 -25.3 24.51 -24.73 24.17 -24.17 C24.73 -24.51 25.3 -24.84 25.88 -25.17 C42.62 -34.84 58.18 -39.24 60.62 -35 C63.07 -30.76 51.48 -19.49 34.74 -9.83 C34.16 -9.49 33.59 -9.17 33.01 -8.85 C33.67 -8.85 34.33 -8.86 35 -8.86 Z" fill="currentColor" />
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-main features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Analitik lanjutan
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-note font-hand">
                          Pro
                        </p>
                        <p className="features_card-desc text-lead-semi">
                          Tren pengeluaran dan anggaran per periode.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 152 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 152 154" width="152" height="154" data-icon="pipeline">
                        <g data-l="r bottom" data-i="4" data-x="135.5" data-y="137" data-r="0" data-sx="1" data-sy="1" transform="translate(135.5 137)">
                          <g transform="translate(-140 -377)">
                            <g data-l="Vector" data-i="2" data-x="107.21" data-y="344.22" data-r="0" data-sx="1" data-sy="1" transform="translate(107.21 344.22)">
                              <g transform="rotate(-45)">
                                <path d="M14.36 -20.85 L-14.36 -20.85 L-14.36 20.85 L14.36 20.85 L14.36 -20.85 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector" data-i="1" data-x="115.74" data-y="352.74" data-r="0" data-sx="1" data-sy="1" transform="translate(115.74 352.74)">
                              <path d="M24.26 24.26 L-24.26 24.26 L24.26 -24.26 L24.26 24.26 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                        <g data-l="l bottom" data-i="3" data-x="15.5" data-y="137" data-r="0" data-sx="1" data-sy="1" transform="translate(15.5 137)">
                          <g transform="translate(-20 -377)">
                            <g data-l="Vector" data-i="2" data-x="52.77" data-y="344.21" data-r="0" data-sx="1" data-sy="1" transform="translate(52.77 344.21)">
                              <g transform="rotate(-45)">
                                <path d="M20.85 -14.36 L-20.85 -14.36 L-20.85 14.36 L20.85 14.36 L20.85 -14.36 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector" data-i="1" data-x="44.26" data-y="352.74" data-r="0" data-sx="1" data-sy="1" transform="translate(44.26 352.74)">
                              <path d="M-24.26 24.26 L-24.26 -24.26 L24.26 24.26 L-24.26 24.26 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                        <g data-l="r top" data-i="2" data-x="135.5" data-y="17" data-r="0" data-sx="1" data-sy="1" transform="translate(135.5 17)">
                          <g transform="translate(-140 -257)">
                            <g data-l="Vector" data-i="2" data-x="107.21" data-y="289.78" data-r="0" data-sx="1" data-sy="1" transform="translate(107.21 289.78)">
                              <g transform="rotate(-45)">
                                <path d="M20.85 -14.36 L-20.85 -14.36 L-20.85 14.36 L20.85 14.36 L20.85 -14.36 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector" data-i="1" data-x="115.74" data-y="281.26" data-r="0" data-sx="1" data-sy="1" transform="translate(115.74 281.26)">
                              <path d="M24.26 -24.26 L24.26 24.26 L-24.26 -24.26 L24.26 -24.26 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                        <g data-l="l top" data-i="1" data-x="15.5" data-y="17" data-r="0" data-sx="1" data-sy="1" transform="translate(15.5 17)">
                          <g transform="translate(-20 -257)">
                            <g data-l="Vector" data-i="2" data-x="52.77" data-y="289.78" data-r="0" data-sx="1" data-sy="1" transform="translate(52.77 289.78)">
                              <g transform="rotate(-45)">
                                <path d="M14.36 -20.85 L-14.36 -20.85 L-14.36 20.85 L14.36 20.85 L14.36 -20.85 Z" fill="currentColor" />
                              </g>
                            </g>
                            <g data-l="Vector" data-i="1" data-x="44.26" data-y="281.26" data-r="0" data-sx="1" data-sy="1" transform="translate(44.26 281.26)">
                              <path d="M-24.26 -24.26 L24.26 -24.26 L-24.26 24.26 L-24.26 -24.26 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-[#004aad] features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-white l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Log audit keamanan
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-note font-hand">
                          Pro
                        </p>
                        <p className="features_card-desc text-lead-semi">
                          Setiap perubahan data tercatat: siapa dan kapan.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 120 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" data-icon="earnings-forecast">
                        <defs>
                          <clipPath id="earnings-forecast-m1">
                            <path d="M-60 60 L-60 -60 L60 -60 L60 60 L-60 60 Z" fill="#000" transform="translate(60 60)" />
                          </clipPath>
                        </defs>
                        <g clipPath="url(#earnings-forecast-m1)">
                          <g data-l="Null 11" data-i="2" data-x="60" data-y="-60.36" data-r="0" data-sx="1" data-sy="1" transform="translate(60 -60.36)">
                            <g data-l="Vector" data-i="5" data-x="0" data-y="120.36" data-r="0" data-sx="1" data-sy="1" transform="translate(0 120.36)">
                              <path d="M47.78 60 C47.78 33.61 26.39 12.22 0 12.22 C-26.39 12.22 -47.78 33.61 -47.78 60 L-60 60 L-60 -60 L-47.78 -60 C-47.78 -33.61 -26.39 -12.22 0 -12.22 C26.39 -12.22 47.78 -33.61 47.78 -60 L60 -60 L60 60 L47.78 60 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 3" data-i="4" data-x="0" data-y="0" data-r="0" data-sx="1" data-sy="1">
                              <path d="M47.78 60 C47.78 33.61 26.39 12.22 0 12.22 C-26.39 12.22 -47.78 33.61 -47.78 60 L-60 60 L-60 -60 L-47.78 -60 C-47.78 -33.61 -26.39 -12.22 0 -12.22 C26.39 -12.22 47.78 -33.61 47.78 -60 L60 -60 L60 60 L47.78 60 Z" fill="currentColor" />
                            </g>
                            <g data-l="Shape Layer 2" data-i="3" data-x="116.5" data-y="-57.41" data-r="0" data-sx="1" data-sy="1" transform="translate(116.5 -57.41)">
                              <g transform="translate(-170.62 117.93)">
                                <rect x="-5.93" y="-2.77" width="11.85" height="5.53" fill="currentColor" />
                              </g>
                              <g transform="translate(-62.57 117.93)">
                                <rect x="-5.93" y="-2.77" width="11.85" height="5.53" fill="currentColor" />
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                  <article className="bg-sky features_card flex aspect-square flex-col justify-between gap-20 overflow-clip rounded-20 p-20 text-black l:aspect-auto l:h-184 l:flex-row-reverse l:items-center s:h-auto s:flex-col s:items-start">
                    <div className="flex flex-col gap-4 l:w-312 l:shrink-0 l:self-start s:w-full">
                      <h3 className="features_card-title">
                        Sistem pajak
                      </h3>
                      <div className="features_card-swap flex flex-col">
                        <p className="features_card-desc text-lead-semi">
                          Perhitungan dan pencatatan pajak perusahaan.
                        </p>
                      </div>
                    </div>
                    <div className="features_icon mt-auto max-w-full" style={{ width: "calc(var(--spacing) * 296 * var(--icon-scale, 1))" }}>
                      <svg data-module="FeatureIcon" className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 296 90" width="296" height="90" data-icon="capacity-check">
                        <defs>
                          <clipPath id="capacity-check-m1">
                            <path d="M105.59 -45 L147.83 -45 L147.83 26.87 L147.83 42.56 L147.83 45 L-147.83 45 L-147.83 42.56 L-147.83 26.87 L-147.83 -45 L-105.59 -45 L-63.35 -45 L-21.12 -45 L21.12 -45 L63.36 -45 L105.59 -45 Z" fill="#000" transform="translate(147.83 45)" />
                          </clipPath>
                        </defs>
                        <g clipPath="url(#capacity-check-m1)">
                          <g data-l="Null 10" data-i="2" data-x="0" data-y="0" data-r="0" data-sx="1" data-sy="1">
                            <g data-l="Vector" data-i="4" data-x="-106.84" data-y="45" data-r="0" data-sx="1" data-sy="1" transform="translate(-106.84 45)">
                              <path d="M105.59 5.75 L105.59 -45 L147.83 -45 L147.83 26.87 L147.83 42.56 L147.83 45 L-147.83 45 L-147.83 42.56 L-147.83 26.87 L-147.83 -45 L-105.59 -45 L-105.59 5.75 C-105.59 17.41 -96.14 26.87 -84.47 26.87 C-72.81 26.87 -63.35 17.41 -63.35 5.75 L-63.35 -45 L-21.12 -45 L-21.12 5.75 C-21.12 17.41 -11.66 26.87 0 26.87 C11.66 26.87 21.12 17.41 21.12 5.75 L21.12 -45 L63.36 -45 L63.36 5.75 C63.36 17.41 72.81 26.87 84.47 26.87 C96.14 26.87 105.59 17.41 105.59 5.75 Z" fill="currentColor" />
                            </g>
                            <g data-l="Vector 2" data-i="3" data-x="147.83" data-y="45" data-r="0" data-sx="1" data-sy="1" transform="translate(147.83 45)">
                              <path d="M105.59 5.75 L105.59 -45 L147.83 -45 L147.83 26.87 L147.83 42.56 L147.83 45 L-147.83 45 L-147.83 42.56 L-147.83 26.87 L-147.83 -45 L-105.59 -45 L-105.59 5.75 C-105.59 17.41 -96.14 26.87 -84.47 26.87 C-72.81 26.87 -63.35 17.41 -63.35 5.75 L-63.35 -45 L-21.12 -45 L-21.12 5.75 C-21.12 17.41 -11.66 26.87 0 26.87 C11.66 26.87 21.12 17.41 21.12 5.75 L21.12 -45 L63.36 -45 L63.36 5.75 C63.36 17.41 72.81 26.87 84.47 26.87 C96.14 26.87 105.59 17.41 105.59 5.75 Z" fill="currentColor" />
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
