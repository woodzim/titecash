// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function LoaderMarkup({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className="loader fixed inset-0 z-5" data-loader="" aria-hidden="true">
      <div className="loader_sheet absolute inset-0 bg-main" />
      <div className="loader_box absolute">
        <div className="loader_line loader_line-x absolute -left-[100vw] -right-[100vw] -top-px h-px" />
        <div className="loader_line loader_line-x absolute -left-[100vw] -right-[100vw] -bottom-px h-px" />
        <div className="loader_line loader_line-y absolute -top-[100vh] -bottom-[100vh] -left-px w-px" />
        <div className="loader_line loader_line-y absolute -top-[100vh] -bottom-[100vh] -right-px w-px" />
        <div className="loader_frame absolute -inset-px border border-black" />
        <div className="loader_dot absolute -left-[0.5px] -top-[0.5px] size-8 bg-black s:size-6" />
        <div className="loader_dot absolute -right-[0.5px] -top-[0.5px] size-8 bg-black s:size-6" />
        <div className="loader_dot absolute -right-[0.5px] -bottom-[0.5px] size-8 bg-black s:size-6" />
        <div className="loader_dot absolute -left-[0.5px] -bottom-[0.5px] size-8 bg-black s:size-6" />
      </div>
      <div className="loader_counter absolute bottom-40 text-note font-hand" translate="no">
        <span className="loader_counter-value">
          000
        </span>
        {" %"}
      </div>
    </div>
  )
}
