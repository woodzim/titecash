// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function OutroMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="outro relative z-2 pb-100">
      <div className="container max-w-none px-cont">
        <h2 className="sr-only">
          Keuangan rapi, bisnis melaju
        </h2>
        <div className="outro_title pt-[4em] text-[#001027]" aria-hidden="true" style={{ "--px": "1" }}>
          <div className="outro_line flex justify-between" data-footer-open="top 10%">
            <div>
              Keuangan
            </div>
            <div className="[transform:translate3d(0,calc(var(--px)*var(--wave,1)*-3em),0)]">
              rapi,
            </div>
            <div className="[transform:translate3d(0,calc(var(--px)*var(--wave,1)*-3em),0)]">
              bisnis
            </div>
            <div>
              melaju
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
