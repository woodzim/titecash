// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function IntroMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="intro relative z-2 flex">
      <div className="container max-w-none relative h-[calc(var(--screen-h)*2.5)] l:h-auto px-cont">
        <div className="intro_sticky flex flex-col min-h-(--screen-h) justify-between pb-100 sticky top-0">
          <div className="grid main-grid items-start gap-y-30 s:gap-y-20">
            <p className="intro_label col-span-3 text-note font-hand leading-1.5 l:col-span-12">
              Apa itu TiteCash
            </p>
            <h2 className="h3 col-start-5 col-span-8 l:col-span-12 l:col-start-1" style={{ fontVariationSettings: "'wght' 500" }}>
              TiteCash membantu perusahaan di Indonesia mengelola seluruh proses keuangan dalam satu sistem. Lebih sedikit rekap, lebih banyak waktu untuk mengembangkan bisnis.
            </h2>
          </div>
          <div className="intro_stage grid main-grid grow items-center">
            <div className="col-start-5 col-span-4 flex justify-center items-center s:col-span-12 s:col-start-1">
              <div className="intro_logo-parent relative w-216 h-216 flex justify-center items-center">
                <div className="intro_logo relative z-1 w-full aspect-square rounded-full flex justify-center items-center">
                  <div className="intro_logo-bg absolute inset-0 -z-1 rounded-full bg-main" />
                  <div className="intro_mark" />
                  <svg className="intro-orbit_track absolute left-1/2 top-1/2 pointer-events-none" style={{ width: "calc(var(--spacing) * 390)", height: "calc(var(--spacing) * 390)", transform: "translate(-50%, -50%)" }} viewBox="0 0 390 390" fill="none" aria-hidden="true">
                    <path id="intro-orbit-path" d="M0,195 a195,195 0 1,0 390,0 a195,195 0 1,0 -390,0" />
                  </svg>
                  <div className="intro-orbit_item absolute" style={{ left: "calc(var(--spacing) * 69)", top: "calc(var(--spacing) * -171)", width: "calc(var(--spacing) * 133)", height: "calc(var(--spacing) * 133)" }}>
                    <div className="intro-orbit_shape w-full h-full rounded-full" style={{ backgroundColor: "var(--color-steel)", transform: "rotate(-300deg)" }} />
                    <div className="intro-orbit_icon absolute inset-0 flex justify-center items-center text-black">
                      <svg aria-hidden="true" style={{ width: "calc(var(--spacing) * 13)", height: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 16" width="13" height="16">
                        <path d="M0 0H8V5H13V16H0ZM10 0L13 3H10ZM3 8H10V10H3ZM3 12H8V14H3Z" fill="currentColor" fillRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="intro-orbit_item absolute" style={{ left: "calc(var(--spacing) * 181)", top: "calc(var(--spacing) * -77)", width: "calc(var(--spacing) * 140)", height: "calc(var(--spacing) * 140)" }}>
                    <div className="intro-orbit_shape w-full h-full rounded-full" style={{ backgroundColor: "var(--color-lime-light)" }} />
                    <div className="intro-orbit_icon absolute inset-0 flex justify-center items-center text-black">
                      <svg aria-hidden="true" style={{ width: "calc(var(--spacing) * 14)", height: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 16" width="14" height="16">
                        <path d="M2 0H12V3H2ZM0 5H14V7L7.75 15.04V10.8A1.5 1.5 0 1 0 6.25 10.8V15.04L0 7Z" fill="currentColor" />
                      </svg>
                    </div>
                  </div>
                  <div className="intro-orbit_item absolute" style={{ left: "calc(var(--spacing) * 248)", top: "calc(var(--spacing) * 62)", width: "calc(var(--spacing) * 110)", height: "calc(var(--spacing) * 110)" }}>
                    <div className="intro-orbit_shape w-full h-full" style={{ backgroundColor: "var(--color-apricot)", transform: "rotate(-38deg)" }} />
                    <div className="intro-orbit_icon absolute inset-0 flex justify-center items-center text-black">
                      <svg aria-hidden="true" style={{ width: "calc(var(--spacing) * 16)", height: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16">
                        <path d="M0 2H3V0H5V2H11V0H13V2H16V16H0ZM2 7H14V14H2ZM4 9H7V12H4Z" fill="currentColor" fillRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="intro-orbit_item absolute" style={{ left: "calc(var(--spacing) * 211)", top: "calc(var(--spacing) * 203)", width: "calc(var(--spacing) * 110)", height: "calc(var(--spacing) * 110)" }}>
                    <div className="intro-orbit_shape w-full h-full" style={{ backgroundColor: "var(--color-sky)" }} />
                    <div className="intro-orbit_icon absolute inset-0 flex justify-center items-center text-black">
                      <svg aria-hidden="true" style={{ width: "calc(var(--spacing) * 16)", height: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16">
                        <path d="M0 9.38296C0.70385 13.0935 3.96388 15.8992 7.87916 15.8992C12.3085 15.8992 15.8992 12.3085 15.8992 7.87916C15.8992 3.96388 13.0935 0.70385 9.38296 0V6.87666C9.38296 8.26086 8.26086 9.38296 6.87666 9.38296H0Z" fill="currentColor" />
                      </svg>
                    </div>
                  </div>
                  <div className="intro-orbit_item absolute" style={{ left: "calc(var(--spacing) * 60)", top: "calc(var(--spacing) * 238)", width: "calc(var(--spacing) * 119)", height: "calc(var(--spacing) * 119)" }}>
                    <div className="intro-orbit_shape w-full h-full" style={{ backgroundColor: "var(--color-sage)", transform: "rotate(-77deg)" }} />
                    <div className="intro-orbit_icon absolute inset-0 flex justify-center items-center text-black">
                      <svg aria-hidden="true" style={{ width: "calc(var(--spacing) * 12)", height: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 20" width="12" height="20">
                        <path d="M0 0L0.0100002 6L4 10L0.0100002 14.01L0 20H12V14L8 10L12 6.01V0H0ZM10 14.5V18H2V14.5L6 10.5L10 14.5Z" fill="currentColor" />
                      </svg>
                    </div>
                  </div>
                  <div className="intro-orbit_item absolute" style={{ left: "calc(var(--spacing) * -102)", top: "calc(var(--spacing) * 188)", width: "calc(var(--spacing) * 140)", height: "calc(var(--spacing) * 140)" }}>
                    <div className="intro-orbit_shape w-full h-full rounded-full" style={{ backgroundColor: "var(--color-main)" }} />
                    <div className="intro-orbit_icon absolute inset-0 flex justify-center items-center text-black">
                      <svg aria-hidden="true" style={{ width: "calc(var(--spacing) * 16)", height: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16">
                        <path d="M8 0A8 8 0 0 1 16 8A8 8 0 0 1 8 16H0V8A8 8 0 0 1 8 0ZM2.75 8A1.25 1.25 0 1 0 5.25 8A1.25 1.25 0 1 0 2.75 8ZM6.75 8A1.25 1.25 0 1 0 9.25 8A1.25 1.25 0 1 0 6.75 8ZM10.75 8A1.25 1.25 0 1 0 13.25 8A1.25 1.25 0 1 0 10.75 8Z" fill="currentColor" fillRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="intro-orbit_item absolute" style={{ left: "calc(var(--spacing) * -142)", top: "calc(var(--spacing) * 43)", width: "calc(var(--spacing) * 110)", height: "calc(var(--spacing) * 110)" }}>
                    <div className="intro-orbit_shape w-full h-full" style={{ backgroundColor: "var(--color-apricot)", transform: "rotate(-38deg)" }} />
                    <div className="intro-orbit_icon absolute inset-0 flex justify-center items-center text-black">
                      <svg aria-hidden="true" style={{ width: "calc(var(--spacing) * 16)", height: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16">
                        <path d="M9.6 16L16 0L0 6.4L3.73 10.13L12.8 3.2L5.87 12.27Z" fill="currentColor" />
                      </svg>
                    </div>
                  </div>
                  <div className="intro-orbit_item absolute" style={{ left: "calc(var(--spacing) * -65)", top: "calc(var(--spacing) * -99)", width: "calc(var(--spacing) * 110)", height: "calc(var(--spacing) * 110)" }}>
                    <div className="intro-orbit_shape w-full h-full" style={{ backgroundColor: "var(--color-sky)" }} />
                    <div className="intro-orbit_icon absolute inset-0 flex justify-center items-center text-black">
                      <svg aria-hidden="true" style={{ width: "calc(var(--spacing) * 16)", height: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10" width="16" height="10">
                        <path d="M0 0H16V10H0ZM5.5 5A2.5 2.5 0 1 0 10.5 5A2.5 2.5 0 1 0 5.5 5ZM2 5A1 1 0 1 0 4 5A1 1 0 1 0 2 5ZM12 5A1 1 0 1 0 14 5A1 1 0 1 0 12 5Z" fill="currentColor" fillRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="intro_note max-w-[26ch] col-start-9 col-span-4 text-xl l:col-span-9 l:col-start-4 l:max-w-483 s:col-span-12 s:col-start-1 s:max-w-none">
              Setiap bulan, keuangan berjalan dalam siklus yang sama. TiteCash menjaganya tetap bergerak, jadi Anda tidak perlu memikirkan langkah berikutnya.
            </p>
          </div>
          <div className="intro_overlay absolute pointer-events-none inset-y-0 -inset-x-cont z-2" />
        </div>
      </div>
    </section>
  )
}
