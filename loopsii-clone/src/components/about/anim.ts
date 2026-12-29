"use client"

import { useEffect, type RefObject } from "react"
import { app } from "@/lib/app"
import { gsap, SplitText } from "@/lib/gsap"

/**
 * Jalankan `setup` di dalam gsap.context setelah halaman siap ("loaded"), lalu bersihkan semua
 * tween/ScrollTrigger/SplitText saat komponen dilepas. Dilewati bila pengguna memilih reduced motion.
 */
export function useSectionAnim<T extends HTMLElement>(ref: RefObject<T | null>, setup: (root: T) => void) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    let ctx: gsap.Context | null = null
    const off = app.when("loaded", () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      ctx = gsap.context(() => setup(root), root)
    })
    return () => {
      off()
      ctx?.revert()
    }
    // setup sengaja hanya dibaca sekali saat mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref])
}

/**
 * Pola muncul standar:
 *  - `[data-reveal="lines"]`: baris teks naik dari balik mask.
 *  - `[data-reveal="fade"]`: elemen naik sambil memudar masuk.
 * `data-delay` (detik) menunda animasi elemen tersebut.
 */
export function reveals(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.3,
          stagger: 0.09,
          delay: Number(el.dataset.delay) || 0,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }),
    })
  })
  root.querySelectorAll<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
    gsap.from(el, {
      y: 40,
      autoAlpha: 0,
      duration: 1.2,
      delay: Number(el.dataset.delay) || 0,
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    })
  })
}
