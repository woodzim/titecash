"use client"

import { useEffect, useRef } from "react"
import { app, spacingUnit } from "@/lib/app"
import { gsap, SplitText } from "@/lib/gsap"
import { HeroElements } from "./hero-elements"
import { HeroMarkup } from "./markup"

const ROWS = 3
const MIN_CELL = 0.4
const MIN_GAP = 80
const SPARE = 240
const STEPS_PER_WORD = 3
const COLORS = ["#fdac58", "#004aad", "#fa9d50", "#6f95d4"]
const DUR_ENTER = 0.6
const DUR_LEAVE = 0.3

/** Judul berputar, ukuran grid hero, dan label sudut. */
class HeroTitles {
  private destroyed = false
  private top: HTMLElement | null
  private bottom: HTMLElement
  private titles: HTMLElement[]
  private splits: SplitText[] = []
  private pieces: HTMLElement[][] = []
  private index = 0
  private steps = 0
  private prev: gsap.core.Timeline | null = null
  private current: gsap.core.Timeline | null = null
  private labelObserver: ResizeObserver
  private offs: (() => void)[] = []
  private timer: ReturnType<typeof setTimeout> | undefined

  constructor(private instance: HTMLElement) {
    this.top = instance.querySelector(".hero_top")
    this.bottom = instance.querySelector<HTMLElement>(".hero_bottom")!
    this.titles = [...instance.querySelectorAll<HTMLElement>(".hero_title")]
    this.fit()
    this.setSize()
    this.labelObserver = new ResizeObserver(() => this.fitLabels())
    this.labelObserver.observe(this.bottom)
    this.setSplits()
    this.offs.push(
      app.on("heroStep", () => this.onStep()),
      app.on("resize", () => this.resize()),
    )
  }

  private onStep() {
    if (this.destroyed) return
    if (++this.steps % STEPS_PER_WORD === 0) this.showNext()
  }

  private showNext() {
    this.prev?.kill()
    this.current?.kill()
    const nextIndex = (this.index + 1) % this.titles.length
    const out = this.pieces[this.index]
    const next = this.pieces[nextIndex]
    this.pieces.forEach((p) => {
      if (p !== out && p !== next) {
        gsap.killTweensOf(p)
        gsap.set(p, { autoAlpha: 0 })
      }
    })
    if (out && out !== next) {
      gsap.set(out, { "--enter": 0 })
      this.prev = gsap.timeline({ defaults: { stagger: 0.02, overwrite: "auto", duration: DUR_LEAVE } })
      this.prev.fromTo(out, { "--leave": 0 }, { "--leave": 1, autoAlpha: 0, stagger: 0.02, overwrite: "auto" })
    }
    next.forEach((c) => c.style.setProperty("--deg", gsap.utils.random(-8, 8, 2) + "deg"))
    this.current = gsap.timeline({ defaults: { stagger: 0.02, overwrite: "auto", duration: DUR_ENTER } })
    gsap.set(next, { "--leave": 0, color: gsap.utils.random(COLORS) })
    this.current.fromTo(
      next,
      { autoAlpha: 0, "--enter": 1 },
      { autoAlpha: 1, "--enter": 0, stagger: 0.02, overwrite: "auto", delay: 0.2 },
    )
    this.current.to(next, { color: "#000", overwrite: "auto", duration: DUR_ENTER * 0.8 }, "<0.05")
    this.index = nextIndex
  }

  private stop() {
    this.prev?.kill()
    this.current?.kill()
  }

  private setSplits() {
    this.splits = this.titles.map(
      (t) => new SplitText(t, { type: "chars", charsClass: "hero_title-char", aria: "none" }),
    )
    const plain = !this.splits.some((s) => s.chars.length)
    gsap.set(this.titles, { clearProps: "all" })
    this.titles.forEach((t) => t.classList.toggle("hero_title-char", plain))
    this.pieces = plain ? this.titles.map((t) => [t]) : this.splits.map((s) => s.chars as HTMLElement[])
    this.pieces.forEach((p, i) => gsap.set(p, i ? { autoAlpha: 0 } : { clearProps: "opacity,visibility" }))
    if (plain) return
    const all = this.pieces.flat()
    const widths = all.map((c) => c.getBoundingClientRect().width)
    all.forEach((c, i) => c.style.setProperty("width", widths[i] + "px"))
  }

