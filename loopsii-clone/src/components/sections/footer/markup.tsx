// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

/**
 * Pemicu latar footer WebGL. Di situs acuan ada `data-footer-video` (video berisi orang);
 * di sini diganti sumber figur prosedural yang digambar canvas (lihat canvas/gl/figures.ts).
 */
export function FooterMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="relative min-h-(--screen-h)" data-footer-trigger="" data-footer-source="procedural" />
  )
}
