"use client"

import { MorphSVGPlugin } from "gsap/MorphSVGPlugin"
import { useEffect } from "react"
import { app } from "@/lib/app"
import { gsap, SplitText } from "@/lib/gsap"

gsap.registerPlugin(MorphSVGPlugin)

const ARROW_DEFAULT = "M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z"
const ARROW_TOP = "M10.167 0.3537L10.167 0.3467L10.174 0.3467L10.174 0.3537L10.167 0.3537Z"
const ARROW_BOTTOM = "M1.0195 9.4854L1.0244 9.4805L1.0293 9.4854L1.0244 9.4903L1.0195 9.4854Z"

const box = (el: Element) => {
  const s = getComputedStyle(el)
  return { width: parseFloat(s.width) || 0, height: parseFloat(s.height) || 0 }
}

/**
 * Perilaku tombol `.btn` (data-module="Button"): ukuran CSS (--width, --height, --arrowSize),
 * huruf terpisah `btn_char`, dan timeline hover (isian warna berlapis, huruf membesar, panah berganti).
 */
class Button {
  private destroyed = false
  private textWrapper: HTMLElement
  private iconWrapper: HTMLElement
  private textBgs: HTMLElement[]
  private iconBgs: HTMLElement[]
  private layers: HTMLElement[][]
  private frame: HTMLElement | null
  private text: HTMLElement
  private arrowOut: SVGPathElement | null
  private arrowIn: SVGPathElement | null
  private split: SplitText | null = null
  private ink: HTMLElement[] = []
  private tl: gsap.core.Timeline | null = null
  private fitted = 0
  private ownLabel: boolean | null = null
  private observer: ResizeObserver
  private offs: (() => void)[] = []

  constructor(private el: HTMLElement) {
    this.textWrapper = el.querySelector<HTMLElement>(".btn_text-wrapper")!
    this.iconWrapper = el.querySelector<HTMLElement>(".btn_arrow-parent")!
    this.textBgs = [...this.textWrapper.querySelectorAll<HTMLElement>(".btn_bg-item")]
    this.iconBgs = [...this.iconWrapper.querySelectorAll<HTMLElement>(".btn_bg-item")]
    this.layers = [this.textWrapper, this.iconWrapper].map((w) => [
      ...w.querySelectorAll<HTMLElement>(".btn_bg-solid, .btn_bg-item"),
    ])
    this.frame = el.closest<HTMLElement>("[data-button-frame]")
    this.text = el.querySelector<HTMLElement>(".btn_text")!
    const svgs = el.querySelectorAll("svg")
    this.arrowOut = svgs[0]?.querySelector("path") ?? null
    this.arrowIn = svgs[1]?.querySelector("path") ?? null

    el.addEventListener("mouseenter", this.onEnter)
    el.addEventListener("mouseleave", this.onLeave)
    el.addEventListener("button:rebuild", this.onRebuild)
    this.observer = new ResizeObserver(() => {
      if (this.el.hasAttribute("data-hold") || this.el.offsetWidth === this.fitted) return
      this.resize()
    })
    this.observer.observe(el)
    this.offs.push(app.on("resize", () => this.resize()))
    this.resize()
  }

  private onEnter = () => {
    this.tl?.timeScale(1.25).play()
    this.split?.chars.forEach((c) => (c as HTMLElement).style.setProperty("--deg", gsap.utils.random(-8, 8, 2) + "deg"))
  }

  private onLeave = () => {
    this.tl?.timeScale(1.25).reverse()
  }

  private onRebuild = () => this.resize()

  private setSizes() {
    this.split?.revert()
    this.iconWrapper.style.width = (box(this.iconWrapper).height * 51) / 60 + "px"
    const size = box(this.el)
    const arrow = box(this.iconWrapper).width
    this.el.style.setProperty("--height", size.height / 2 + "px")
    this.el.style.setProperty("--width", size.width + "px")
    this.el.style.setProperty("--arrowSize", arrow + "px")
    this.ownLabel ??= !this.el.hasAttribute("aria-label")
    const label = (this.text.textContent || "").replace(/\s+/g, " ").trim()
    this.split = new SplitText(this.text, { type: "chars, lines", charsClass: "btn_char", aria: "hidden" })
    const chars = this.split.chars as HTMLElement[]
    const isSplit = chars.length > 0
    this.ink = isSplit ? chars : [this.text]
    this.text.classList.toggle("is-plain", !isSplit)
    if (this.ownLabel) {
      if (isSplit) this.el.setAttribute("aria-label", label)
      else this.el.removeAttribute("aria-label")
    }
    const widths = chars.map((c) => box(c).width)
    chars.forEach((c, i) => c.style.setProperty("width", widths[i] + "px"))
  }

