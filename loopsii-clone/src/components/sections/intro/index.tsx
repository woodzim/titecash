"use client"

import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { useEffect, useRef } from "react"
import { app, spacingUnit } from "@/lib/app"
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap"
import { loadLottie, LOTTIE } from "@/lib/lottie"
import { IntroMarkup } from "./markup"

gsap.registerPlugin(MotionPathPlugin)

const MIN_ORBIT_SCALE = 0.45
const isTouch = () => window.matchMedia("(hover: none) and (pointer: coarse)").matches

/**
 * Intro: logo "@" TiteCash berpindah dari sel tengah grid hero ke tengah diagram saat di-scroll
 * (`--reveal`, `--hero-mask` di `.hero`), teks muncul per kata, dan ikon mengorbit logo.
 */
class IntroController {
  private destroyed = false
  private hero: HTMLElement
  private logo: HTMLElement
  private logoParent: HTMLElement
  private mark: HTMLElement | null
  private heroSpot: HTMLElement | null
  private title: HTMLElement
  private label: HTMLElement
  private note: HTMLElement
  private orbitItems: HTMLElement[]
  private travels = true
  private split: SplitText | null = null
  private labelSplit: SplitText | null = null
  private noteSplit: SplitText | null = null
  private heroMask: ScrollTrigger | null = null
  private scrollReveal: ScrollTrigger | null = null
  private titleTl: gsap.core.Timeline | null = null
  private titleST: ScrollTrigger | null = null
  private orbitsTl: gsap.core.Timeline | null = null
  private orbitsST: ScrollTrigger | null = null
  private orbitTl: gsap.core.Timeline | null = null
  private orbitMM: gsap.MatchMedia | null = null
  private setScaleX: (v: number) => void
  private setScaleY: (v: number) => void
  private setY: (v: number) => void
  private raf = 0
  private pendingProgress = 0
  private offs: (() => void)[] = []

  constructor(
    private main: HTMLElement,
    private instance: HTMLElement,
  ) {
    this.hero = main.querySelector<HTMLElement>(".hero")!
    this.logo = instance.querySelector<HTMLElement>(".intro_logo")!
    this.logoParent = this.logo.parentElement!
    this.mark = this.logo.querySelector<HTMLElement>(".intro_mark")
    if (this.mark) void loadLottie(this.mark, { path: LOTTIE.loop, frame: 21 })
    this.heroSpot = this.hero.querySelector<HTMLElement>(".hero-el_loop")
    this.title = instance.querySelector<HTMLElement>("h2")!
    this.label = instance.querySelector<HTMLElement>(".intro_label")!
    this.note = instance.querySelector<HTMLElement>(".intro_note")!
    this.orbitItems = [...instance.querySelectorAll<HTMLElement>(".intro-orbit_item")]
    this.setScaleX = gsap.quickSetter(this.logo, "scaleX") as (v: number) => void
    this.setScaleY = gsap.quickSetter(this.logo, "scaleY") as (v: number) => void
    this.setY = gsap.quickSetter(this.logo, "y", "px") as (v: number) => void
    this.init()
    this.offs.push(
      app.on("nav", () => !this.destroyed && this.updateLogoMove(this.scrollReveal?.progress ?? 0)),
      app.on("resize", () => this.resize()),
    )
  }

  private fitOrbit() {
    const parent = this.logoParent
    parent.style.removeProperty("--spacing")
    if (!window.matchMedia("(min-width: 1024px)").matches) return
    const sticky = parent.closest<HTMLElement>(".intro_sticky")
    const head = sticky?.firstElementChild as HTMLElement | null
    const track = parent.querySelector(".intro-orbit_track")
    if (!sticky || !head || !track) return
    const item = Math.max(...this.orbitItems.map((i) => i.offsetHeight))
    const need = track.getBoundingClientRect().height + item * 1.1
    const room = window.innerHeight - head.offsetTop - head.offsetHeight - parseFloat(getComputedStyle(sticky).paddingBottom)
    const k = Math.max(MIN_ORBIT_SCALE, Math.min(1, (room - 20 * spacingUnit()) / need))
    if (k < 1) parent.style.setProperty("--spacing", `calc(var(--size-font) / var(--size-unit) * ${k})`)
  }

