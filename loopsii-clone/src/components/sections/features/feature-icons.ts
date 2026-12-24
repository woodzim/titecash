"use client"

import { CustomEase, gsap } from "@/lib/gsap"

/**
 * Animasi ikon fitur (`svg[data-module="FeatureIcon"]`), ditulis ulang dari modul FeatureIcon situs acuan.
 * Tiap layer SVG yang dianimasikan menyimpan transform awalnya di data-x/y/r/sx/sy (diekspor dari After
 * Effects). Animasi berjalan berulang dan hanya diputar saat ikon terlihat.
 */

const FRAME = 1 / 30

const ease = (id: string, data: string) => CustomEase.get(id) || CustomEase.create(id, data)

type Layer = {
  el: SVGGElement
  x: number
  y: number
  r: number
  sx: number
  sy: number
  apply: () => void
}

type Anim = gsap.core.Animation
type Factory = (svg: SVGSVGElement) => Anim

function layer(el: SVGGElement): Layer {
  const d = el.dataset
  const l: Layer = {
    el,
    x: +(d.x ?? 0),
    y: +(d.y ?? 0),
    r: +(d.r ?? 0),
    sx: +(d.sx ?? 1),
    sy: +(d.sy ?? 1),
    apply: () => el.setAttribute("transform", `translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.sx} ${l.sy})`),
  }
  return l
}

const all = <T extends Element>(root: Element, sel: string) => [...root.querySelectorAll<T>(sel)]
const one = (root: Element, name: string) => layer(root.querySelector<SVGGElement>(`[data-l="${name}"]`)!)
const many = (root: Element, sel: string) => all<SVGGElement>(root, sel).map(layer)

/** Tween objek layer, lalu tulis ulang atribut transform setiap update. */
const vars = (target: Layer | Layer[], v: gsap.TweenVars): gsap.TweenVars => ({
  ...v,
  onUpdate: () => (Array.isArray(target) ? target.forEach((t) => t.apply()) : target.apply()),
})

