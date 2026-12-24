"use client"

import { useEffect } from "react"
import { app } from "@/lib/app"
import { gsap, SplitText } from "@/lib/gsap"

const MAX_WEIGHT = 900
const REACH = 0.9

type Char = { el: HTMLElement; to: (v: number) => void }

/**
 * data-module="WeightHover": tebal huruf mengikuti jarak kursor (huruf terdekat paling tebal).
 * data-module="Title" di situs acuan tidak melakukan apa pun, jadi tidak perlu ditangani.
 */
class WeightHover {
  private destroyed = false
  private split: SplitText | null = null
  private chars: Char[] | null = null
  private base = 400
  private offResize: () => void

  constructor(private el: HTMLElement) {
    el.addEventListener("mouseenter", this.onMove)
    el.addEventListener("mousemove", this.onMove)
    el.addEventListener("mouseleave", this.onLeave)
    void document.fonts.ready.then(() => this.build())
    this.offResize = app.on("resize", () => this.build())
  }

  private onMove = (e: MouseEvent) => {
    if (!this.chars) return
    const reach = this.el.offsetWidth * REACH
    for (const c of this.chars) {
      const r = c.el.getBoundingClientRect()
      const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2)
      c.to(this.base + (MAX_WEIGHT - this.base) * Math.max(0, 1 - d / reach))
    }
  }

  private onLeave = () => this.chars?.forEach((c) => c.to(this.base))

  build() {
    if (this.destroyed) return
    this.split?.revert()
    this.chars = null
    if (!this.el.offsetWidth) return
    const m = getComputedStyle(this.el).fontVariationSettings.match(/wght"?\s+([\d.]+)/)
    this.base = m ? parseFloat(m[1]) : 400
    this.split = new SplitText(this.el, { type: "chars" })
    const els = this.split.chars as HTMLElement[]
    const widths = els.map((c) => c.getBoundingClientRect().width)
    this.chars = els.map((c, i) => {
      const state = { weight: this.base }
      c.style.width = widths[i] + "px"
      c.style.textAlign = "center"
      return {
        el: c,
        to: gsap.quickTo(state, "weight", {
          duration: 0.3,
          ease: "power2.out",
          onUpdate: () => {
            c.style.fontVariationSettings = `'wght' ${state.weight}`
          },
        }),
      }
    })
  }

  destroy() {
    if (this.destroyed) return
    this.destroyed = true
    this.el.removeEventListener("mouseenter", this.onMove)
    this.el.removeEventListener("mousemove", this.onMove)
    this.el.removeEventListener("mouseleave", this.onLeave)
    this.offResize()
    this.split?.revert()
  }
}

export function WeightHovers() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce) return
    const list = [...document.querySelectorAll<HTMLElement>('[data-module~="WeightHover"]')].map(
      (el) => new WeightHover(el),
    )
    // Elemen yang tersembunyi saat awal (mis. panel nav) diukur ulang setelah loader selesai.
    const offLoaded = app.on("loaded", () => list.forEach((w) => w.build()))
    return () => {
      offLoaded()
      list.forEach((w) => w.destroy())
    }
  }, [])
  return null
}
