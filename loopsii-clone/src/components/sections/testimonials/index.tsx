"use client"

import { MorphSVGPlugin } from "gsap/MorphSVGPlugin"
import { useRef } from "react"
import { app } from "@/lib/app"
import { gsap, SplitText, useGSAP } from "@/lib/gsap"
import { TestimonialsMarkup } from "./markup"
import { InfiniteSlider } from "./slider"

gsap.registerPlugin(MorphSVGPlugin)

/** Jeda autoplay (ms). */
const AUTOPLAY = 5000
/** Path panah dan titik kecil untuk morph ikon panah saat hover. */
const ARROW = "M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z"
const DOT_END = "M10.167 0.3537L10.167 0.3467L10.174 0.3467L10.174 0.3537L10.167 0.3537Z"
const DOT_START = "M1.0195 9.4854L1.0244 9.4805L1.0293 9.4854L1.0244 9.4903L1.0195 9.4854Z"

type Slide = {
  element: HTMLElement
  wire: HTMLElement
  paper: HTMLElement
  img: HTMLImageElement | null
  texts: HTMLElement[]
  row: HTMLElement
  side: HTMLElement
  foot: HTMLElement
  feet: HTMLElement[]
  outlines: SVGPathElement[]
  lines: Element[]
  clip: string
  shift: string
}

/**
 * Testimonials: carousel tak berujung (drag, wheel horizontal, panah, klik kartu samping, keyboard,
 * autoplay 5 detik). Hanya bagian kartu yang berada di "lensa" tengah yang tampil sebagai kertas
 * (foto + teks); di luar lensa kartu tampil sebagai kerangka garis. Teks kutipan berganti dengan
 * animasi baris (SplitText), panah punya hover morph + warna, penghitung digulir.
 * Port dari Testimonials.js situs acuan.
 */
