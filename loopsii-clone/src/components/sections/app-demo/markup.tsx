// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function AppDemoMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="app-demo relative max-[1024px]:hidden app-demo--pinned z-2 -mt-(--screen-h)" data-app-demo="">
      <div className="app-demo_track">
        <div className="container max-w-none app-demo_intro px-cont">
          <div className="app-demo_title flex flex-col items-center text-center text-black">
            <div className="app-demo_heading relative self-stretch">
              <p className="h2 absolute" role="heading" aria-level={2}>
                <span>
                  Karena itulah TiteCash
                </span>
                <span>
                  {" hadir"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container max-w-none px-cont">
        <div className="app-demo_stage relative" translate="no">
          <div data-module="AppDemoMount" data-now="1797992526047" data-armed="">
            <div role="region" aria-label="Contoh ruang kerja TiteCash" data-track="demo" data-nosnippet="" className="adm is-armed">
              <div className="adm-zoom">
                <div className="adm-plates svelte-vk84kq" aria-hidden="true">
                  <span className="adm-plate adm-plate--sky svelte-vk84kq" />
                  <span className="adm-plate adm-plate--lime svelte-vk84kq" />
                  <span className="adm-plate adm-plate--coral svelte-vk84kq" />
                  <span className="adm-plate adm-plate--sage svelte-vk84kq" />
                  <span className="adm-plate adm-plate--apricot svelte-vk84kq" />
                </div>
                <div className="adm-frame svelte-vk84kq">
                  <div className="adm-canvas">
                    {/* Isi ruang aplikasi (snapshot) dipasang oleh demo.ts. */}
                    <div className="adm-host absolute inset-0" suppressHydrationWarning />
                    <div className="tour svelte-17ioi9x" aria-live="polite" />
                  </div>
                </div>
                <div className="adm-notice-host" suppressHydrationWarning />
                <button type="button" className="tour-again svelte-1dirlf5" data-track="demo-tour-again" hidden>
                  <span>Lihat tur</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="app-demo_cta relative">
          <div className="dash-cta dash-cta--inline relative" data-button-frame="">
            <span className="dash-cta_ring" aria-hidden="true">
              <span className="dash-cta_line dash-cta_line--black" />
              <span className="dash-cta_line dash-cta_line--sage" />
              <span className="dash-cta_line dash-cta_line--sky" />
              <span className="dash-cta_line dash-cta_line--apricot" />
              <span className="dash-cta_line dash-cta_line--main" />
            </span>
            <span className="dash-cta_ring dash-cta_ring--mid" aria-hidden="true">
              <span className="dash-cta_line dash-cta_line--black" />
              <span className="dash-cta_line dash-cta_line--sage" />
              <span className="dash-cta_line dash-cta_line--sky" />
              <span className="dash-cta_line dash-cta_line--apricot" />
              <span className="dash-cta_line dash-cta_line--main" />
            </span>
            <span className="dash-cta_ring dash-cta_ring--late" aria-hidden="true">
              <span className="dash-cta_line dash-cta_line--black" />
              <span className="dash-cta_line dash-cta_line--sage" />
              <span className="dash-cta_line dash-cta_line--sky" />
              <span className="dash-cta_line dash-cta_line--apricot" />
              <span className="dash-cta_line dash-cta_line--main" />
            </span>
            <span className="dash-cta_ring dash-cta_ring--end" aria-hidden="true">
              <span className="dash-cta_line dash-cta_line--black" />
              <span className="dash-cta_line dash-cta_line--sage" />
              <span className="dash-cta_line dash-cta_line--sky" />
              <span className="dash-cta_line dash-cta_line--apricot" />
              <span className="dash-cta_line dash-cta_line--main" />
            </span>
            <div className="dash-cta_box relative flex border border-solid border-transparent p-20">
              <span className="dash-cta_line dash-cta_line--black" aria-hidden="true" />
              <span className="dash-cta_line dash-cta_line--sage" aria-hidden="true" />
              <span className="dash-cta_line dash-cta_line--sky" aria-hidden="true" />
              <span className="dash-cta_line dash-cta_line--apricot" aria-hidden="true" />
              <span className="dash-cta_line dash-cta_line--main" aria-hidden="true" />
              <a data-module="Button" data-track="dashboard-signup" href="#" className="btn flex flex-row">
                <div className="btn_arrow-parent flex justify-center items-center text-white relative">
                  <div className="btn_arrow-icon aspect-square relative z-2 w-12">
                    <svg width="100%" height="100%" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                    </svg>
                    <svg width="100%" height="100%" className="absolute inset-0 text-black" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="btn_arrow-bg absolute inset-0 z-0">
                    <div className="btn_bg-solid absolute inset-0 bg-black" />
                    <div className="btn_bg-item absolute inset-0 bg-sage" />
                    <div className="btn_bg-item absolute inset-0 bg-sky" />
                    <div className="btn_bg-item absolute inset-0 bg-apricot" />
                    <div className="btn_bg-item absolute inset-0 bg-main" />
                  </div>
                </div>
                <div className="btn_text-wrapper px-30 py-18 text-white rounded-full relative">
                  <div className="btn_text relative z-2">
                    Mulai Gratis
                  </div>
                  <div className="btn_text-bg absolute inset-0 z-0">
                    <div className="btn_bg-solid absolute rounded-full inset-0 bg-black" />
                    <div className="btn_bg-item absolute rounded-full bg-sage" />
                    <div className="btn_bg-item absolute rounded-full bg-sky" />
                    <div className="btn_bg-item absolute rounded-full bg-apricot" />
                    <div className="btn_bg-item absolute rounded-full bg-main" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
