"use client"

import { app, spacingUnit } from "@/lib/app"
import { gsap, ScrollTrigger } from "@/lib/gsap"

/**
 * Tumpukan kartu highlights (desktop >= 1024px): kartu sticky mengecil + miring (rotateX)
 * saat kartu berikutnya naik, lapisan gelap ("trame") menebal, judul ikut tertahan,
 * dan scroll "snap" lembut ke tiap kartu setelah berhenti menggulir.
 */

const SHRUNK_TOP = 20
const FIT_MARGIN = 20
const MIN_SCALE = 0.6
const SHADE = [0, 0.075, 0.15, 0.225, 0.3]
const FADE = [1, 0.75, 0.55, 0.4, 0.3]
const SNAP = { idle: 350, pass: 0.3, time: 1 }
const TOUCH_EVENTS = ["touchstart", "touchend", "touchcancel"] as const

const pickAt = (list: number[], pos: number) => {
  const p = Math.min(pos, list.length - 1)
  const i = Math.min(Math.floor(p), list.length - 2)
  return gsap.utils.interpolate(list[i], list[i + 1], p - i)
}

/** Snap scroll Lenis ke titik terdekat setelah diam (port kelas snap situs acuan). */
function createSnapper(stops: () => number[]) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const touchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches
  let off: (() => void) | null = null
  let timer: ReturnType<typeof setTimeout> | undefined
  let dir = 1
  let touching = false

  const snap = () => {
    const lenis = app.lenis
    if (touching || !lenis || lenis.isStopped || lenis.isLocked) return
    const list = stops()
    const cur = lenis.targetScroll
    const i = list.findIndex((s) => s > cur)
    if (i < 1) return
    const a = list[i - 1]
    const span = list[i] - a
    const p = (cur - a) / span
    const target = (dir > 0 ? p > SNAP.pass : 1 - p <= SNAP.pass) ? list[i] : a
    const dist = Math.abs(target - cur)
    if (dist > 1) {
      lenis.scrollTo(target, {
        duration: gsap.utils.clamp(0.5, SNAP.time, (dist / span) * 2),
        easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
      })
    }
  }
  const arm = () => {
    if (!off) return
    clearTimeout(timer)
    timer = setTimeout(snap, SNAP.idle)
  }
  const onTouch = (e: TouchEvent) => {
    touching = e.type === "touchstart"
    if (!touching) arm()
  }
  if (touchDevice) TOUCH_EVENTS.forEach((ev) => window.addEventListener(ev, onTouch, { passive: true }))

  const watch = (on: boolean) => {
    off?.()
    off = null
    clearTimeout(timer)
    const lenis = app.lenis
    if (!on || reduce || !lenis) return
    let last = lenis.targetScroll
    dir = lenis.direction || 1
    const onScroll = () => {
      if (lenis.targetScroll !== last) {
        dir = Math.sign(lenis.targetScroll - last)
        last = lenis.targetScroll
        arm()
      }
    }
    lenis.on("scroll", onScroll)
    off = () => lenis.off("scroll", onScroll)
    arm()
  }
  return {
    watch,
    destroy: () => {
      watch(false)
      if (touchDevice) TOUCH_EVENTS.forEach((ev) => window.removeEventListener(ev, onTouch))
    },
  }
}

/** Ruang yang dipakai nav di atas (sama dengan `nav.room` situs acuan: offset + tinggi nav). */
const navRoom = () => {
  const cs = getComputedStyle(document.body)
  return (parseFloat(cs.getPropertyValue("--nav-height")) || 0) + (parseFloat(cs.getPropertyValue("--nav-offset")) || 0)
}

