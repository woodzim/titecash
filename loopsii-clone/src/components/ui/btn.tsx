/**
 * Tombol pil + panah khas situs (perilaku hover dipasang otomatis oleh runtime `Buttons`
 * lewat `data-module="Button"`).
 */
const ARROW = "M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z"

type BtnProps = {
  href: string
  children: string
  track?: string
  /** Buka di tab baru (tautan WhatsApp, email, dll.). */
  external?: boolean
  /** `light` = tombol putih dengan teks navy, untuk latar gelap. */
  tone?: "dark" | "light"
  className?: string
}

export function Btn({ href, children, track, external, tone = "dark", className = "" }: BtnProps) {
  const solid = tone === "light" ? "bg-white" : "bg-black"
  const ink = tone === "light" ? "text-black" : "text-white"
  const layers = ["bg-sage", "bg-sky", "bg-apricot", "bg-main"]
  return (
    <a
      data-module="Button"
      data-track={track}
      href={href}
      className={`btn flex flex-row ${className}`}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      <div className={`btn_arrow-parent flex justify-center items-center relative ${ink}`}>
        <div className="btn_arrow-icon aspect-square relative z-2 w-12">
          <svg width="100%" height="100%" viewBox="0 0 11 11" fill="none" aria-hidden="true">
            <path d={ARROW} fill="currentColor" />
          </svg>
          <svg width="100%" height="100%" className="absolute inset-0 text-black" viewBox="0 0 11 11" fill="none" aria-hidden="true">
            <path d={ARROW} fill="currentColor" />
          </svg>
        </div>
        <div className="btn_arrow-bg absolute inset-0 z-0">
          <div className={`btn_bg-solid absolute inset-0 ${solid}`} />
          {layers.map((c) => (
            <div key={c} className={`btn_bg-item absolute inset-0 ${c}`} />
          ))}
        </div>
      </div>
      <div className={`btn_text-wrapper px-30 py-18 rounded-full relative ${ink}`}>
        <div className="btn_text relative z-2">{children}</div>
        <div className="btn_text-bg absolute inset-0 z-0">
          <div className={`btn_bg-solid absolute rounded-full inset-0 ${solid}`} />
          {layers.map((c) => (
            <div key={c} className={`btn_bg-item absolute rounded-full ${c}`} />
          ))}
        </div>
      </div>
    </a>
  )
}
