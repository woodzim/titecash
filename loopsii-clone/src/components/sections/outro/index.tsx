"use client"

import { app } from "@/lib/app"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { useRef } from "react"
import { OutroMarkup } from "./markup"

/** Jarak minimum antar kata (em) sebelum judul dikecilkan agar muat satu baris. */
const MIN_GAP = 0.25

/**
 * Outro "Keuangan rapi, bisnis melaju": kata-kata tersusun bergelombang (`--px` x `--wave`)
 * lalu meluruskan diri saat di-scroll sampai baris menyentuh atas layar (footer mulai terbuka).
 */
export function Outro() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = ref.current
      const title = root?.querySelector<HTMLElement>(".outro_title")
      const line = root?.querySelector<HTMLElement>(".outro_line")
      if (!title || !line) return

      let tween: gsap.core.Tween | null = null
      let st: ScrollTrigger | null = null

      const fit = () => {
        title.style.removeProperty("font-size")
        const words = [...line.children] as HTMLElement[]
        const size = parseFloat(getComputedStyle(title).fontSize)
        const total = words.reduce((sum, w) => sum + w.getBoundingClientRect().width, 0)
        const room = line.clientWidth - MIN_GAP * size * (words.length - 1)
        if (total > room) title.style.fontSize = `${(size * room) / total}px`
      }

      const build = () => {
        st?.kill()
        tween?.kill()
        tween = gsap.fromTo(title, { "--px": 1 }, { "--px": 0, ease: "none", paused: true })
        st = ScrollTrigger.create({
          trigger: title,
          start: "top bottom",
          endTrigger: line,
          end: "top top",
          scrub: true,
          animation: tween,
        })
      }

      fit()
      build()
      const off = app.on("resize", () => {
        fit()
        build()
      })
      // Ukur ulang setelah font selesai dimuat (lebar kata berubah).
      let alive = true
      document.fonts?.ready.then(() => {
        if (alive) fit()
      })

      return () => {
        alive = false
        off()
        st?.kill()
        tween?.kill()
        title.style.removeProperty("font-size")
      }
    },
    { scope: ref },
  )

  return <OutroMarkup ref={ref} />
}