export function Testimonials() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const instance = ref.current
      if (!instance) return
      const stage = instance.querySelector<HTMLElement>(".testimonials_stage")
      const track = instance.querySelector<HTMLElement>(".testimonials_track")
      const strip = instance.querySelector<HTMLElement>(".testimonials_strip")
      const status = instance.querySelector<HTMLElement>("[data-status]")
      const prev = instance.querySelector<HTMLElement>('[data-dir="prev"]')
      const next = instance.querySelector<HTMLElement>('[data-dir="next"]')
      if (!stage || !track || !strip || !prev || !next) return

      const q = <T extends Element>(el: Element, sel: string) => el.querySelector(sel) as T
      const slides: Slide[] = ([...track.children] as HTMLElement[]).map((el) => ({
        element: el,
        wire: q(el, ".testimonials_layer--wire"),
        paper: q(el, ".testimonials_layer--paper"),
        img: el.querySelector<HTMLImageElement>(".testimonials_img"),
        texts: [
          ...el.querySelectorAll<HTMLElement>(
            ".testimonials_layer--paper :is(.testimonials_title, .testimonials_quote)",
          ),
        ],
        row: q(el, ".testimonials_layer--paper .testimonials_row"),
        side: q(el, ".testimonials_layer--paper .testimonials_side"),
        foot: q(el, ".testimonials_layer--paper .testimonials_plate--foot"),
        feet: [...el.querySelectorAll<HTMLElement>(".testimonials_plate--foot")],
        outlines: [...el.querySelectorAll<SVGPathElement>(".testimonials_outline path")],
        lines: [],
        clip: "",
        shift: "",
      }))
      const total = Number(track.dataset.total) || slides.length
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      let index = 0
      let sleeping = true
      let wait = 0
      let hovered = false
      let focused = false
      let downX = 0
      let slot = 0
      let card = 0
      let lens = 0
      let primed = false
      let plain = false
      let splits: SplitText[] = []

      /** Bentuk outline kartu (path SVG) mengikuti ukuran tiap plate. */
      const shape = (s: Slide) => {
        const px = (el: Element, prop: "width" | "height" | "borderBottomLeftRadius") =>
          parseFloat(getComputedStyle(el)[prop])
        const w = px(s.paper, "width")
        const h = px(s.paper, "height")
        const rowH = px(s.row, "height")
        const sideW = px(s.side, "width")
        const r = px(s.foot, "borderBottomLeftRadius")
        const o = 0.5
        const rr = (r - o).toFixed(2)
        const pt = (x: number, y: number) => `${x.toFixed(2)} ${y.toFixed(2)}`
        const arc = (x: number, y: number) => `A${rr} ${rr} 0 0 1 ${pt(x, y)}`
        const d = [
          `M${pt(sideW + r, o)}`,
          `L${pt(w - r, o)}`,
          arc(w - o, r),
          `L${pt(w - o, rowH - r)}`,
          arc(w - r, rowH - o),
          `L${pt(w - r, rowH + o)}`,
          arc(w - o, rowH + r),
          `L${pt(w - o, h - r)}`,
          arc(w - r, h - o),
          `L${pt(r, h - o)}`,
          arc(o, h - r),
          `L${pt(o, sideW + r)}`,
          arc(r, sideW + o),
          `L${pt(sideW + o, sideW + o)}`,
          `L${pt(sideW + o, r)}`,
          arc(sideW + r, o),
          "Z",
        ].join("")
        s.feet.forEach((f) => f.style.setProperty("--top", `${rowH}px`))
        s.outlines.forEach((p) => p.setAttribute("d", d))
      }

      const render = () => {
        const values = slider.parallaxValues
        if (!values || !slot) return
        slides.forEach((s, i) => {
          const pos = values[i]
          const left = pos * slot - card / 2
          const a = Math.min(card, Math.max(0, -lens - left))
          const o = Math.min(card, Math.max(0, left + card - lens))
          const out = a + o >= card - 0.5
          const clip = out ? "none" : `inset(0 ${o.toFixed(2)}px 0 ${a.toFixed(2)}px)`
          if (clip !== s.clip) {
            s.clip = clip
            s.paper.style.visibility = out ? "hidden" : "visible"
            if (!out) s.paper.style.clipPath = clip
            const inside = !out && a + o === 0
            s.wire.style.visibility = inside ? "hidden" : "visible"
            s.wire.style.clipPath =
              out || inside
                ? "none"
                : a > 0
                  ? `inset(0 ${(card - a).toFixed(2)}px 0 0)`
                  : `inset(0 0 0 ${(card - o).toFixed(2)}px)`
          }
          const l = Math.max(-1, Math.min(1, pos))
          const shift = `translate3d(${(l * -12).toFixed(2)}%, 0, 0) scale(${(1 + Math.abs(l) * 0.3).toFixed(3)})`
          if (shift !== s.shift && s.img) {
            s.shift = shift
            s.img.style.transform = shift
          }
        })
        const t = ((-slider.current % total) + total) % total
        strip.style.transform = `translate3d(0, ${(-t).toFixed(3)}em, 0)`
      }

      const measure = () => {
        const paper = slides[0]?.paper
        if (!paper) return
        slot = slider.viewport.itemWidth
        card = parseFloat(getComputedStyle(paper).width)
        lens = card / 2 + parseFloat(getComputedStyle(stage).paddingTop)
        slider.config.dragSensitivity = 1 / slot
        slides.forEach(shape)
        render()
      }

      const change = (i: number, p: number) => {
        index = i
        const cur = slides[i]
        const old = slides[p]
        if (plain) {
          if (old && old !== cur) {
            gsap.to(old.texts, { autoAlpha: 0, duration: reduce ? 0 : 0.3, ease: "power2.in", overwrite: true })
          }
          gsap.to(cur.texts, {
            autoAlpha: 1,
            duration: reduce ? 0 : 0.6,
            ease: "power2.out",
            stagger: 0.06,
            delay: reduce ? 0 : 0.12,
            overwrite: true,
          })
        }
        if (old && old.lines.length) {
          gsap.to(old.lines, {
            yPercent: -110,
            duration: reduce ? 0 : 0.45,
            ease: "power3.in",
            stagger: 0.02,
            overwrite: true,
            onComplete: () => {
              gsap.set(old.lines, { yPercent: 110 })
            },
          })
        }
        if (cur.lines.length) {
          gsap.to(cur.lines, {
            yPercent: 0,
            duration: reduce ? 0 : 1.1,
            ease: "expo.out",
            stagger: 0.06,
            delay: reduce ? 0 : 0.12,
            overwrite: true,
          })
        }
        slides.forEach((s, n) => {
          if (n === i) s.element.removeAttribute("aria-hidden")
          else s.element.setAttribute("aria-hidden", "true")
        })
        if (status) status.textContent = `${(i % total) + 1} dari ${total}`
      }

      const slider = new InfiniteSlider(track, {
        lerpFactor: reduce ? 0.05 : 0.3,
        onSlideChange: change,
        onResize: measure,
      })

      // Teks kutipan dipecah per baris (dengan mask) supaya bisa digulir saat ganti slide.
      const split = () => {
        splits.forEach((s) => s.revert())
        splits = slides.flatMap((s, si) => {
          const parts: Element[][] = s.texts.map(() => [])
          return s.texts.map((el, ti) =>
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              aria: "none",
              autoSplit: true,
              onSplit: (self) => {
                parts[ti] = self.lines
                s.lines = parts.flat()
                gsap.set(self.lines, { yPercent: si === index ? 0 : 110 })
              },
            }),
          )
        })
        plain = !splits.some((s) => s.isSplit)
        slides.forEach((s, n) => {
          if (plain) s.lines = []
          gsap.set(s.texts, plain ? { autoAlpha: +(n === index) } : { clearProps: "opacity,visibility" })
        })
      }

      const prime = () => {
        if (primed) return
        primed = true
        slides.forEach(({ img }) => {
          if (!img) return
          img.loading = "eager"
          img.decode().catch(() => null)
        })
      }

      const wake = () => {
        if (!sleeping) return
        sleeping = false
        slider.init()
      }
      const go = (fn: () => void) => {
        wait = 0
        wake()
        fn()
      }

      const update = () => {
        if (sleeping) return
        slider.update()
        render()
        const { target, current, isDragging } = slider
        if (!isDragging && Math.abs(target - current) < 1e-4 && Math.abs(target - Math.round(target)) < 1e-4) {
          sleeping = true
        }
      }

      const autoplay = (dt: number) => {
        if (reduce || hovered || focused || slider.isDragging) return
        wait += Math.min(dt || 0, 100)
        if (wait >= AUTOPLAY) go(() => slider.goToNext())
      }

      const tick = (_time: number, deltaTime: number) => {
        autoplay(deltaTime)
        update()
      }

      // --- Interaksi
      const onPrev = () => go(() => slider.goToPrev())
      const onNext = () => go(() => slider.goToNext())
      const onWake = () => wake()
      const onDown = (e: PointerEvent) => {
        downX = e.clientX
        wait = 0
        wake()
      }
      const onClick = (e: MouseEvent) => {
        if (Math.abs(e.clientX - downX) > 6) return
        const i = slides.findIndex((s) => s.element.contains(e.target as Node))
        const n = Math.round(slider.parallaxValues?.[i] ?? 0)
        if (n) go(() => (slider.target = Math.round(slider.target) - n))
      }
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "ArrowLeft") onPrev()
        else if (e.key === "ArrowRight") onNext()
        else return
        e.preventDefault()
      }
      const onEnter = () => (hovered = true)
      const onLeave = () => (hovered = false)
      const onFocus = (e: FocusEvent) => (focused = (e.target as Element).matches(":focus-visible"))
      const onBlur = (e: FocusEvent) => (focused = instance.contains(e.relatedTarget as Node | null))

      prev.addEventListener("click", onPrev)
      next.addEventListener("click", onNext)
      track.addEventListener("pointerdown", onDown)
      track.addEventListener("click", onClick)
      track.addEventListener("wheel", onWake, { passive: true })
      instance.addEventListener("keydown", onKey)
      stage.addEventListener("mouseenter", onEnter)
      stage.addEventListener("mouseleave", onLeave)
      instance.addEventListener("focusin", onFocus)
      instance.addEventListener("focusout", onBlur)

      // --- Hover panah: lapisan warna menyapu oval + panah keluar/masuk (morph).
      const hovers = window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ? [prev, next].map((button) => {
            const layers = [...button.querySelectorAll<HTMLElement>(".btn_bg-solid, .btn_bg-item")]
            const [out, inn] = button.querySelectorAll<SVGPathElement>(".testimonials_glyph path")
            const sync = () =>
              layers.forEach((el, i) =>
                el.style.setProperty("--next", layers[i + 1]?.style.getPropertyValue("--progress") || "0"),
              )
            const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut", duration: 1 }, onUpdate: sync })
            layers.slice(1).forEach((el, i) => {
              tl.fromTo(el, { "--progress": 0 }, { "--progress": 1, duration: 1.5 }, i * 0.04)
            })
            if (out && inn) {
              tl.fromTo(out, { morphSVG: ARROW }, { morphSVG: DOT_END }, 0)
              tl.fromTo(inn, { morphSVG: DOT_START }, { morphSVG: ARROW }, 0.3)
            }
            sync()
            const enter = () => tl.timeScale(1.25).play()
            const leave = () => tl.timeScale(1.25).reverse()
            button.addEventListener("mouseenter", enter)
            button.addEventListener("mouseleave", leave)
            return { button, tl, enter, leave }
          })
        : []

      // --- Ticker hanya berjalan saat bagian terlihat.
      let ticking = false
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            prime()
            if (!ticking) gsap.ticker.add(tick)
            ticking = true
            wait = 0
            wake()
          } else {
            gsap.ticker.remove(tick)
            ticking = false
          }
        },
        { rootMargin: "100px 0px" },
      )
      observer.observe(instance)

      split()
      const offLoaded = app.when("loaded", prime)

      return () => {
        offLoaded()
        gsap.ticker.remove(tick)
        observer.disconnect()
        splits.forEach((s) => s.revert())
        slider.destroy()
        prev.removeEventListener("click", onPrev)
        next.removeEventListener("click", onNext)
        track.removeEventListener("pointerdown", onDown)
        track.removeEventListener("click", onClick)
        track.removeEventListener("wheel", onWake)
        instance.removeEventListener("keydown", onKey)
        stage.removeEventListener("mouseenter", onEnter)
        stage.removeEventListener("mouseleave", onLeave)
        instance.removeEventListener("focusin", onFocus)
        instance.removeEventListener("focusout", onBlur)
        hovers.forEach(({ button, tl, enter, leave }) => {
          tl.kill()
          button.removeEventListener("mouseenter", enter)
          button.removeEventListener("mouseleave", leave)
        })
        slides.forEach((s) => {
          s.paper.style.removeProperty("visibility")
          s.paper.style.removeProperty("clip-path")
          s.wire.style.removeProperty("visibility")
          s.wire.style.removeProperty("clip-path")
          s.img?.style.removeProperty("transform")
          s.feet.forEach((f) => f.style.removeProperty("--top"))
        })
        strip.style.removeProperty("transform")
      }
    },
    { scope: ref },
  )

  return <TestimonialsMarkup ref={ref} />
}