export function initHighlightsStack(root: HTMLElement) {
  const cards = [...root.querySelectorAll<HTMLElement>(".highlights_card")]
  const wrap = root.querySelector<HTMLElement>(".highlights_cards")
  const title = root.querySelector<HTMLElement>(".highlights_title")
  if (!cards.length || !wrap) return () => {}
  const pinOffset = 40
  let destroyed = false

  const stops = () => {
    const [a, b] = cards.slice(0, 2).map((c) => parseFloat(getComputedStyle(c).top) || 0)
    const gap = parseFloat(getComputedStyle(wrap).rowGap) || 0
    let y = wrap.getBoundingClientRect().top + window.scrollY
    return cards.map((c, i) => {
      const s = y - a - ((b ?? a) - a) * i
      y += c.offsetHeight + gap
      return s
    })
  }
  const snapper = createSnapper(stops)

  let tweens: gsap.core.Tween[] = []
  let layers: { shade: (v: number) => void; fade: (v: number) => void }[] = []
  let stopList: number[] = []
  let snapTrigger: ScrollTrigger | null = null
  let depthTrigger: ScrollTrigger | null = null
  let unpin: (() => void) | null = null

  const getStackTop = () => {
    const h = title ? title.offsetHeight : 0
    const mb = (title && parseFloat(getComputedStyle(title).marginBottom)) || 0
    return pinOffset + h + mb
  }
  const setStackTop = () => wrap.style.setProperty("--stack-top", `${getStackTop()}px`)
  const reach = () => {
    const ref = cards[Math.max(0, cards.length - 2)]
    return (parseFloat(getComputedStyle(ref).top) || 0) + Math.max(...cards.map((c) => c.offsetHeight))
  }
  const fits = (margin: number) => reach() <= window.innerHeight - margin
  const shrink = (margin: number) => {
    const room = window.innerHeight - margin
    let k = 1
    for (let i = 0; i < 3 && k > MIN_SCALE; i++) {
      const r = reach()
      if (r <= room) return
      k = Math.max(MIN_SCALE, (k * room) / r)
      wrap.style.setProperty("--spacing", `calc(var(--size-font) / var(--size-unit) * ${k})`)
    }
  }
  const shade = (scroll: number) => {
    let acc = 0
    for (let i = layers.length - 1; i >= 0; i--) {
      const span = stopList[i + 1] - stopList[i] || 1
      acc += gsap.utils.clamp(0, 1, (scroll - stopList[i]) / span)
      layers[i].shade(pickAt(SHADE, acc))
      layers[i].fade(pickAt(FADE, acc))
    }
  }

  const stack = () => {
    setStackTop()
    const unit = spacingUnit()
    const tight = !fits(FIT_MARGIN * unit)
    if (tight) {
      wrap.style.setProperty("--stack-top", `${SHRUNK_TOP * unit}px`)
      shrink(FIT_MARGIN * unit)
    }
    const last = cards[cards.length - 1]
    cards.forEach((card, i) => {
      if (card === last) return
      tweens.push(
        gsap.to(card, {
          scale: 0.82 + i * 0.04,
          rotateX: "-8deg",
          immediateRender: true,
          scrollTrigger: { trigger: card, start: `top ${15 + i * 3}%`, endTrigger: last, end: "top 6%", scrub: true },
        }),
      )
    })
    layers = cards.slice(0, -1).map((card) => ({
      shade: gsap.quickSetter(card.querySelector(".highlights_trame"), "opacity") as (v: number) => void,
      fade: gsap.quickSetter(card.querySelectorAll(".highlights_text, .feature-visual"), "opacity") as (v: number) => void,
    }))
    stopList = stops()
    depthTrigger = ScrollTrigger.create({
      start: () => stops()[0],
      end: () => stops()[stops().length - 1],
      onRefresh: (self) => {
        stopList = stops()
        shade(self.scroll())
      },
      onUpdate: (self) => shade(self.scroll()),
    })
    shade(window.scrollY)

    if (title && !tight) {
      const setY = gsap.quickSetter(title, "y", "px") as (v: number) => void
      let titleTop = 0
      let distance = 0
      let room = 0
      const pinDistance = () => {
        const y = Number(gsap.getProperty(title, "y")) || 0
        const top = title.getBoundingClientRect().top + window.scrollY - y
        const lastTop = last.getBoundingClientRect().top + window.scrollY
        return Math.max(0, lastTop - getStackTop() - (top - pinOffset))
      }
      const measure = () => {
        const y = Number(gsap.getProperty(title, "y")) || 0
        titleTop = title.getBoundingClientRect().top + window.scrollY - y
        distance = pinDistance()
        room = navRoom()
      }
      const pin = () => setY(gsap.utils.clamp(0, distance, window.scrollY - titleTop + pinOffset + room))
      const onRefresh = () => {
        measure()
        pin()
      }
      const lenis = app.lenis
      if (lenis) lenis.on("scroll", pin)
      else window.addEventListener("scroll", pin, { passive: true })
      ScrollTrigger.addEventListener("refresh", onRefresh)
      onRefresh()
      unpin = () => {
        if (lenis) lenis.off("scroll", pin)
        else window.removeEventListener("scroll", pin)
        ScrollTrigger.removeEventListener("refresh", onRefresh)
      }
    }
  }

  const cleanup = () => {
    snapper.watch(false)
    snapTrigger?.kill()
    snapTrigger = null
    depthTrigger?.kill()
    depthTrigger = null
    layers = []
    tweens.forEach((t) => {
      t.scrollTrigger?.kill()
      t.kill()
    })
    tweens = []
    unpin?.()
    unpin = null
    wrap.style.removeProperty("--stack-top")
    wrap.style.removeProperty("--spacing")
    if (title) gsap.set(title, { clearProps: "transform" })
    gsap.set(cards, { clearProps: "transform" })
    cards.forEach((c) =>
      gsap.set(c.querySelectorAll(".highlights_trame, .highlights_text, .feature-visual"), { clearProps: "opacity" }),
    )
  }
  const build = () => {
    cleanup()
    if (window.innerWidth >= 1024) stack()
    snapTrigger = ScrollTrigger.create({
      start: () => stops()[0],
      end: () => stops()[stops().length - 1],
      onToggle: (self) => snapper.watch(self.isActive),
    })
  }

  build()
  const offResize = app.on("resize", () => {
    if (destroyed) return
    build()
  })

  return () => {
    destroyed = true
    offResize()
    cleanup()
    snapper.destroy()
  }
}
