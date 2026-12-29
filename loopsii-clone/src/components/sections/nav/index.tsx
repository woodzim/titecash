"use client"

import { useEffect, useRef } from "react"
import { app, spacingUnit } from "@/lib/app"
import { gsap } from "@/lib/gsap"
import { NavMarkup } from "./markup"
import { NavMorph } from "./nav-morph"

const MINI_ON = 100
const MINI_OFF = 60
const MINI_PAD = 4
const MINI_SCALE = 0.7
/** Bagian tujuan tautan nav di halaman ini (null = tautan menuju halaman lain). */
function navTarget(id: string | undefined) {
  if (!id) return null
  return document.getElementById(id)
}

/**
 * Nav: muncul (slide turun) setelah event "nav-reveal", mode mini saat scroll, klik logo/link
 * scroll halus lewat Lenis, dan warna terbalik (`--nav-inverse`) saat berada di atas bagian gelap.
 */
class NavController {
  private destroyed = false
  private body = document.body
  private navBar: HTMLElement
  private slide: HTMLElement
  private logo: HTMLAnchorElement | null
  private links: HTMLAnchorElement[]
  private reduce: boolean
  private held: boolean
  private state: { shown: number }
  private target: number
  private room = 0
  private tween: gsap.core.Tween | null = null
  private miniTl: gsap.core.Timeline | null = null
  private miniButton: HTMLElement | null = null
  private isMini = false
  private inverse = -1
  private offs: (() => void)[] = []

  constructor(private instance: HTMLElement) {
    this.navBar = instance.querySelector<HTMLElement>(".nav_bar")!
    this.slide = instance.querySelector<HTMLElement>(".nav_slide")!
    this.logo = instance.querySelector<HTMLAnchorElement>(".nav_logo")
    this.links = [...instance.querySelectorAll<HTMLAnchorElement>("[data-nav-link]")]
    this.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    this.logo?.addEventListener("click", this.onLogo)
    this.links.forEach((l) => l.addEventListener("click", this.onLink))
    this.markCurrent()
    this.held = !app.loaded
    this.state = { shown: this.held ? 0 : 1 }
    this.target = this.state.shown
    this.offs.push(
      app.when("loaded", () => this.fromHash()),
      app.on("nav-reveal", (rate) => this.reveal(typeof rate === "number" ? rate : 1)),
      app.on("loaded", () => this.reveal()),
      app.on("resize", () => this.resize()),
    )
    this.setSize()
    this.render()
    this.buildMini()
    window.addEventListener("scroll", this.onMini, { passive: true })
    this.onMini()
    gsap.ticker.add(this.invert)
  }

  /** Tandai tautan halaman yang sedang dibuka (`aria-current="page"`). */
  private markCurrent() {
    this.links.forEach((l) => {
      const url = new URL(l.href, location.href)
      if (!url.hash && url.pathname === location.pathname) l.setAttribute("aria-current", "page")
      else l.removeAttribute("aria-current")
    })
  }

  private onLogo = (e: MouseEvent) => {
    if (location.pathname !== "/") return
    e.preventDefault()
    app.lenis?.scrollTo(0, { immediate: this.reduce })
  }

  private onLink = (e: MouseEvent) => {
    const id = (e.currentTarget as HTMLElement).dataset.navLink
    const target = navTarget(id)
    if (!target) return
    e.preventDefault()
    app.lenis?.scrollTo(target, { immediate: this.reduce })
  }

  private fromHash() {
    const id = location.hash.slice(1)
    const target = this.links.some((l) => l.dataset.navLink === id) && navTarget(id)
    if (!target) return
    app.lenis?.scrollTo(target, { immediate: true, force: true })
    history.replaceState(null, "", location.pathname + location.search)
  }

  private onMini = () => {
    const mini = this.isMini ? window.scrollY > MINI_OFF : window.scrollY > MINI_ON
    if (mini === this.isMini) return
    this.isMini = mini
    this.instance.classList.toggle("is-mini", mini)
    this.miniButton?.setAttribute("data-hold", "")
    if (mini) this.miniTl?.play()
    else this.miniTl?.reverse()
  }

