// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function CookiesMarkup({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className="cookies pointer-events-none fixed bottom-30 left-30 z-9 w-[calc(100vw-var(--spacing)*60)] max-w-460 l:bottom-20 l:left-20 l:w-[calc(100vw-var(--spacing)*40)]" data-module="Cookies" role="region" aria-label="Pemberitahuan cookie">
      <div className="cookies_card pointer-events-auto flex items-center gap-20 rounded-20 bg-white py-15 pr-15 pl-25 shadow-[0_4px_45px_rgba(0,0,0,0.08)] s:pl-20">
        <p className="cookies_text flex-1">
          {"Kami memakai cookie agar situs tetap berjalan dan untuk memahami cara situs digunakan. "}
          <a href="#" data-track="cookies-privacy" className="go underline underline-offset-2">
            Kebijakan Privasi
          </a>
        </p>
        <button type="button" data-track="cookies-ok" className="cookies_ok flex h-44 shrink-0 cursor-pointer items-center rounded-full border border-black px-24 s:h-36 s:px-18">
          OK
        </button>
      </div>
    </div>
  )
}
