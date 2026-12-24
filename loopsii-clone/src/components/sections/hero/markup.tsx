// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function HeroMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <header ref={ref}>
      <div className="container max-w-none px-cont">
        <div className="hero h-(--screen-h) flex flex-col l:h-auto">
          <div className="hero_top grid main-grid pb-25 flex-none relative">
            <h1 className="sr-only">
              TiteCash, platform keuangan all-in-one untuk perusahaan
            </h1>
            <div className="col-span-8 flex flex-col h1 l:col-span-12" aria-hidden="true">
              <div className="hero_split">
                Satu aplikasi
              </div>
              <div className="flex flex-row">
                <div className="pr-[0.2em]">
                  untuk
                </div>
                <div className="hero_titles relative">
                  <div className="hero_title">
                    kas kecil
                  </div>
                  <div className="hero_title">
                    reimburse
                  </div>
                  <div className="hero_title">
                    approval
                  </div>
                  <div className="hero_title">
                    payroll
                  </div>
                  <div className="hero_title">
                    invoice
                  </div>
                  <div className="hero_title">
                    jurnal
                  </div>
                  <div className="hero_title">
                    pajak
                  </div>
                  <div className="hero_title">
                    laporan kas
                  </div>
                  <div className="hero_title">
                    pengeluaran
                  </div>
                  <div className="hero_title">
                    slip gaji
                  </div>
                  <div className="hero_title">
                    anggaran
                  </div>
                  <div className="hero_title">
                    log audit
                  </div>
                  <div className="hero_title">
                    cabang
                  </div>
                </div>
              </div>
            </div>
            <h2 className="text-xl hero_split col-span-4 self-end max-w-[20em] l:col-span-12 l:max-w-473" data-module="Title">
              Platform keuangan all-in-one untuk perusahaan. Seperti manajer keuangan pribadi, TiteCash menghubungkan kas, approval, gaji, dan laporan Anda.
            </h2>
            <div className="hero_top-line absolute bottom-0 left-ncont right-ncont h-px bg-border" />
          </div>
          <div className="hero_bottom-wrapper grow grid main-grid relative l:pt-95 s:pt-55">
            <div className="hero_bottom self-end col-span-10 col-start-2 relative l:col-span-12 l:col-start-1">
              <div className="hero_grid grid-lines" />
              <div className="hero-el-clip">
                <div className="hero-el" style={{ "--cols": "21" }}>
                  <div className="hero-el_cell" style={{ gridColumn: "6", gridRow: "1" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-sky)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "7", gridRow: "1" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="#004aad" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "8", gridRow: "1" }} data-shape="triBr">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M100,0 V100 H0 Z" fill="var(--color-coral)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "10", gridRow: "1" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-main)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "11", gridRow: "1" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "12", gridRow: "1" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-main)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "13", gridRow: "1" }} data-shape="diamond">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M50,0 L100,50 L50,100 L0,50 Z" fill="var(--color-coral)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "14", gridRow: "1" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-apricot)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "7", gridRow: "2" }} data-shape="circle">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M50,0 C77.61,0 100,22.39 100,50 C100,77.61 77.61,100 50,100 C22.39,100 0,77.61 0,50 C0,22.39 22.39,0 50,0 Z" fill="var(--color-main)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "8", gridRow: "2" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-apricot)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "9", gridRow: "2" }} data-shape="triTl">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 L0,100 Z" fill="var(--color-coral)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "10", gridRow: "2" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-sky)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "12", gridRow: "2" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-sky)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "13", gridRow: "2" }} data-shape="quarter">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V44.7 C100,75.25 75.25,100 44.7,100 H0 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "14", gridRow: "2" }} data-shape="quarter">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V44.7 C100,75.25 75.25,100 44.7,100 H0 Z" fill="#004aad" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "15", gridRow: "2" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-main)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "6", gridRow: "3" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "7", gridRow: "3" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-lime-light)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "9", gridRow: "3" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "10", gridRow: "3" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-coral)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "11", gridRow: "3" }} data-shape="arch">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,100 V50 C0,22.39 22.39,0 50,0 C77.61,0 100,22.39 100,50 V100 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "12", gridRow: "3" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-lime-light)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "13", gridRow: "3" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-sky)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "14", gridRow: "3" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-main)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell" style={{ gridColumn: "16", gridRow: "3" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-lime-light)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "1", gridRow: "2" }} data-shape="triTl">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 L0,100 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "1", gridRow: "3" }} data-shape="scoopBr">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V50 C72.39,50 50,72.39 50,100 H0 Z" fill="var(--color-coral)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "2", gridRow: "2" }} data-shape="scoopTl">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M50,0 H100 V100 H0 V50 C27.61,50 50,27.61 50,0 Z" fill="var(--color-lime-light)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "2", gridRow: "3" }} data-shape="scoopBl">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H50 C50,72.39 27.61,50 0,50 Z" fill="var(--color-main)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "3", gridRow: "1" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-lime-light)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "4", gridRow: "1" }} data-shape="triBl">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 V100 H100 Z" fill="#004aad" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "4", gridRow: "2" }} data-shape="scoopTr">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H50 C50,27.61 72.39,50 100,50 V100 H0 Z" fill="var(--color-apricot)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "4", gridRow: "3" }} data-shape="scoopTr">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H50 C50,27.61 72.39,50 100,50 V100 H0 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "5", gridRow: "1" }} data-shape="circle">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M50,0 C77.61,0 100,22.39 100,50 C100,77.61 77.61,100 50,100 C22.39,100 0,77.61 0,50 C0,22.39 22.39,0 50,0 Z" fill="var(--color-apricot)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "5", gridRow: "3" }} data-shape="quarter">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V44.7 C100,75.25 75.25,100 44.7,100 H0 Z" fill="var(--color-main)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "17", gridRow: "1" }} data-shape="scoopTl">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M50,0 H100 V100 H0 V50 C27.61,50 50,27.61 50,0 Z" fill="var(--color-coral)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "17", gridRow: "2" }} data-shape="triBr">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M100,0 V100 H0 Z" fill="var(--color-lime-light)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "17", gridRow: "3" }} data-shape="quarter">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V44.7 C100,75.25 75.25,100 44.7,100 H0 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "18", gridRow: "1" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-coral)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "18", gridRow: "2" }} data-shape="circle">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M50,0 C77.61,0 100,22.39 100,50 C100,77.61 77.61,100 50,100 C22.39,100 0,77.61 0,50 C0,22.39 22.39,0 50,0 Z" fill="var(--color-apricot)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "18", gridRow: "3" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="#004aad" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "19", gridRow: "2" }} data-shape="triTl">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 L0,100 Z" fill="var(--color-coral)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "20", gridRow: "1" }} data-shape="scoopBr">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V50 C72.39,50 50,72.39 50,100 H0 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "20", gridRow: "2" }} data-shape="square">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,0 H100 V100 H0 Z" fill="var(--color-sage)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_filler" style={{ gridColumn: "20", gridRow: "3" }} data-shape="triBr">
                    <svg className="hero-el_svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M100,0 V100 H0 Z" fill="var(--color-lime-light)" />
                    </svg>
                  </div>
                  <div className="hero-el_cell hero-el_loop hero-el_circle bg-main invisible l:visible" style={{ gridColumn: "11", gridRow: "2" }}>
                    <div className="hero-el_mark" style={{ width: "44%", aspectRatio: "300 / 330" }} />
                  </div>
                </div>
              </div>
              <div className="hero_bottom-absolute-parent absolute inset-0">
                <div className="hero_bottom-lines absolute inset-0">
                  <div className="hero_bottom-x-line absolute -left-[100vw] -right-[100vw] h-px bg-border -bottom-px" />
                  <div className="hero_bottom-x-line absolute -left-[100vw] -right-[100vw] h-px bg-border -top-px" />
                  <div className="hero_bottom-y-line -left-px absolute w-px bg-border" />
                  <div className="hero_bottom-y-line -right-px absolute w-px bg-border" />
                </div>
                <div className="hero_labels absolute inset-0 z-2">
                  <div className="hero_label absolute -left-[0.5px] -top-[0.5px] -translate-x-1/2 -translate-y-1/2">
                    <div className="hero_label-dot size-8 bg-black s:size-6" />
                    <div className="hero_label-text absolute label bottom-12 right-12 l:right-auto l:left-12">
                      Kas Kecil
                    </div>
                  </div>
                  <div className="hero_label absolute -right-[0.5px] -top-[0.5px] translate-x-1/2 -translate-y-1/2">
                    <div className="hero_label-dot size-8 bg-black s:size-6" />
                    <div className="hero_label-text absolute label bottom-12 left-12 text-nowrap l:left-auto l:right-12">
                      Approval
                    </div>
                  </div>
                  <div className="hero_label absolute -right-[0.5px] -bottom-[0.5px] translate-x-1/2 translate-y-1/2">
                    <div className="hero_label-dot size-8 bg-black s:size-6" />
                    <div className="hero_label-text absolute label top-12 left-12 l:left-auto l:right-12">
                      Payroll
                    </div>
                  </div>
                  <div className="hero_label absolute -left-[0.5px] -bottom-[0.5px] -translate-x-1/2 translate-y-1/2">
                    <div className="hero_label-dot size-8 bg-black s:size-6" />
                    <div className="hero_label-text absolute label top-12 right-12 l:right-auto l:left-12">
                      Invoice
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
