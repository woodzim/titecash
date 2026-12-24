"use client"

import { app } from "@/lib/app"
import { gsap, ScrollTrigger } from "@/lib/gsap"

const COMPACT_AT = 150

/**
 * `.nav_body` (data-module="NavMorph"): mode ringkas setelah scroll 150px, ukuran CTA,
 * dan panel "Mulai kelola keuangan" yang terbuka saat mencapai outro/footer.
 */
export class NavMorph {
  private destroyed = false
  private isOpen = false
  private compact: boolean | null = null
  private compactFit = 0
  private nav: HTMLElement
  private bar: HTMLElement
  private panel: HTMLElement
  private panelOutro: HTMLElement | null
  private lines: HTMLElement[]
  private linesX: HTMLElement[]
  private linesY: HTMLElement[]
  private dots: HTMLElement[]
  private legal: HTMLElement
  private reveals: HTMLElement[]
  private dims = { closed: 0, open: 0, openW: 0, barH: 0, shift: 0, legalShift: 0, viewH: 0 }
  private tl: gsap.core.Timeline | null = null
  private footerST: ScrollTrigger | null = null
  private compactST: ScrollTrigger | null = null
  private resizeFrame = 0
  private offs: (() => void)[] = []

  constructor(private instance: HTMLElement) {
    this.nav = instance.closest<HTMLElement>(".nav")!
    this.bar = instance.querySelector<HTMLElement>(".nav_bar")!
    this.panel = instance.querySelector<HTMLElement>(".nav_panel")!
    this.panelOutro = this.panel.querySelector<HTMLElement>(".nav_outro")
    this.lines = [...this.panel.querySelectorAll<HTMLElement>(".nav_line")]
    this.linesX = [...this.panel.querySelectorAll<HTMLElement>(".nav_line-x")]
    this.linesY = [...this.panel.querySelectorAll<HTMLElement>(".nav_line-y")]
    this.dots = [...this.panel.querySelectorAll<HTMLElement>(".nav_dot")]
    this.legal = this.nav.querySelector<HTMLElement>(".nav_legal")!
    this.reveals = [...instance.querySelectorAll<HTMLElement>("[data-overlay-reveal]")]

    document.addEventListener("keydown", this.onKey)
    window.addEventListener("resize", this.onWindowResize)

    const trigger = document.querySelector<HTMLElement>("[data-footer-trigger]")
    const opener = document.querySelector<HTMLElement>("[data-footer-open]")
    if (trigger) {
      this.footerST = ScrollTrigger.create({
        trigger: opener || trigger,
        start: opener?.dataset.footerOpen || "top 55%",
        refreshPriority: -10,
        onEnter: () => app.loaded && this.open(),
        onLeaveBack: () => this.close(),
      })
    }
    this.compactST = ScrollTrigger.create({
      start: COMPACT_AT,
      end: "max",
      onUpdate: (st) => this.setCompact(st.progress > 0),
      onRefresh: (st) => this.setCompact(st.progress > 0),
    })
    this.fit()
    this.offs.push(app.on("resize", () => this.resize()))
  }