  private buildMini() {
    const progress = this.miniTl?.progress() ?? 0
    this.miniTl?.progress(0).kill()
    const row = this.navBar.firstElementChild as HTMLElement | null
    const btn = row?.querySelector<HTMLElement>(".btn")
    const wrap = btn?.querySelector<HTMLElement>(".btn_text-wrapper")
    const arrow = btn?.querySelector<HTMLElement>(".btn_arrow-parent")
    const icon = arrow?.querySelector<HTMLElement>(".btn_arrow-icon")
    if (!row || !btn || !wrap || !arrow || !icon) return
    btn.removeAttribute("data-hold")
    gsap.set([row, wrap], { clearProps: "padding" })
    const padY = parseFloat(getComputedStyle(wrap).paddingTop)
    const padX = parseFloat(getComputedStyle(wrap).paddingLeft)
    const h = wrap.offsetHeight
    const miniH = h - 2 * padY * (1 - MINI_SCALE)
    gsap.set(arrow, { width: (h * 51) / 60 })
    this.miniButton = btn
    const pad = Math.min(parseFloat(getComputedStyle(row).paddingRight), spacingUnit() * MINI_PAD)
    const vars = { duration: 0.4, ease: "power3.inOut", autoRound: false }
    this.miniTl = gsap
      .timeline({ paused: true, onReverseComplete: () => btn.removeAttribute("data-hold") })
      .to(row, { paddingTop: pad, paddingBottom: pad, paddingRight: pad, ...vars }, 0)
      .to(
        wrap,
        {
          paddingTop: padY * MINI_SCALE,
          paddingBottom: padY * MINI_SCALE,
          paddingLeft: padX * MINI_SCALE,
          paddingRight: padX * MINI_SCALE,
          ...vars,
        },
        0,
      )
      .to(arrow, { width: (miniH * 51) / 60, ...vars }, 0)
      .to(icon, { scale: miniH / h, ...vars }, 0)
      .progress(progress)
    if (this.isMini) this.miniTl.play()
    else if (progress) this.miniTl.reverse()
  }

  private setSize() {
    const r = this.instance.getBoundingClientRect()
    this.room = r.top + this.navBar.scrollHeight
    this.body.style.setProperty("--nav-height", this.navBar.scrollHeight + "px")
    this.body.style.setProperty("--nav-offset", r.top + "px")
  }

  reveal(rate = 1) {
    if (!this.held) return
    this.held = false
    this.apply()
    this.tween?.timeScale(rate)
  }

  private apply() {
    const shown = this.held ? 0 : 1
    if (shown === this.target) return
    this.target = shown
    this.tween = gsap.to(this.state, {
      shown,
      duration: this.reduce ? 0 : 0.6,
      ease: "power3.inOut",
      overwrite: true,
      onUpdate: () => this.render(),
    })
  }

  private render() {
    const { shown } = this.state
    this.slide.style.transform = shown === 1 ? "" : `translate3d(0, ${(shown - 1) * (this.room + 20)}px, 0)`
    app.trigger("nav")
  }

  /** Seberapa banyak bar nav tertutup bagian gelap (distraction) -> `--nav-inverse` 0..1. */
  private invert = () => {
    const dark = document.querySelector(".distraction_wrapper")
    let v = 0
    if (dark) {
      const a = this.navBar.getBoundingClientRect()
      const b = dark.getBoundingClientRect()
      if (a.height) v = gsap.utils.clamp(0, 1, (Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)) / a.height)
    }
    v = Math.round(v * 1000) / 1000
    if (v === this.inverse) return
    this.inverse = v
    this.instance.style.setProperty("--nav-inverse", String(v))
  }

  resize() {
    if (this.destroyed) return
    this.setSize()
    this.render()
    this.buildMini()
  }

  destroy() {
    if (this.destroyed) return
    this.destroyed = true
    gsap.ticker.remove(this.invert)
    gsap.killTweensOf(this.state)
    this.logo?.removeEventListener("click", this.onLogo)
    this.links.forEach((l) => l.removeEventListener("click", this.onLink))
    window.removeEventListener("scroll", this.onMini)
    this.offs.forEach((off) => off())
    this.miniTl?.progress(0).kill()
    this.instance.classList.remove("is-mini")
    this.instance.style.removeProperty("--nav-inverse")
    this.slide.style.transform = ""
  }
}

export function Nav() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const nav = ref.current
    const body = nav?.querySelector<HTMLElement>(".nav_body")
    if (!nav || !body) return
    const controller = new NavController(nav)
    const morph = new NavMorph(body)
    return () => {
      morph.destroy()
      controller.destroy()
    }
  }, [])

  return <NavMarkup ref={ref} />
}
