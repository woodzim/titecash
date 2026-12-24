// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function PricingMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} id="pricing" className="pricing relative z-3 py-section s:py-80" data-pricing="" data-pricing-plans={"{\"monthly\":{\"title\":\"Paket bulanan\",\"amount\":\"Rp299 rb\",\"period\":\"/ bulan\",\"note\":\"\",\"color\":\"#fdac58\"},\"yearly\":{\"title\":\"Paket tahunan\",\"amount\":\"Rp249 rb\",\"period\":\"/ bulan\",\"note\":\"ditagih Rp2.990.000 per tahun\",\"color\":\"#d6e3f7\"}}"}>
      <canvas className="pricing_canvas pointer-events-none fixed inset-0 z-10" data-pricing-canvas="" aria-hidden="true" />
      <canvas className="pricing_canvas pointer-events-none absolute top-0 left-0 z-10" data-pricing-stage="" aria-hidden="true" />
      <div className="container max-w-none px-cont">
        <div className="flex flex-col items-center gap-74 text-center l:gap-40 s:gap-24">
          <h2 className="h2 pricing_title max-w-691 l:max-w-480 s:max-w-300">
            Business Pro. Semua fitur inti.
          </h2>
          <div className="pricing_toggle flex items-center gap-18 s:gap-10">
            <button className="pricing_option is-active" type="button" data-plan="monthly">
              Bulanan
            </button>
            <button className="pricing_switch relative h-40 w-85 rounded-20 border border-black s:h-28 s:w-60 s:rounded-14" type="button" role="switch" aria-checked="false" aria-label="Tagih tahunan" data-switch="">
              <span className="pricing_knob absolute top-3 left-3 size-32 rounded-full bg-black s:top-2 s:left-2 s:size-22" />
            </button>
            <button className="pricing_option" type="button" data-plan="yearly">
              Tahunan
            </button>
            <span className="pricing_save text-note font-hand whitespace-nowrap">
              Hemat 17%
            </span>
          </div>
        </div>
        <div className="mx-auto mt-40 w-1070 l:mt-32 l:w-full">
          <div className="pricing_cards flex l:flex-col l:gap-10">
            <div className="pricing_sheet relative aspect-[535/530] w-535 shrink-0 rounded-20 l:w-full" data-pricing-sheet="" style={{ "--sheet": "#fdac58", "--sheet-next": "#d6e3f7" }}>
              <div className="pricing_price absolute inset-0 flex flex-col justify-between p-40 s:p-24 is-active" data-plan-price="monthly" aria-hidden="false">
                <p className="pricing_card-title">
                  Paket bulanan
                </p>
                <div className="flex flex-col items-start">
                  <p className="flex items-end gap-4">
                    <span className="pricing_amount">
                      Rp299 rb
                    </span>
                    <span className="pricing_period py-12">
                      / bulan
                    </span>
                  </p>
                </div>
              </div>
              <div className="pricing_price absolute inset-0 flex flex-col justify-between p-40 s:p-24 pb-32 s:pb-20" data-plan-price="yearly" aria-hidden="true">
                <p className="pricing_card-title">
                  Paket tahunan
                </p>
                <div className="flex flex-col items-start">
                  <p className="flex items-end gap-4">
                    <span className="pricing_amount">
                      Rp249 rb
                    </span>
                    <span className="pricing_period py-12">
                      / bulan
                    </span>
                  </p>
                  <p className="pricing_note self-end py-12">
                    ditagih Rp2.990.000 per tahun
                  </p>
                </div>
              </div>
            </div>
            <div className="pricing_panel flex aspect-[535/530] w-535 shrink-0 flex-col justify-between rounded-20 bg-white p-40 l:aspect-auto l:w-full l:gap-40 l:p-30 s:p-24">
              <p className="pricing_card-title">
                Yang Anda dapatkan
              </p>
              <ul className="flex flex-col divide-y divide-black/20">
                <li className="text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    3 perusahaan, 10 pengguna &amp; 10 GB storage
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    2.500 transaksi per bulan
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Manajemen kas kecil &amp; pengeluaran
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Approval multi-level
                  </span>
                </li>
                <li className="text-copy leading-1.4 flex items-start gap-15 py-16 first:pt-0 last:pb-0 l:py-10">
                  <span className="flex h-[1lh] shrink-0 items-center" aria-hidden="true">
                    <span className="size-[0.5em] bg-black s:size-[0.375em]" />
                  </span>
                  <span>
                    Laporan keuangan, kas &amp; log audit
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <a className="pricing_cta relative mt-10 flex h-64 w-full items-center justify-between rounded-20 px-40 text-white s:px-24" href="#" data-module="Button" data-track="pricing-signup">
            <div className="btn_text-wrapper absolute inset-0 z-0">
              <div className="btn_bg-solid absolute inset-0 bg-black" />
              <div className="btn_bg-item absolute inset-0 bg-sage" />
              <div className="btn_bg-item absolute inset-0 bg-sky" />
              <div className="btn_bg-item absolute inset-0 bg-apricot" />
              <div className="btn_bg-item absolute inset-0 bg-main" />
            </div>
            <div className="btn_text relative z-2">
              Pilih Paket
            </div>
            <div className="btn_arrow-parent relative z-2 flex h-full items-center justify-end" aria-hidden="true">
              <div className="btn_arrow-icon relative aspect-square w-12">
                <svg width="100%" height="100%" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                </svg>
                <svg width="100%" height="100%" className="absolute inset-0 text-black" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                </svg>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