  private createSplits() {
    this.split = new SplitText(this.title, { type: "lines, words" })
    this.labelSplit = new SplitText(this.label, { type: "lines, words", aria: "none" })
    this.noteSplit = new SplitText(this.note, { type: "lines, words", aria: "none" })
    const lines = [...this.split.lines, ...this.labelSplit.lines, ...this.noteSplit.lines]
    if (lines.length) gsap.set(lines, { overflow: "hidden", paddingBottom: "0.1em", marginBottom: "-0.1em" })
  }

  private init() {
    this.fitOrbit()
    this.createSplits()
    this.travels = getComputedStyle(this.hero).getPropertyValue("--hero-travel").trim() !== "0"
    this.createHeroScroll()

    const velocity = () => Math.abs(app.lenis?.velocity ?? 0)
    const titleTl = gsap.timeline({ paused: true, defaults: { ease: "power4", duration: 1 } })
    const groups = [this.labelSplit!, this.split!].map((s) => s.lines.map((l) => l.querySelectorAll("div")))
    const words = groups.flat().flatMap((g) => [...g])
    if (words.length) gsap.set(words, { yPercent: 110 })
    for (const g of groups) g.forEach((line, i) => titleTl.to(line, { yPercent: 0, stagger: 0.04 }, i * 0.05))
    this.titleTl = titleTl
    this.titleST = ScrollTrigger.create({
      trigger: this.title,
      start: this.travels ? `bottom center+=${this.logoParent.getBoundingClientRect().height * 0.3}px` : "top 85%",
      onEnter: () => titleTl.timeScale(1).play(),
      onLeaveBack: () => {
        if (!this.travels) return
        titleTl.timeScale(gsap.utils.mapRange(0, 30, 1.75, 3, velocity())).reverse()
      },
    })

    this.buildOrbit()
    const orbitsTl = gsap.timeline({
      paused: true,
      defaults: { ease: "back(1.7)", duration: 1 },
      onStart: () => {
        this.orbitTl?.play()
      },
      onReverseComplete: () => {
        this.orbitTl?.pause()
      },
    })
    orbitsTl.fromTo(this.orbitItems, { scale: 0 }, { scale: 1, stagger: 0.05 })
    const noteLines = this.noteSplit!.lines.map((l) => l.querySelectorAll("div"))
    const noteWords = noteLines.flatMap((g) => [...g])
    if (noteWords.length) gsap.set(noteWords, { yPercent: 110 })
    noteLines.forEach((line, i) => orbitsTl.to(line, { yPercent: 0, ease: "power4", stagger: 0.04 }, 0.15 + i * 0.05))
    this.orbitsTl = orbitsTl
    this.orbitsST = ScrollTrigger.create({
      trigger: this.travels ? this.instance : this.logoParent,
      start: this.travels
        ? `bottom bottom+=${window.innerHeight * 1.5 - this.logoParent.getBoundingClientRect().height * 0.2}px`
        : "top 85%",
      onEnter: () => orbitsTl.timeScale(1).play(),
      onLeaveBack: () => {
        if (!this.travels) return
        orbitsTl.timeScale(gsap.utils.mapRange(0, 30, 1.5, 4, velocity())).reverse()
      },
    })
  }

