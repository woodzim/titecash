"use client"

import { useEffect, useRef } from "react"
import { app } from "@/lib/app"
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap"
import { initFeatureIcon } from "./feature-icons"
import { FeaturesMarkup } from "./markup"

type Description = {
  card: HTMLElement
  swap: HTMLElement | null
  splits: SplitText[]
  tl: gsap.core.Timeline
  enter: () => void
  leave: () => void
  texts: HTMLElement[]
}

/**
 * Hover kartu (pointer halus): catatan "Pro" naik keluar, deskripsi masuk per baris/kata.
 * Tanpa hover, deskripsi tersembunyi di dalam baris yang overflow:hidden.
 */
function initDescriptions(cards: HTMLElement[]): Description[] {
  const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!hover || reduce) return []

  return cards.flatMap((card) => {
    const desc = card.querySelector<HTMLElement>(".features_card-desc")
    if (!desc) return []
    const note = card.querySelector<HTMLElement>(".features_card-note")
    const swap = card.querySelector<HTMLElement>(".features_card-swap")
    swap?.classList.add("is-swap")

    const texts = [note, desc].filter((e): e is HTMLElement => !!e)
    const splits = texts.map((e) => new SplitText(e, { type: "lines, words", aria: "none" }))
    const lines = splits.flatMap((s) => s.lines)
    if (lines.length) gsap.set(lines, { overflow: "hidden", paddingBottom: "0.1em", marginBottom: "-0.1em" })

    const descSplit = splits[splits.length - 1]
    const noteWords = note ? splits[0].words : []
    const tl = gsap.timeline({ paused: true, defaults: { ease: "power4", duration: 0.8 } })
    const out = 0.35
    const stagger = 0.02

    if (!descSplit.isSplit) {
      if (note) tl.to(note, { yPercent: -40, autoAlpha: 0, duration: out, ease: "power2.in" }, 0)
      tl.fromTo(desc, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1 }, note ? out : 0)
    }
    if (noteWords.length) tl.to(noteWords, { yPercent: -110, duration: out, ease: "power2.in", stagger }, 0)

    const start = noteWords.length ? out + stagger * (noteWords.length - 1) : 0
    descSplit.lines.forEach((line, i) => {
      tl.fromTo(line.querySelectorAll("div"), { yPercent: 110 }, { yPercent: 0, stagger: 0.03 }, start + i * 0.05)
    })

    const enter = () => {
      tl.timeScale(1).play()
    }
    const leave = () => {
      tl.timeScale(1.6).reverse()
    }
    card.addEventListener("mouseenter", enter)
    card.addEventListener("mouseleave", leave)
    return [{ card, swap, splits, tl, enter, leave, texts }]
  })
}

function killDescriptions(list: Description[]) {
  list.forEach(({ card, swap, splits, tl, enter, leave, texts }) => {
    card.removeEventListener("mouseenter", enter)
    card.removeEventListener("mouseleave", leave)
    tl.kill()
    splits.forEach((s) => s.revert())
    gsap.set(texts, { clearProps: "opacity,visibility,transform" })
    swap?.classList.remove("is-swap")
  })
}

