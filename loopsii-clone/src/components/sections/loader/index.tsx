"use client"

import type { AnimationItem } from "lottie-web"
import { useEffect, useRef } from "react"
import { app, spacingUnit } from "@/lib/app"
import { gsap, SplitText } from "@/lib/gsap"
import { loadLottie, LOTTIE, lottieBounds } from "@/lib/lottie"
import { LoaderMarkup } from "./markup"

const EASE = "power3.inOut"
const LOGO_W = 445
const LOGO_H = 383
const LOOP_W = 300
const MARK_RATIO = 0.36
const LOGO_FRAMES = 21
const LOGO_HOLD = 20
const BOX = 290
const BOX_SM = 150
const MARK_SM = 2
const CROSS = 1.4
const LINE_DUR = 0.9
const REPEAT_SHIFT = 0.8

/** Batasi pembaruan beberapa kali per frame jadi satu (per kunci). */
const pending = new Map<string, () => void>()
let flushing = false
function perFrame(key: string, fn: () => void) {
  pending.set(key, fn)
  if (flushing) return
  flushing = true
  requestAnimationFrame(() => {
    flushing = false
    const fns = [...pending.values()]
    pending.clear()
    fns.forEach((f) => f())
  })
}

export function Loader() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const instance = ref.current
    if (!instance) return
    const q = <T extends Element = HTMLElement>(sel: string) => instance.querySelector<T & HTMLElement>(sel)!
    const sheet = q(".loader_sheet")
    const box = q(".loader_box")
    const frame = q(".loader_frame")
    const dots = [...instance.querySelectorAll<HTMLElement>(".loader_dot")]
    const linesX = [...instance.querySelectorAll<HTMLElement>(".loader_line-x")]
    const linesY = [...instance.querySelectorAll<HTMLElement>(".loader_line-y")]
    const counter = q(".loader_counter")
    const counterValue = q(".loader_counter-value")
    const logo = document.querySelector<HTMLElement>(".loader_logo")!
    const left = logo.querySelector<HTMLElement>(".loader_left")!
    const right = document.querySelector<HTMLElement>(".loader_right")!
    const main = document.querySelector<HTMLElement>("main")!
    const hero = main.querySelector<HTMLElement>(".hero_bottom")
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const repeat = document.documentElement.classList.contains("is-repeat")
    const animated = !!hero && !reduce
    const progress = { value: animated ? 0 : 100 }
    const work = { value: 0 }
    let anims: (AnimationItem | null)[] = []
    let square = { left: 0, top: 0, width: 0, height: 0 }
    let mark = { left: 0, top: 0, width: 0, height: 0 }
    let done = false
    let cancelled = false

    const count = () => {
      const v = Math.min(Math.round(progress.value), Math.round(work.value))
      counterValue.textContent = String(v).padStart(3, "0")
    }

    const setWork = (value: number) =>
      repeat
        ? Promise.resolve()
        : new Promise<void>((resolve) =>
            gsap.to(work, {
              value: value * 100,
              duration: 0.4,
              ease: "power1.out",
              overwrite: true,
              onUpdate: count,
              onComplete: resolve,
            }),
          )

    const place = () => {
      const rect = hero!.getBoundingClientRect()
      const small = window.matchMedia("(max-width: 479px)").matches
      const size = Math.min((small ? BOX_SM : BOX) * spacingUnit(), rect.width)
      square = {
        left: (window.innerWidth - size) / 2,
        top: (window.innerHeight - size) / 2,
        width: size,
        height: size,
      }
      Object.assign(box.style, {
        left: `${square.left}px`,
        top: `${square.top}px`,
        width: `${size}px`,
        height: `${size}px`,
      })
      const loopWidth = main.querySelector(".hero-el_loop")?.getBoundingClientRect().width || rect.width / 11
      const w = ((small ? MARK_SM : 1) * MARK_RATIO * loopWidth * LOGO_W) / LOOP_W
      const h = (w * LOGO_H) / LOGO_W
      mark = { width: w, height: h, left: square.left + (size - w) / 2, top: square.top + (size - h) / 2 }
      for (const el of [logo, right]) {
        Object.assign(el.style, { left: `${mark.left}px`, top: `${mark.top}px`, width: `${w}px`, height: `${h}px` })
      }
    }

    const playLogo = (items: (AnimationItem | null)[]) => {
      anims = items
      return Promise.all(
        items.map((a) =>
          a
            ? new Promise<void>((resolve) => {
                a.addEventListener("complete", () => resolve())
                a.playSegments([a.firstFrame, a.firstFrame + LOGO_FRAMES], true)
              })
            : Promise.resolve(),
        ),
      )
    }

    const enter = async () => {
      place()
      instance.classList.add("is-ready")
      logo.classList.add("is-ready")
      right.classList.add("is-ready")
      const logos = Promise.all([loadLottie(left, { path: LOTTIE.left }), loadLottie(right, { path: LOTTIE.right })])
      if (reduce) {
        anims = await logos
        anims.forEach((a) => a?.goToAndStop(LOGO_HOLD, true))
        return
      }
      const inset = spacingUnit() * 40
      const W = window.innerWidth
      const H = window.innerHeight
      const corners = [
        [inset, inset],
        [W - inset, inset],
        [W - inset, H - inset],
        [inset, H - inset],
      ]
      dots.forEach((d, i) => {
        const r = d.getBoundingClientRect()
        gsap.set(d, { x: corners[i][0] - (r.left + r.width / 2), y: corners[i][1] - (r.top + r.height / 2) })
      })
      gsap.set(linesX, { scaleX: 0 })
      gsap.set(linesY, { scaleY: 0 })
      gsap.set(counter, { autoAlpha: 0 })

      const tl = gsap.timeline()
      tl.to(dots, { x: 0, y: 0, duration: 1.1, ease: EASE, stagger: 0.04 }, 0.1)
        .to(linesY, { scaleY: 1, duration: 1, ease: EASE }, 0.55)
        .to(linesX, { scaleX: 1, duration: 1, ease: EASE }, 0.65)
        .to(frame, { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.2)
        .to(counter, { autoAlpha: 1, duration: 0.4, ease: "power2.out" }, 0.3)
        .to(progress, { value: 100, duration: 1.9, ease: "power2.inOut", onUpdate: count }, 0.3)
      let logoDone: Promise<unknown> = Promise.resolve()
      tl.call(() => void (logoDone = logos.then(playLogo)), undefined, 0.9)
      await tl.then()
      await logoDone
    }

    const entered = hero && !repeat ? enter() : Promise.resolve()

    const splitHero = (top: HTMLElement) => {
      const [title, rotator] = [...(top.querySelector(".h1")?.children ?? [])] as HTMLElement[]
      const copy = top.querySelector<HTMLElement>("h2")
      const splits = [
        title ? new SplitText(title, { type: "words", aria: "none" }) : null,
        copy ? new SplitText(copy, { type: "lines, words" }) : null,
      ]
      const clipped = [title, rotator, ...((splits[1]?.lines as HTMLElement[]) ?? [])].filter(Boolean)
      const titleWords = [splits[0]?.words, rotator && [...rotator.children]].filter(
        (w): w is Element[] => !!w && w.length > 0,
      )
      const copyWords = ((splits[1]?.lines as HTMLElement[]) ?? []).map((l) => [...l.children])
      const all = [...titleWords, ...copyWords].flat()
      gsap.set(clipped, { clipPath: "inset(-50% -100vw -0.2em -100vw)" })
      gsap.set(all, { yPercent: 130 })
      return {
        title: titleWords,
        copy: copyWords,
        revert: () => {
          gsap.set([...clipped, ...all], { clearProps: "clipPath,transform" })
          splits.forEach((s) => s?.revert())
        },
      }
    }

    const trail = () => {
      const dpr = window.devicePixelRatio || 1
      const snap = (v: number) => Math.round(v * dpr) / dpr
      const { left: l, top: t, width: w, height: h } = square
      const start = { l, t, r: l + w, b: t + h }
      const edges = { ...start }
      type Key = keyof typeof start
      const setter = (el: HTMLElement, key: Key | null, side: "left" | "top") =>
        key && {
          key,
          off: el.getBoundingClientRect()[side] - start[key],
          set: gsap.quickSetter(el, side === "left" ? "x" : "y", "px") as (v: number) => void,
        }
      const items = [
        ...linesX.map((el, i) => [el, null, i ? "b" : "t"] as const),
        ...linesY.map((el, i) => [el, i ? "r" : "l", null] as const),
        ...dots.map((el, i) => [el, i === 1 || i === 2 ? "r" : "l", i < 2 ? "t" : "b"] as const),
        [frame, "l", "t"] as const,
      ].map(([el, x, y]) => [setter(el, x as Key | null, "left"), setter(el, y as Key | null, "top")])
      const fr = frame.getBoundingClientRect()
      const frameOff = { l: fr.left - start.l, t: fr.top - start.t, r: fr.right - start.r, b: fr.bottom - start.b }
      const setW = gsap.quickSetter(frame, "width", "px") as (v: number) => void
      const setH = gsap.quickSetter(frame, "height", "px") as (v: number) => void
      const apply = (s: ReturnType<typeof setter>) =>
        s && s.set(snap(edges[s.key] + s.off) - snap(start[s.key] + s.off))
      return {
        edges,
        update: () => {
          items.forEach(([x, y]) => {
            apply(x)
            apply(y)
          })
          setW(snap(edges.r + frameOff.r) - snap(edges.l + frameOff.l))
          setH(snap(edges.b + frameOff.b) - snap(edges.t + frameOff.t))
        },
      }
    }

    const handOff = (
      tl: gsap.core.Timeline,
      opts: { hero: DOMRect; landing: HTMLElement | null; labels: HTMLElement[]; lines: HTMLElement; crossAt: (x: number) => number },
    ) => {
      const { hero: rect, landing, labels, lines, crossAt } = opts
      const from = lottieBounds(left)
      const to = landing ? lottieBounds(landing) : null
      const cx = from ? from.cx : mark.left + mark.width / 2
      const cy = from ? from.cy : mark.top + mark.height / 2
      const scale = to && from ? to.width / from.width : 1
      const tx = to ? to.cx : rect.left + rect.width / 2
      const ty = to ? to.cy : rect.top + rect.height / 2
      const rightAnim = anims[1]

      tl.to(counter, { autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 0)
      tl.call(
        () => {
          if (!rightAnim) return
          rightAnim.setSpeed(1.5)
          rightAnim.playSegments([rightAnim.firstFrame + LOGO_HOLD, rightAnim.firstFrame], true)
        },
        undefined,
        0,
      )
      tl.to(frame, { opacity: 0, duration: 0.5, ease: "power2.out" }, 0.3)

      const tr = trail()
      tl.to(tr.edges, { l: rect.left, t: rect.top, r: rect.right, b: rect.bottom, duration: 0.8, ease: EASE, onUpdate: tr.update }, 0.3)
      tl.to(
        logo,
        {
          x: tx - cx,
          y: ty - cy,
          scale,
          transformOrigin: `${cx - mark.left}px ${cy - mark.top}px`,
          duration: 0.8,
          ease: EASE,
        },
        0.3,
      )
      tl.to(sheet, { yPercent: -100, duration: 1, ease: EASE }, 0.6)
      tl.set([...labels, lines], { autoAlpha: 1 }, 1.5)
      tl.set([...linesX, frame, ...dots], { autoAlpha: 0 }, 1.5)
      if (landing) tl.set(landing, { autoAlpha: 1 }, 1.5)
      tl.set(logo, { autoAlpha: 0 }, 1.5)

      const yLine = lines.querySelector<HTMLElement>(".hero_bottom-y-line")
      const reveal = linesY.map(() => ({ t: 0 }))
      const clip = (el: HTMLElement, y: number) =>
        (el.style.clipPath = `inset(0 0 ${el.getBoundingClientRect().bottom - y}px 0)`)
      const update = () =>
        perFrame("loader-lines", () => {
          const top = yLine?.getBoundingClientRect().top || 0
          linesY.forEach((el, i) => clip(el, top * (1 - reveal[i].t)))
        })
      tl.eventCallback("onUpdate", () => {
        if (tl.time() >= 1.5) update()
      })
      reveal.forEach((r, i) => tl.to(r, { t: 1, duration: 0.4, ease: "power3.out" }, crossAt(i ? rect.right : rect.left)))
    }

    const release = () => {
      document.documentElement.classList.remove("is-loading")
      app.lenis?.start()
    }

    const uncover = () => {
      instance.style.display = "none"
      logo.style.display = "none"
      right.style.display = "none"
      document.documentElement.classList.remove("is-repeat")
    }

    const finish = () => {
      main.style.visibility = "visible"
      release()
      app.trigger("nav-reveal")
      anims.forEach((a) => a?.destroy())
      uncover()
      app.trigger("loaded")
    }

    const exit = async () => {
      await entered
      if (cancelled) return
      if (done || !hero) return finish()
      done = true
      const rect = hero.getBoundingClientRect()
      const top = main.querySelector<HTMLElement>(".hero_top")!
      const topLine = main.querySelector<HTMLElement>(".hero_top-line")!
      const labels = [...main.querySelectorAll<HTMLElement>(".hero_label")]
      const labelTexts = [...main.querySelectorAll<HTMLElement>(".hero_label-text")]
      const lines = main.querySelector<HTMLElement>(".hero_bottom-lines")!
      const travels = getComputedStyle(lines).getPropertyValue("--hero-travel").trim() !== "0"
      const landing = main.querySelector<HTMLElement>(travels ? ".intro_mark" : ".hero-el_mark")
      if (landing) await loadLottie(landing, { path: LOTTIE.loop, frame: LOGO_FRAMES })
      app.lenis?.scrollTo(0, { immediate: true, force: true })

      if (reduce) {
        main.style.visibility = "visible"
        await gsap.to(instance, { autoAlpha: 0, duration: 0.3 })
        return finish()
      }

      const split = splitHero(top)
      const cells = [...main.querySelectorAll<HTMLElement>(".hero-el_cell:not(.hero-el_loop)")]
      const cxHero = rect.left + rect.width / 2
      const cyHero = rect.top + rect.height / 2
      const dist = cells.map((c) => {
        const r = c.getBoundingClientRect()
        return Math.hypot(r.left + r.width / 2 - cxHero, r.top + r.height / 2 - cyHero)
      })
      const maxDist = Math.hypot(rect.width / 2, rect.height / 2)
      gsap.set(cells, { "--s": 0 })
      const lineRect = topLine.getBoundingClientRect()
      gsap.set(topLine, { scaleX: 0, transformOrigin: "0 50%" })
      gsap.set([...labels, lines], { autoAlpha: 0 })
      gsap.set(labelTexts, { autoAlpha: 0, y: 6 })
      if (landing && !repeat) gsap.set(landing, { autoAlpha: 0 })
      main.style.visibility = "visible"
      instance.classList.add("is-clear")
      if (repeat) uncover()

      const shift = repeat ? REPEAT_SHIFT : 0
      const lineStart = repeat ? 0 : CROSS
      const ease = gsap.parseEase(EASE)
      // Waktu saat garis atas melewati posisi x tertentu (invers easing, dicari biner).
      const crossAt = (x: number) => {
        const target = gsap.utils.clamp(0, 1, (x - lineRect.left) / lineRect.width)
        let lo = 0
        let hi = 1
        for (let i = 0; i < 20; i++) {
          if (ease((lo + hi) / 2) < target) lo = (lo + hi) / 2
          else hi = (lo + hi) / 2
        }
        return lineStart + LINE_DUR * hi
      }

      const tl = gsap.timeline()
      if (repeat) tl.to([...labels, lines], { autoAlpha: 1, duration: 0.5, ease: "power2.out" }, 0)
      else handOff(tl, { hero: rect, landing, labels, lines, crossAt })

      const loopEl = main.querySelector<HTMLElement>(travels ? ".intro_logo-bg" : ".hero-el_loop")
      const prop = travels ? "scale" : "--s"
      const grow = [loopEl, repeat && travels && landing].filter(Boolean) as HTMLElement[]
      if (loopEl) {
        gsap.set(grow, { [prop]: 0 })
        tl.to(grow, { [prop]: 1, duration: 0.7, ease: "back(1.2)" }, 0.8 - shift)
      }
      tl.to(
        cells,
        { "--s": 1, duration: 0.7, ease: "back(1.2)", stagger: (i: number) => Math.min(1, dist[i] / maxDist) * 0.45 },
        0.85 - shift,
      )
      tl.call(() => app.trigger("revealed"), undefined, ">")
      tl.call(release, undefined, repeat ? 0 : 1.5)
      tl.call(() => app.trigger("nav-reveal"), undefined, repeat ? 0 : 1.6)

      const rise = (groups: Element[][], at: number | string) =>
        groups.forEach((g, i) =>
          tl.to(g, { yPercent: 0, duration: 1, ease: "power4", stagger: 0.04 }, typeof at === "number" ? at + i * 0.08 : at),
        )
      rise(split.title, Math.max(0, crossAt(rect.left) - 0.25))
      rise(split.copy, "<0.2")
      tl.to(topLine, { scaleX: 1, duration: LINE_DUR, ease: EASE }, lineStart)
      tl.to(labelTexts, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.05 }, 1.7 - shift)

      await tl.then()
      split.revert()
      gsap.set([topLine, ...labels, ...labelTexts, lines], { clearProps: "all" })
      if (landing) gsap.set(landing, { clearProps: "opacity,visibility,transform" })
      if (loopEl) gsap.set(loopEl, { clearProps: travels ? "all" : "--s" })
      finish()
    }

    // Urutan pemuatan: progres naik bertahap mengikuti font & aset halaman.
    const boot = async () => {
      await setWork(0.35)
      await document.fonts.ready
      await setWork(0.75)
      if (document.readyState !== "complete") {
        await new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }))
      }
      await setWork(1)
      await exit()
    }
    void boot()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <LoaderMarkup ref={ref} />
      <div className="loader_right pointer-events-none fixed z-20" aria-hidden="true" />
      <div className="loader_logo pointer-events-none fixed z-20" aria-hidden="true">
        <div className="loader_left absolute inset-0" />
      </div>
    </>
  )
}