  /** Desktop: perkecil sel grid kalau tinggi layar tidak cukup, atau pendekkan hero kalau berlebih. */
  private fit() {
    const st = this.bottom.style
    st.removeProperty("width")
    st.removeProperty("justify-self")
    this.instance.style.removeProperty("height")
    if (!this.top || !window.matchMedia("(min-width: 1024px)").matches) return
    const cols = parseFloat(getComputedStyle(this.bottom).getPropertyValue("--hero-cols")) || 11
    const full = (this.bottom.getBoundingClientRect().width + 2) / cols
    const cs = getComputedStyle(this.instance)
    const u = spacingUnit()
    const room =
      this.instance.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - this.top.offsetHeight
    const cell = Math.min(full, Math.max(full * MIN_CELL, (room - MIN_GAP * u) / ROWS))
    st.setProperty("--cell", cell + "px")
    if (cell < full) {
      st.width = cell * cols - 2 + "px"
      st.justifySelf = "center"
      return
    }
    const extra = room - cell * ROWS - SPARE * u
    if (extra > 0) this.instance.style.height = this.instance.clientHeight - extra / 2 + "px"
  }

  private setSize() {
    const r = this.bottom.getBoundingClientRect()
    this.instance.style.setProperty("--bottom-left", -r.left + "px")
    this.bottom.style.setProperty("--offset-top", this.bottom.offsetTop + "px")
  }

  private fitLabels() {
    const texts = [...this.instance.querySelectorAll<HTMLElement>(".hero_label-text")]
    if (!texts.length) return
    this.instance.classList.remove("is-label-fit")
    const vw = document.documentElement.clientWidth
    const b = this.bottom.getBoundingClientRect()
    const p = this.bottom.querySelector(".hero_bottom-absolute-parent")?.getBoundingClientRect() || b
    const ratio = Math.min(
      1,
      ...texts.map((t) => {
        const r = t.getBoundingClientRect()
        if (!r.width) return 1
        const leftSide = r.left + r.width / 2 < vw / 2
        const gap = parseFloat(getComputedStyle(t)[leftSide ? "right" : "left"]) || 0
        return ((leftSide ? r.right - (p.left - b.left) : vw - r.left - (b.right - p.right)) - gap) / r.width
      }),
    )
    if (ratio >= 1) return
    this.instance.style.setProperty("--label-size", parseFloat(getComputedStyle(texts[0]).fontSize) * ratio + "px")
    this.instance.classList.add("is-label-fit")
  }

  resize() {
    if (this.destroyed) return
    this.fit()
    this.stop()
    this.splits.forEach((s) => s.revert())
    clearTimeout(this.timer)
    this.timer = setTimeout(() => this.setSize(), 10)
    this.setSplits()
    this.index = 0
    this.steps = 0
    this.fitLabels()
  }

  destroy() {
    if (this.destroyed) return
    this.destroyed = true
    clearTimeout(this.timer)
    this.labelObserver.disconnect()
    this.offs.forEach((off) => off())
    this.stop()
    this.splits.forEach((s) => s.revert())
  }
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const header = ref.current
    const hero = header?.querySelector<HTMLElement>(".hero")
    const el = header?.querySelector<HTMLElement>(".hero-el")
    if (!hero || !el) return
    const titles = new HeroTitles(hero)
    const elements = new HeroElements(el)
    let cancelled = false
    // Lebar huruf baru benar setelah font siap.
    void document.fonts.ready.then(() => {
      if (cancelled) return
      titles.resize()
      elements.resize()
    })
    return () => {
      cancelled = true
      titles.destroy()
      elements.destroy()
    }
  }, [])

  return <HeroMarkup ref={ref} />
}
