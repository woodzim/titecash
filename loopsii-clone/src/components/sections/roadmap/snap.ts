import { app } from "@/lib/app"
import { gsap } from "@/lib/gsap"

/** Pengaturan snap scroll (sama dengan konstanta `L` di situs acuan). */
const SNAP = { idle: 350, pass: 0.3, time: 1 }
const TOUCH_EVENTS = ["touchstart", "touchend", "touchcancel"] as const

export function isTouchScroll() {
  return window.matchMedia("(hover: none) and (pointer: coarse)").matches
}

/**
 * Setelah scroll berhenti sejenak, Lenis di-scroll ke "stop" terdekat (kartu roadmap) sesuai
 * arah scroll terakhir. Port dari kelas `ut` di home.js.
 */
export class ScrollSnap {
  private reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  private touching = false
  private dir = 1
  private timer: ReturnType<typeof setTimeout> | undefined
  private off: (() => void) | null = null
  private onTouch?: (e: TouchEvent) => void

  constructor(private stops: () => number[]) {
    if (isTouchScroll()) {
      this.onTouch = (e) => {
        this.touching = e.type === "touchstart"
        if (!this.touching) this.arm()
      }
      TOUCH_EVENTS.forEach((t) => window.addEventListener(t, this.onTouch!, { passive: true }))
    }
  }

  watch(active: boolean) {
    this.off?.()
    this.off = null
    clearTimeout(this.timer)
    const lenis = app.lenis
    if (!active || this.reduce || !lenis) return
    let last = lenis.targetScroll
    this.dir = lenis.direction || 1
    const onScroll = () => {
      if (lenis.targetScroll !== last) {
        this.dir = Math.sign(lenis.targetScroll - last)
        last = lenis.targetScroll
        this.arm()
      }
    }
    this.off = lenis.on("scroll", onScroll)
    this.arm()
  }

  private arm() {
    if (!this.off) return
    clearTimeout(this.timer)
    this.timer = setTimeout(() => this.snap(), SNAP.idle)
  }

  private snap() {
    const lenis = app.lenis
    if (this.touching || !lenis || lenis.isStopped || lenis.isLocked) return
    const stops = this.stops()
    const y = lenis.targetScroll
    const i = stops.findIndex((s) => s > y)
    if (i < 1) return
    const from = stops[i - 1]
    const span = stops[i] - from
    const p = (y - from) / span
    const to = (this.dir > 0 ? p > SNAP.pass : 1 - p <= SNAP.pass) ? stops[i] : from
    const dist = Math.abs(to - y)
    if (dist > 1) {
      lenis.scrollTo(to, {
        duration: gsap.utils.clamp(0.5, SNAP.time, (dist / span) * 2),
        easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
      })
    }
  }

  destroy() {
    this.watch(false)
    if (this.onTouch) TOUCH_EVENTS.forEach((t) => window.removeEventListener(t, this.onTouch!))
  }
}