  private build() {
    const reverting = this.tl
    const wasActive = reverting ? reverting.progress() > 0 && !reverting.reversed() : false
    this.setSizes()
    const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut", duration: 1 }, onUpdate: () => this.link() })
    gsap.set([...this.textBgs, ...this.iconBgs], { "--progress": 0 })
    gsap.set(this.ink, { "--progress": 0, "--enter": 0, "--leave": 0 })
    this.textBgs.forEach((bg, i) => tl.to(bg, { "--progress": 1, duration: 1.5 }, i * 0.04))
    this.iconBgs.forEach((bg, i) => tl.to(bg, { "--progress": 1, duration: 1.5 }, i * 0.04))
    tl.to(this.ink, { "--progress": 1, stagger: 0.02 }, 0.2)
    ;(this.split?.chars as HTMLElement[] | undefined)?.forEach((c, i) => {
      tl.to(c, { "--enter": 1, duration: 0.6, ease: "circ.in" }, i * 0.02 + 0.2)
      tl.to(c, { "--leave": 1, duration: 0.4, ease: "circ.in" }, i * 0.02 + 0.6)
    })
    if (this.arrowOut) tl.fromTo(this.arrowOut, { morphSVG: ARROW_DEFAULT }, { morphSVG: ARROW_TOP, duration: 1 }, 0)
    if (this.arrowIn) tl.fromTo(this.arrowIn, { morphSVG: ARROW_BOTTOM }, { morphSVG: ARROW_DEFAULT, duration: 1 }, 0.3)
    this.tl = tl
    this.link()
    if (wasActive && this.el.matches(":hover")) tl.progress(1)
  }

  private link() {
    this.layers.forEach((list) =>
      list.forEach((layer, i) =>
        layer.style.setProperty("--next", list[i + 1]?.style.getPropertyValue("--progress") || "0"),
      ),
    )
    this.layers[0].slice(1).forEach((layer, i) =>
      this.frame?.style.setProperty(`--p${i + 1}`, layer.style.getPropertyValue("--progress") || "0"),
    )
  }

  resize() {
    if (this.destroyed || !this.el.offsetWidth) return
    this.tl?.kill()
    this.build()
    this.fitted = this.el.offsetWidth
  }

  destroy() {
    if (this.destroyed) return
    this.destroyed = true
    this.el.removeEventListener("mouseenter", this.onEnter)
    this.el.removeEventListener("mouseleave", this.onLeave)
    this.el.removeEventListener("button:rebuild", this.onRebuild)
    this.observer.disconnect()
    this.offs.forEach((off) => off())
    this.tl?.kill()
    this.split?.revert()
  }
}

const instances = new WeakMap<HTMLElement, Button>()

export function Buttons() {
  useEffect(() => {
    const created: Button[] = []
    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-module~="Button"]').forEach((el) => {
        if (instances.has(el) || !el.querySelector(".btn_text-wrapper") || !el.querySelector(".btn_arrow-parent")) return
        const b = new Button(el)
        instances.set(el, b)
        created.push(b)
      })
    }
    let cancelled = false
    scan()
    // Ukur ulang setelah font siap (lebar huruf berubah).
    void document.fonts.ready.then(() => {
      if (cancelled) return
      created.forEach((b) => b.resize())
      scan()
    })
    const offLoaded = app.on("loaded", scan)
    return () => {
      cancelled = true
      offLoaded()
      created.forEach((b) => b.destroy())
      document.querySelectorAll<HTMLElement>('[data-module~="Button"]').forEach((el) => instances.delete(el))
    }
  }, [])
  return null
}