  private createHeroScroll() {
    const scrub = isTouch() ? 0.1 : true
    this.heroMask = ScrollTrigger.create({
      trigger: this.main,
      start: "top top-=50",
      end: `+=${window.innerHeight * 0.8}`,
      scrub,
      animation: gsap.fromTo(this.hero, { "--hero-mask": 0 }, { "--hero-mask": 1, ease: "none" }),
    })
    this.updateLogoMove(this.scrollReveal?.progress ?? 0)
    this.scrollReveal = ScrollTrigger.create({
      trigger: this.main,
      start: "top top-=50",
      ...(this.travels
        ? { end: "bottom bottom+=150%", endTrigger: this.instance }
        : { end: `+=${window.innerHeight * 0.8}` }),
      scrub,
      animation: gsap.fromTo(this.hero, { "--reveal": 0 }, { "--reveal": 1, ease: "none" }),
      onUpdate: (st) => this.updateLogoMove(st.progress),
    })
  }

  private buildOrbit() {
    this.orbitMM?.revert()
    if (!this.orbitItems.length) return
    gsap.set(this.orbitItems, { clearProps: "transform" })
    this.orbitMM = gsap.matchMedia()
    this.orbitMM.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ paused: true })
      const n = this.orbitItems.length
      this.orbitItems.forEach((item, i) => {
        tl.to(
          item,
          {
            duration: 40,
            ease: "none",
            repeat: -1,
            motionPath: {
              path: "#intro-orbit-path",
              align: "#intro-orbit-path",
              alignOrigin: [0.5, 0.5],
              autoRotate: false,
              start: i / n,
              end: i / n + 1,
            },
          },
          0,
        )
      })
      this.orbitTl = tl
      if (this.orbitsTl && this.orbitsTl.progress() > 0) tl.play()
      return () => {
        tl.kill()
        this.orbitTl = null
      }
    })
  }

  /** Logo menempel di sel hero (progress 0) lalu kembali ke tempatnya (progress 1). */
  private updateLogoMove(progress: number) {
    this.pendingProgress = progress
    if (this.raf) return
    this.raf = requestAnimationFrame(() => {
      this.raf = 0
      if (this.destroyed) return
      const d = this.travels ? this.sizeDifference() : { scale: 1, y: 0 }
      const s = gsap.utils.interpolate(d.scale, 1, this.pendingProgress)
      this.setScaleX(s)
      this.setScaleY(s)
      this.setY(gsap.utils.interpolate(d.y, 0, this.pendingProgress))
    })
  }

  private sizeDifference() {
    if (!this.heroSpot) return { scale: 1, y: 0 }
    const a = this.heroSpot.getBoundingClientRect()
    const b = this.logoParent.getBoundingClientRect()
    if (!b.height) return { scale: 1, y: 0 }
    return { scale: a.height / b.height, y: a.top + a.height / 2 - (b.top + b.height / 2) }
  }

  private kill() {
    this.split?.revert()
    this.labelSplit?.revert()
    this.noteSplit?.revert()
    this.heroMask?.kill()
    this.scrollReveal?.kill()
    this.titleTl?.kill()
    this.titleST?.kill()
    this.orbitsTl?.kill()
    this.orbitsST?.kill()
    this.orbitMM?.revert()
  }

  resize() {
    if (this.destroyed) return
    this.kill()
    this.init()
  }

  destroy() {
    if (this.destroyed) return
    this.destroyed = true
    cancelAnimationFrame(this.raf)
    this.offs.forEach((off) => off())
    this.kill()
    gsap.set(this.hero, { clearProps: "--reveal,--hero-mask" })
    gsap.set(this.logo, { clearProps: "transform" })
  }
}

export function Intro() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = ref.current
    const main = section?.closest("main")
    if (!section || !main) return
    let intro: IntroController | null = new IntroController(main, section)
    let cancelled = false
    // Ukur ulang setelah font siap & setelah loader selesai (tinggi hero bisa berubah).
    void document.fonts.ready.then(() => !cancelled && intro?.resize())
    const off = app.on("loaded", () => intro?.resize())
    return () => {
      cancelled = true
      off()
      intro?.destroy()
      intro = null
    }
  }, [])

  return <IntroMarkup ref={ref} />
}