function build() {
  const aeOut = ease("aeOut", ".33,0,.25,1")
  const aeInOut = ease("aeInOut", ".33,0,.67,1")
  const aeIn = ease("aeIn", ".75,0,.67,1")
  const aeSine = ease("aeSine", ".25,0,.75,1")
  const aeStrong = ease("aeStrong", ".75,0,.83,1")

  const spin: Factory = (svg) => {
    const l = one(svg, "Vector")
    return gsap.to(l, vars(l, { r: "+=360", duration: 360 / 69, ease: "none", repeat: -1 }))
  }

  const slide =
    (name: string, prop: "x" | "y", from: number, to: number, duration: number, e: gsap.EaseString | gsap.EaseFunction = "none", repeatDelay = 0): Factory =>
    (svg) => {
      const l = one(svg, name)
      l[prop] = from
      l.apply()
      return gsap.to(l, vars(l, { [prop]: to, duration, ease: e, repeat: -1, repeatDelay }))
    }

  const trim =
    (steps: { from: string; to: string; duration: number; ease: gsap.EaseFunction }[]): Factory =>
    (svg) => {
      const path = svg.querySelector("[data-trim] path")
      const tl = gsap.timeline({ repeat: -1 })
      gsap.set(path, { drawSVG: steps[0].from })
      steps.forEach(({ from, to, duration, ease: e }) =>
        tl.fromTo(path, { drawSVG: from }, { drawSVG: to, duration, ease: e, immediateRender: false }),
      )
      return tl
    }

  /** Ratakan jarak antar layer (untuk pola yang bergeser tanpa ujung). */
  const spread = (layers: Layer[], gap: number) => {
    layers.sort((a, b) => a.x - b.x)
    const x0 = layers[0].x
    layers.forEach((l, i) => {
      l.x = x0 + i * gap
      l.apply()
    })
  }

  const icons: Record<string, Factory> = {
    reusable: spin,
    "final-invoice": spin,
    "follow-ups": spin,
    agreements: trim([
      { from: "0% 0%", to: "0% 100%", duration: 36.67 * FRAME, ease: aeOut },
      { from: "0% 100%", to: "100% 100%", duration: 18.33 * FRAME, ease: aeOut },
    ]),
    "todays-plate": trim([
      { from: "100% 100%", to: "0% 100%", duration: 25.1 * FRAME, ease: aeSine },
      { from: "0% 100%", to: "0% 0%", duration: 26.9 * FRAME, ease: aeOut },
    ]),
    deliverables: trim([
      { from: "100% 100%", to: "0% 100%", duration: 25.44 * FRAME, ease: aeSine },
      { from: "0% 100%", to: "0% 0%", duration: 25.56 * FRAME, ease: aeSine },
    ]),
    "deposit-invoice": (svg) => {
      const bars = many(svg, '[clip-path] [data-l^="Vector"]')
      bars.sort((a, b) => a.x - b.x)
      const offs = [0, 36, 90, 160, 255, 349, 420, 474]
      const scales = [0.97, 1.83, 2.38, 3.18, 4.19, 3.18, 2.38, 1.83]
      const xAt = (i: number) => -589 + 509 * Math.floor(i / 8) + offs[i % 8]
      const sAt = (i: number) => scales[i % 8]
      const state = { p: 0 }
      const update = () =>
        bars.forEach((b, i) => {
          b.x = xAt(i) + (xAt(i + 4) - xAt(i)) * state.p
          b.sx = sAt(i) + (sAt(i + 4) - sAt(i)) * state.p
          b.apply()
        })
      bars.forEach((b) => Object.assign(b, { y: 121.04, r: 0, sy: 1 }))
      update()
      return gsap.to(state, { p: 1, duration: 1, ease: aeOut, repeat: -1, repeatDelay: 23 * FRAME, onUpdate: update })
    },
    "client-portal": (svg) => {
      spread(many(svg, '[data-l="Null 7"] [data-l]'), 104.15)
      return slide("Null 7", "x", 294.65, 398.8, 104.15 / 117.8)(svg)
    },
    gantt: (svg) => {
      spread(many(svg, '[data-l="Null 8"] [data-l]'), 33.43)
      return slide("Null 8", "x", -29.42, 4.01, 33.43 / 95.4)(svg)
    },
    "meetings-hub": (svg) => {
      const a = one(svg, "Shape Layer 2")
      const b = one(svg, "Shape Layer 3")
      const c = one(svg, "Shape Layer 4")
      const seg = 17.33 * FRAME
      const hubA = ease("hubA", ".75,0,.83,.76")
      const hubB = ease("hubB", ".17,.13,0,1")
      const hubC = ease("hubC", ".75,0,0,1")
      const lerp = (from: number, to: number, t: number, e: gsap.EaseFunction) =>
        from + (to - from) * e(Math.min(1, Math.max(0, t)))
      const state = { t: 0 }
      const update = () => {
        const { t } = state
        a.x = t < seg ? lerp(55, 93.81, t / seg, hubA) : lerp(93.81, 168.8, (t - seg) / seg, hubB)
        b.x = lerp(168.8, 272.54, (t - seg) / seg, aeOut)
        c.x = lerp(-51.73, 55, (t - seg) / seg, hubC)
        a.apply()
        b.apply()
        c.apply()
      }
      update()
      return gsap.to(state, {
        t: 2 * seg,
        duration: 2 * seg,
        ease: "none",
        repeat: -1,
        repeatDelay: 53 * FRAME - 2 * seg,
        onUpdate: update,
      })
    },
    "ai-meeting": (svg) => {
      const l = one(svg, "Shape Layer 2")
      const tl = gsap.timeline({ repeat: -1, repeatRefresh: true })
      tl.to(l, vars(l, { r: "+=90", duration: 18 * FRAME, ease: aeInOut }), 0)
      tl.to(l, vars(l, { r: "+=90", duration: 18 * FRAME, ease: aeInOut }), 27 * FRAME)
      tl.set({}, {}, 53 * FRAME)
      return tl
    },
    "time-tracking": (svg) => {
      const l = one(svg, "Time tracking")
      const tl = gsap.timeline({ repeat: -1 })
      tl.set(l, vars(l, { r: 0 }), 0)
      ;[7, 14, 22, 29, 37, 44].forEach((f, i) =>
        tl.to(l, vars(l, { r: (i + 1) * 28, duration: FRAME, ease: "none" }), f * FRAME),
      )
      tl.set({}, {}, 52 * FRAME)
      return tl
    },
    dictation: (svg) => {
      const bars = all<SVGRectElement>(svg, "[data-bar]")
      const peaks = [48, 88, 120, 76, 40]
      const state = { t: 0 }
      return gsap.to(state, {
        t: 1,
        duration: 53 * FRAME,
        ease: "none",
        repeat: -1,
        onUpdate: () =>
          bars.forEach((bar, i) => {
            const k = 0.5 + 0.5 * Math.sin(2 * Math.PI * (state.t * (i % 2 ? 2 : 1) + i * 0.23))
            const h = 22 + (peaks[i] - 22) * k
            bar.setAttribute("height", h.toFixed(2))
            bar.setAttribute("y", ((120 - h) / 2).toFixed(2))
          }),
      })
    },
    "qa-change-log": slide("Null 12", "x", 130.05, 646.19, 516.14 / 295),
    "handoff-docs": slide("Null 9", "y", 1, -138.5, 53 * FRAME, aeIn),
    "earnings-forecast": slide("Null 11", "y", -60.36, 60, 31 * FRAME, aeStrong, 22 * FRAME),
    "capacity-check": slide("Null 10", "x", 0, 254.67, 52 * FRAME),
    "retro-notes": (svg) => {
      const notes = many(svg, "[clip-path] [data-l]").filter((l) => {
        const hidden = +(l.el.dataset.i ?? 0) <= 4
        if (hidden) l.el.style.display = "none"
        return !hidden
      })
      notes.sort((a, b) => b.x - a.x)
      const dur = 14.47 * FRAME
      const tl = gsap.timeline({ repeat: -1 })
      notes.forEach((l, i) => {
        const home = { x: l.x, y: 48.27 }
        const at = i * 4.83 * FRAME
        tl.to(l, vars(l, { x: home.x + 142, y: home.y + 144, duration: dur, ease: aeIn }), at)
        tl.fromTo(
          l,
          { x: home.x - 108, y: home.y - 114 },
          vars(l, { x: home.x, y: home.y, duration: dur, ease: aeOut, immediateRender: false }),
          at + 24 * FRAME,
        )
      })
      tl.set({}, {}, 53 * FRAME)
      return tl
    },
    pipeline: (svg) => {
      const corners: [Layer, number, number][] = [
        [one(svg, "l top"), 0, 1],
        [one(svg, "r top"), 151, 1],
        [one(svg, "l bottom"), 0, 153],
        [one(svg, "r bottom"), 151, 153],
      ]
      const dur = 18.9 * FRAME
      const tl = gsap.timeline({ repeat: -1, repeatDelay: FRAME })
      corners.forEach(([l, x, y]) => {
        const home = { x: l.x, y: l.y }
        tl.to(l, vars(l, { x, y, duration: dur, ease: aeOut }), 0)
        tl.to(l, vars(l, { ...home, duration: dur, ease: aeOut }), 33.09 * FRAME)
      })
      return tl
    },
  }
  return icons
}

let icons: Record<string, Factory> | null = null

/** Pasang animasi pada satu ikon. Mengembalikan fungsi pembersih. */
export function initFeatureIcon(svg: SVGSVGElement): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {}
  icons ??= build()
  const factory = icons[svg.dataset.icon ?? ""]
  if (!factory) return () => {}
  const tl = factory(svg).pause()
  const observer = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), {
    rootMargin: "50px 0px",
  })
  observer.observe(svg)
  return () => {
    observer.disconnect()
    tl.kill()
  }
}
