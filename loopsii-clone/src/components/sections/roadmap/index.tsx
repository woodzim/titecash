"use client"

import { useRef } from "react"
import { app, spacingUnit } from "@/lib/app"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { RoadmapMarkup } from "./markup"
import { isTouchScroll, ScrollSnap } from "./snap"

/** Jarak minimum (unit spacing) antara bawah kartu dan bawah layar sebelum intro dipindah. */
const FIT_ROOM = 20
/** Parameter cahaya cincin saat roda berputar (konstanta `$` situs acuan). */
const GLOW = { full: 2, rise: 12, fall: 3, reach: 0.6, tint: 6 }

type RGB = [number, number, number]

/**
 * Roadmap: bagian setinggi 4 layar dengan `roadmap_pin` yang sticky. Progres scroll memutar
 * "roda" kartu (`--wheel`, semua transform dihitung di CSS), cincin titik-titik di bawahnya
 * menyala mengikuti kecepatan putar dengan warna kartu yang dituju, dan scroll di-snap per kartu.
 * Port dari kelas `Bn` di home.js.
 */
export function Roadmap() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const instance = ref.current
      if (!instance) return
      const wheel = instance.querySelector<HTMLElement>(".roadmap_wheel")
      const cards = [...instance.querySelectorAll<HTMLElement>(".roadmap_card")]
      const pin = instance.querySelector<HTMLElement>(".roadmap_pin")
      if (!wheel || !pin || cards.length < 2) return
      const stage = wheel.parentElement as HTMLElement
      const intro = instance.querySelector<HTMLElement>(".roadmap_intro")
      const rings = [...instance.querySelectorAll<SVGSVGElement>(".roadmap_ring")]
      const touch = isTouchScroll()
      const last = cards.length - 1

      let tl: gsap.core.Timeline | null = null
      let trigger: ScrollTrigger | null = null
      let ring: SVGSVGElement | undefined
      let gradient: SVGLinearGradientElement | null = null
      let center = 0
      let radius = 0
      let half = 0
      let tones: RGB[] = []

      // State animasi cahaya
      let glow = 0
      let k: number | undefined
      let aim: number | undefined
      let tone: RGB = [0, 0, 0]
      let lit: string | null = null
      let tint: string | null = null
      let spinning = false
      let ticking = false

      const positionOf = (i: number) => {
        if (!trigger) return 0
        return trigger.start + ((trigger.end - trigger.start) * i) / last
      }
      const snap = new ScrollSnap(() => cards.map((_, i) => positionOf(i)))
      if (touch) pin.classList.add("grid-lines")

      const fits = (cardH: number, room: number) =>
        stage.offsetTop + wheel.offsetTop + cardH <= pin.clientHeight - room

      /** Seberapa jauh kartu tetangga yang miring menjorok di bawah stage (untuk `--hang`). */
      const hang = (step: number) => {
        const width = stage.offsetWidth
        const { offsetLeft: x, offsetTop: y, offsetWidth: w } = wheel
        const [ox, oy] = getComputedStyle(wheel).transformOrigin.split(" ").map(parseFloat)
        const px = x + ox
        const py = y + oy
        const angle = (-step * Math.PI) / 180
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        const bottom = y + cards[cards.length - 2].offsetHeight
        const pts = [
          [x, y],
          [x + w, y],
          [x + w, bottom],
          [x, bottom],
        ].map(([ax, ay]) => [px + (ax - px) * cos - (ay - py) * sin, py + (ax - px) * sin + (ay - py) * cos])
        let max = 0
        pts.forEach((a, i) => {
          const b = pts[(i + 1) % pts.length]
          const dx = b[0] - a[0]
          let t0 = 0
          let t1 = 1
          if (dx) {
            const u = -a[0] / dx
            const v = (width - a[0]) / dx
            t0 = Math.max(0, Math.min(u, v))
            t1 = Math.min(1, Math.max(u, v))
          } else if (a[0] < 0 || a[0] > width) return
          if (t0 <= t1) max = Math.max(max, a[1] + (b[1] - a[1]) * t0, a[1] + (b[1] - a[1]) * t1)
        })
        return Math.max(0, Math.ceil(max - stage.offsetHeight))
      }

      const light = () => {
        if (!ring || !gradient) return
        const g = glow.toFixed(3)
        if (g !== lit) {
          lit = g
          ring.style.setProperty("--lit", g)
          const t = half + glow * GLOW.reach * radius
          gradient.setAttribute("x1", String(center - t))
          gradient.setAttribute("x2", String(center + t))
        }
        const c = `rgb(${tone.map(Math.round).join(" ")})`
        if (c !== tint) {
          tint = c
          ring.style.setProperty("--lit-color", c)
        }
      }

      const rest = () => {
        if (ticking) gsap.ticker.remove(tick)
        ticking = false
        k = undefined
        aim = undefined
      }

      const spin = (dt: number) => {
        if (!tl || !ring || !dt) return
        const r = tl.progress() * last
        if (k === undefined) tone = [...tones[Math.round(r)]] as RGB
        const vel = k === undefined ? 0 : (r - k) / dt
        k = r
        const a = Math.min(1, Math.abs(vel) / GLOW.full)
        glow += (a - glow) * (1 - Math.exp(-(a > glow ? GLOW.rise : GLOW.fall) * dt))
        const dirIndex = vel > 0 ? Math.ceil(r - 0.02) : Math.floor(r + 0.02)
        if (Math.abs(vel) > 0.05) aim = gsap.utils.clamp(0, last, dirIndex)
        const target = tones[aim ?? Math.round(r)]
        const c = 1 - Math.exp(-GLOW.tint * dt)
        tone = tone.map((v, i) => v + (target[i] - v) * c) as RGB
        if (!a && glow < 0.002) {
          glow = 0
          if (!spinning) rest()
        }
        light()
      }

      function tick(_time: number, deltaTime: number) {
        spin(Math.min(deltaTime, 100) / 1000)
      }

      const cleanup = () => {
        snap.watch(false)
        trigger?.kill()
        tl?.kill()
        trigger = null
        tl = null
        rest()
        spinning = false
        glow = 0
        lit = null
        tint = null
        ring?.style.removeProperty("--lit")
        ring?.style.removeProperty("--lit-color")
        stage.style.removeProperty("--wheel")
        if (intro && intro.parentElement !== pin) pin.prepend(intro)
        instance.style.removeProperty("height")
        instance.style.removeProperty("--hang")
        stage.style.removeProperty("--card-h")
        stage.style.removeProperty("--gap")
      }

      const build = () => {
        cleanup()
        const step = parseFloat(getComputedStyle(stage).getPropertyValue("--step"))
        const cardH = Math.max(...cards.map((c) => c.offsetHeight))
        stage.style.setProperty("--card-h", cardH + "px")
        stage.style.setProperty("--gap", intro ? getComputedStyle(intro).marginBottom : "0px")
        // Layar pendek: intro ikut di-scroll (dipindah keluar dari pin).
        const moved = !!intro && !fits(cardH, FIT_ROOM * spacingUnit())
        if (moved && intro) {
          instance.prepend(intro)
          stage.style.setProperty("--gap", "0px")
        }
        const introH = moved && intro ? intro.offsetHeight + parseFloat(getComputedStyle(intro).marginBottom) : 0
        const pinH = pin.offsetHeight
        const travel = instance.offsetHeight - pinH
        if (touch) instance.style.height = pinH + Math.round((travel + introH) / 34) * 34 + "px"
        else if (moved) instance.style.height = introH + pinH + travel + "px"
        instance.style.setProperty("--hang", hang(step) + "px")

        ring = rings.find((r) => getComputedStyle(r).display !== "none")
        gradient = ring?.querySelector("linearGradient") ?? null
        center = ring ? ring.viewBox.baseVal.width / 2 : 0
        radius = ring?.querySelector("circle")?.r.baseVal.value ?? 0
        half = parseFloat(getComputedStyle(stage).getPropertyValue("--card")) / 2
        tones = cards.map((c) => {
          const bg = getComputedStyle(c.firstElementChild as Element).backgroundColor
          return (bg.match(/[\d.]+/g) ?? ["0", "0", "0"]).slice(0, 3).map(Number) as RGB
        })

        tl = gsap.timeline().to(stage, { "--wheel": -step * last, duration: 1, ease: "none" })
        trigger = ScrollTrigger.create({
          trigger: pin,
          start: "top top",
          endTrigger: instance,
          end: "bottom bottom",
          scrub: touch ? 0.1 : true,
          animation: tl,
          onToggle: (self) => {
            snap.watch(self.isActive)
            spinning = self.isActive
            if (self.isActive && !ticking) {
              ticking = true
              gsap.ticker.add(tick)
            }
          },
        })
      }

      build()
      const offResize = app.on("resize", () => {
        build()
        ScrollTrigger.refresh()
      })
      // Font memengaruhi tinggi kartu: hitung ulang setelah font siap.
      let alive = true
      document.fonts?.ready.then(() => {
        if (!alive) return
        build()
        ScrollTrigger.refresh()
      })

      // Tinggi stage berubah saat variabel nav (--nav-space) atau font berubah: bangun ulang.
      let lastSize = ""
      let raf = 0
      const ro = new ResizeObserver(() => {
        const size = `${stage.offsetWidth}x${stage.offsetHeight}`
        if (size === lastSize) return
        const first = !lastSize
        lastSize = size
        if (first) return
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
          build()
          lastSize = `${stage.offsetWidth}x${stage.offsetHeight}`
          ScrollTrigger.refresh()
        })
      })
      ro.observe(stage)

      return () => {
        alive = false
        ro.disconnect()
        cancelAnimationFrame(raf)
        offResize()
        cleanup()
        snap.destroy()
        pin.classList.remove("grid-lines")
      }
    },
    { scope: ref },
  )

  return <RoadmapMarkup ref={ref} />
}