export function Features() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const cards = [...root.querySelectorAll<HTMLElement>(".features_card")]
    if (!cards.length) return
    const cleanups: (() => void)[] = []

    // Ikon fitur (animasi loop, diputar saat terlihat).
    root.querySelectorAll<SVGSVGElement>('svg[data-module="FeatureIcon"]').forEach((svg) => {
      cleanups.push(initFeatureIcon(svg))
    })

    // Desktop: kartu "jatuh" ke depan (rotationX) saat masuk viewport, bertahap per kolom.
    const mm = gsap.matchMedia()
    mm.add("(min-width: 1024px)", () => {
      gsap.set(cards, { transformOrigin: "top center" })
      const triggers: ScrollTrigger[] = []
      root.querySelectorAll<HTMLElement>(".features_grid").forEach((grid) => {
        gsap.set(grid, { perspective: 900 })
        grid.querySelectorAll<HTMLElement>(".features_card").forEach((card, i) => {
          triggers.push(
            ScrollTrigger.create({
              trigger: card,
              start: "top bottom",
              onEnter: () => {
                gsap.set(card, { rotationX: -65, z: -500, opacity: 0 })
                gsap.to(card, {
                  rotationX: 0,
                  z: 0,
                  opacity: 1,
                  duration: 0.9,
                  ease: "power3.out",
                  delay: (i % 3) * 0.05,
                })
              },
            }),
          )
        })
      })
      return () => {
        triggers.forEach((t) => t.kill())
        gsap.killTweensOf(cards)
        gsap.set(cards, { clearProps: "transform,opacity" })
      }
    })
    cleanups.push(() => mm.revert())

    // Deskripsi saat hover; dipecah ulang setelah resize (baris bisa berubah).
    let descriptions: Description[] = []
    let destroyed = false
    const resetDescriptions = () => {
      if (destroyed) return
      killDescriptions(descriptions)
      descriptions = initDescriptions(cards)
    }
    cleanups.push(app.when("loaded", resetDescriptions))
    cleanups.push(app.on("resize", resetDescriptions))
    cleanups.push(() => {
      destroyed = true
      killDescriptions(descriptions)
      descriptions = []
    })

    // Mobile/tablet: accordion per fase.
    const items = [...root.querySelectorAll<HTMLElement>(".features_item")]
    let refreshTimer: ReturnType<typeof setTimeout> | undefined
    const scrollToItem = (item: HTMLElement) => {
      const open = items.find((it) => it !== item && it.classList.contains("is-open"))
      const shift =
        open && items.indexOf(open) < items.indexOf(item)
          ? (open.querySelector<HTMLElement>(".features_body")?.offsetHeight ?? 0)
          : 0
      const unit = parseFloat(getComputedStyle(document.body).fontSize) / 16
      // Sama dengan `nav.room` situs acuan: jarak atas nav + tinggi bilah nav.
      const nav = document.querySelector<HTMLElement>(".nav")
      const bar = nav?.querySelector<HTMLElement>(".nav_bar")
      const navRoom = nav && bar ? nav.getBoundingClientRect().top + bar.scrollHeight : 0
      const y = item.getBoundingClientRect().top + window.scrollY - shift - navRoom - unit * 20
      if (app.lenis) app.lenis.scrollTo(y, { duration: 0.6 })
      else window.scrollTo({ top: y, behavior: "smooth" })
    }
    const reveal = (item: HTMLElement) => {
      gsap.fromTo(
        item.querySelectorAll(".features_card"),
        { rotationX: -65, z: -500, opacity: 0 },
        {
          rotationX: 0,
          z: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.05,
          overwrite: true,
          clearProps: "transform,opacity",
        },
      )
    }
    const toggle = (item: HTMLElement) => {
      if (!window.matchMedia("(max-width: 1023px)").matches) return
      const opening = !item.classList.contains("is-open")
      if (opening) scrollToItem(item)
      items.forEach((it) => {
        const open = it === item && opening
        it.classList.toggle("is-open", open)
        it.querySelector(".features_toggle")?.setAttribute("aria-expanded", String(open))
      })
      if (opening) reveal(item)
      clearTimeout(refreshTimer)
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 650)
    }
    items.forEach((item) => {
      const aside = item.querySelector<HTMLElement>(".features_aside")
      if (!aside) return
      const onClick = () => toggle(item)
      aside.addEventListener("click", onClick)
      cleanups.push(() => aside.removeEventListener("click", onClick))
    })
    cleanups.push(() => clearTimeout(refreshTimer))

    return () => cleanups.reverse().forEach((fn) => fn())
  }, [])

  return <FeaturesMarkup ref={ref} />
}
