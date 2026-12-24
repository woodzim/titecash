// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

/**
 * `canvas.canvas` dibuat oleh komponen (lihat index.tsx) supaya setiap mount (Strict Mode/HMR)
 * mendapat konteks WebGL baru dan yang lama bisa dilepas dengan bersih.
 */
export function CanvasMarkup({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      className="canvas_parent fixed left-0 top-0 right-0 h-(--screen-h) pointer-events-none"
      aria-hidden="true"
    />
  )
}