  private onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && this.isOpen) this.close()
  }

  private onWindowResize = () => {
    if (this.resizeFrame) return
    this.resizeFrame = requestAnimationFrame(() => {
      this.resizeFrame = 0
      if (window.innerHeight !== this.dims.viewH) this.remeasure()
    })
  }

  private setCompact(v: boolean) {
    if (this.compact === v) return
    this.compact = v
    this.instance.classList.toggle("is-compact", v)
    this.fitButton()
  }

  private fit() {
    this.fitButton()
    const links = this.bar.querySelector<HTMLElement>(".nav_links")
    const row = links?.parentElement
    this.compactFit = 0
    if (links?.offsetWidth && row) {
      const cs = getComputedStyle(row)
      const side = Math.max(
        parseFloat(cs.paddingLeft) + (row.firstElementChild as HTMLElement).offsetWidth,
        parseFloat(cs.paddingRight) + (row.lastElementChild as HTMLElement).offsetWidth,
      )
      this.compactFit = links.offsetWidth + 2 * (side + (parseFloat(getComputedStyle(links).columnGap) || 0))
    }
    this.instance.style.setProperty("--compact-fit", `${this.compactFit}px`)
  }

  private fitButton() {
    const row = this.bar.firstElementChild as HTMLElement | null
    const holder = row?.lastElementChild as HTMLElement | null
    const text = holder?.querySelector<HTMLElement>(".btn_text")
    if (!row || !holder || !text) return
    this.instance.classList.remove("is-cta-fit")
    const cs = getComputedStyle(row)
    const room =
      row.clientWidth -
      parseFloat(cs.paddingRight) -
      2 * parseFloat(cs.paddingLeft) -
      (row.firstElementChild as HTMLElement).offsetWidth
    const over = holder.offsetWidth - room
    if (over <= 0 || !text.offsetWidth) return
    const size = parseFloat(getComputedStyle(text).fontSize)
    this.instance.style.setProperty("--nav-cta-size", `${size * Math.max(0.6, 1 - over / text.offsetWidth)}px`)
    this.instance.classList.add("is-cta-fit")
  }

  private restWidth() {
    const w = this.nav.clientWidth
    return this.compact ? Math.min(Math.max(this.legal.offsetWidth, this.compactFit), w) : w
  }

  private setPanel() {
    if (this.panelOutro) this.panelOutro.hidden = false
    const root = this.panelOutro || this.instance
    this.reveals = [...root.querySelectorAll<HTMLElement>("[data-overlay-reveal]")]
    root.querySelectorAll(".btn").forEach((b) => b.dispatchEvent(new Event("button:rebuild")))
  }

  private measure() {
    const s = this.instance.style
    const bs = this.bar.style
    const saved = { height: s.height, width: s.width, bar: bs.height }
    const active = this.instance.classList.contains("is-active")
    this.instance.classList.remove("is-active")
    s.height = ""
    bs.height = ""
    this.dims.closed = this.instance.offsetHeight
    this.dims.barH = this.bar.offsetHeight
    this.dims.openW = this.legal.offsetWidth
    this.instance.classList.add("is-active")
    s.height = "auto"
    s.width = `${this.dims.openW}px`
    bs.height = "0px"
    this.dims.open = this.instance.offsetHeight
    s.height = saved.height
    s.width = saved.width
    bs.height = saved.bar
    this.instance.classList.toggle("is-active", active)
    const total = this.dims.open + 1 + this.legal.offsetHeight
    const top = this.nav.getBoundingClientRect().top
    this.dims.viewH = window.innerHeight
    const free = (window.innerHeight - total) / 2
    this.dims.shift = free - top
    this.dims.legalShift = free + this.dims.open + 1 - top
  }

  open() {
    if (this.isOpen || this.destroyed) return
    const active = this.instance.classList.contains("is-active")
    if (!active) this.setPanel()
    this.measure()
    this.isOpen = true
    gsap.set(this.instance, { height: this.instance.offsetHeight, width: this.instance.offsetWidth })
    this.instance.classList.add("is-open", "is-active")
    this.panel.setAttribute("aria-hidden", "false")
    if (!active) {
      gsap.set(this.reveals, { autoAlpha: 0, yPercent: 24 })
      gsap.set(this.legal, { autoAlpha: 0, y: this.dims.legalShift + 24 })
      gsap.set(this.linesY, { scaleY: 0 })
      gsap.set(this.linesX, { scaleX: 0 })
      gsap.set(this.dots, { scale: 0 })
    }
    this.tl?.kill()
    const tl = gsap.timeline()
    tl.to(this.bar, { autoAlpha: 0, duration: 0.2, ease: "power2.out" }, 0)
    tl.to(
      this.instance,
      { height: this.dims.open, width: this.dims.openW, y: this.dims.shift, duration: 0.9, ease: "power3.inOut" },
      0.05,
    )
    tl.to(this.bar, { height: 0, duration: 0.9, ease: "power3.inOut" }, 0.05)
    tl.to(this.reveals, { autoAlpha: 1, yPercent: 0, duration: 0.7, ease: "expo.out", stagger: 0.04 }, 0.45)
    tl.to(this.linesY, { scaleY: 1, autoAlpha: 1, duration: 0.8, ease: "power3.inOut" }, 0)
    tl.to(this.linesX, { scaleX: 1, autoAlpha: 1, duration: 0.6, ease: "power3.inOut", stagger: 0.15 }, 0.15)
    tl.to(
      this.dots,
      { scale: 1, autoAlpha: 1, duration: 0.4, ease: "back.out(3)", stagger: (i: number) => Math.floor(i / 2) * 0.15 },
      0.62,
    )
    tl.to(this.legal, { autoAlpha: 1, y: this.dims.legalShift, duration: 0.6, ease: "expo.out" }, 0.8)
    this.tl = tl
  }

  close() {
    if (!this.isOpen || this.destroyed) return
    this.isOpen = false
    this.instance.classList.remove("is-open")
    this.tl?.kill()
    const tl = gsap.timeline({
      onComplete: () => {
        this.instance.classList.remove("is-active")
        this.panel.setAttribute("aria-hidden", "true")
        gsap.set(this.instance, { clearProps: "height,width,y" })
        gsap.set(this.bar, { clearProps: "height,opacity,visibility" })
        gsap.set(this.legal, { clearProps: "y,opacity,visibility" })
        gsap.set([...this.lines, ...this.dots], { clearProps: "all" })
      },
    })
    tl.to([this.legal, ...this.lines, ...this.dots], { autoAlpha: 0, duration: 0.2, ease: "power2.in" }, 0)
    tl.to(
      this.reveals,
      { autoAlpha: 0, yPercent: 10, duration: 0.25, ease: "power2.in", stagger: { each: 0.01, from: "end" } },
      0,
    )
    tl.to(
      this.instance,
      { height: this.dims.closed, width: this.restWidth(), y: 0, duration: 0.6, ease: "power3.inOut" },
      0.1,
    )
    tl.to(this.bar, { height: this.dims.barH, duration: 0.6, ease: "power3.inOut" }, 0.1)
    tl.to(this.bar, { autoAlpha: 1, duration: 0.25, ease: "power2.out" }, 0.5)
    this.tl = tl
  }

  private remeasure() {
    if (!this.isOpen) return
    this.measure()
    gsap.to(this.instance, {
      height: this.dims.open,
      width: this.dims.openW,
      y: this.dims.shift,
      duration: 0.5,
      ease: "expo.inOut",
      overwrite: "auto",
    })
    gsap.to(this.legal, { y: this.dims.legalShift, duration: 0.5, ease: "expo.inOut", overwrite: "auto" })
  }

  resize() {
    if (this.destroyed) return
    this.fit()
    if (!this.isOpen) return
    this.measure()
    gsap.set(this.instance, { height: this.dims.open, width: this.dims.openW, y: this.dims.shift })
    gsap.set(this.legal, { y: this.dims.legalShift })
  }

  destroy() {
    if (this.destroyed) return
    this.destroyed = true
    this.tl?.kill()
    this.footerST?.kill()
    this.compactST?.kill()
    this.offs.forEach((off) => off())
    document.removeEventListener("keydown", this.onKey)
    window.removeEventListener("resize", this.onWindowResize)
    cancelAnimationFrame(this.resizeFrame)
    this.instance.classList.remove("is-compact", "is-open", "is-active", "is-cta-fit")
    gsap.set([this.instance, this.bar, this.legal, ...this.lines, ...this.dots, ...this.reveals], { clearProps: "all" })
  }
}
