"use client"

import { useEffect, useRef } from "react"
import { app } from "@/lib/app"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { FoldersMarkup } from "./markup"

// Satuan di bawah ini dalam unit tile (lebar tile = 910).
const STEP = 88 // jarak vertikal antar map
const TOP0 = -240 // posisi slot 0
const SLOTS = 12 // jumlah map di markup
const SPARES = 8 // map cadangan di bawah tile, didaur ulang ke atas
const BIG = SPARES // setiap langkah ke-3 menggeser sebanyak ini
const PAUSE = 1.4 // jeda antar langkah (detik)
const HOVER = 70 // geser ke bawah saat di-hover

/** Nama dokumen di tab map, bergiliran dari atas ke bawah (lanjutan urutan di markup). */
const LABELS = ["Dokumen", "Nota", "Invoice", "Slip Gaji", "Laporan"]
const nextLabel = (prev?: string | null) => LABELS[(LABELS.indexOf(prev?.trim() ?? "") + 1) % LABELS.length]

/** Aset yang perlu dicerminkan agar tab label ada di posisi yang benar. */
const MIRROR: Record<string, boolean> = {
  "folder-204": true,
  "folder-205": false,
  "folder-206": true,
  "folder-207": true,
  "folder-208": false,
  "folder-209": true,
  "folder-196": false,
}

/** Tiga kolom tab (posisi label) dan aset warna yang bergantian di tiap kolom. */
const COLUMNS = [
  { x: 728, assets: ["folder-204", "folder-207"] },
  { x: 410, assets: ["folder-205", "folder-208"] },
  { x: 101, assets: ["folder-206", "folder-209", "folder-196"] },
]

type Item = {
  el: HTMLElement
  img: HTMLImageElement
  label: HTMLElement | null
  slot: number
  asset?: string
  clone?: boolean
  createdLabel?: boolean
}

const topOf = (slot: number) => TOP0 + STEP * slot

export function Folders() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = ref.current
    const tile = section?.querySelector<HTMLElement>(".folders_tile")
    const stack = section?.querySelector<HTMLElement>(".folders_stack")
    if (!section || !tile || !stack) return

    // Simpan keadaan awal markup agar bisa dipulihkan saat cleanup (Strict Mode / HMR).
    const original = [...stack.querySelectorAll<HTMLElement>(".folders_item")]
    const snapshot = original.map((el) => {
      const img = el.querySelector("img")!
      const label = el.querySelector<HTMLElement>(".folders_label")
      return { el, img, src: img.getAttribute("src"), imgClass: img.className, top: el.style.getPropertyValue("--top"), label, x: label?.style.getPropertyValue("--x") ?? "", text: label?.textContent ?? "" }
    })

    const items: Item[] = original.map((el, slot) => ({
      el,
      img: el.querySelector("img")!,
      label: el.querySelector<HTMLElement>(".folders_label"),
      slot,
    }))
    const assetIndex = COLUMNS.map(() => 0)
    let tops: number[] = []
    let count = 0
    let active: gsap.core.Timeline | null = null
    let destroyed = false

    const order = () => items.forEach((it) => (it.el.style.zIndex = String(it.slot + 1)))

    const dress = (it: Item, prev?: string, prevLabel?: string | null) => {
      const c = COLUMNS.findIndex((col) => prev && col.assets.includes(prev))
      const ci = c < 0 ? it.slot % COLUMNS.length : (c + 1) % COLUMNS.length
      const col = COLUMNS[ci]
      const asset = col.assets[assetIndex[ci]++ % col.assets.length]
      it.asset = asset
      it.img.src = `/folders/${asset}.svg`
      it.img.classList.toggle("-scale-x-100", MIRROR[asset])
      if (!it.label) {
        const label = document.createElement("span")
        label.className = "folders_label absolute top-21 font-hand"
        it.el.append(label)
        it.label = label
        it.createdLabel = true
      }
      it.label.textContent = nextLabel(prevLabel)
      it.label.style.setProperty("--x", String(col.x))
      it.el.style.setProperty("--top", String(topOf(it.slot)))
    }

    const refresh = () => {
      items.sort((a, b) => a.slot - b.slot)
      tops = items.map((it) => topOf(it.slot))
      order()
    }

    // Map cadangan: salinan map terakhir, ditempel di bawah tile.
    items.forEach((it) => (it.asset = (it.img.getAttribute("src")?.match(/folder-\d+/) ?? [])[0]))
    const template = items[items.length - 1].el
    for (let i = 0; i < SPARES; i++) {
      const el = template.cloneNode(true) as HTMLElement
      const it: Item = {
        el,
        img: el.querySelector("img")!,
        label: el.querySelector<HTMLElement>(".folders_label"),
        slot: SLOTS + i,
        clone: true,
      }
      const last = items[items.length - 1]
      dress(it, last.asset, last.label?.textContent)
      stack.append(el)
      items.push(it)
    }
    refresh()

    const recycle = (by: number) => {
      items.forEach((it) => (it.slot -= by))
      const gone = items.filter((it) => it.slot < 0).sort((a, b) => a.slot - b.slot)
      const free: number[] = []
      for (let s = 0; s < 20; s++) if (!items.some((it) => it.slot === s)) free.push(s)
      gone.forEach((it, i) => {
        it.slot = free[i]
        const above = items.find((o) => o.slot === it.slot - 1)
        dress(it, above?.asset, above?.label?.textContent)
      })
      refresh()
    }

    const slide = (by: number, duration: number, stagger: number) => {
      const tl = gsap.timeline({
        onComplete: () => {
          recycle(by)
          step()
        },
      })
      ;[...items].reverse().forEach((it, i) => {
        tl.to(it.el, { "--top": topOf(it.slot - by), duration, ease: "power3.inOut" }, i * stagger)
      })
      tl.to({}, { duration: PAUSE })
      active = tl
    }

    function step() {
      if (destroyed) return
      count++
      if (count % 3 === 0) slide(BIG, 1.5, 0.02)
      else slide(gsap.utils.random([2, 3]), 1.1, 0.025)
    }

    const play = () => (active ? active.resume() : step())

    // Hover: map di bawah kursor dan sesudahnya turun sedikit, membuka map yang ditunjuk.
    const setters = new Map<HTMLElement, gsap.QuickToFunc>()
    const setter = (el: HTMLElement) => {
      let fn = setters.get(el)
      if (!fn) {
        fn = gsap.quickTo(el, "--hover", { duration: 0.6, ease: "power3.out" })
        setters.set(el, fn)
      }
      return fn
    }
    const onMove = (e: MouseEvent) => {
      const rect = tile.getBoundingClientRect()
      const scale = rect.width / 910
      const y = e.clientY - rect.top
      let index = 0
      tops.forEach((t, i) => {
        if (t * scale <= y) index = i
      })
      items.forEach((it, i) => setter(it.el)(i > index ? HOVER : 0))
    }
    const onLeave = () => items.forEach((it) => setter(it.el)(0))
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    if (fine) {
      tile.addEventListener("mousemove", onMove)
      tile.addEventListener("mouseleave", onLeave)
    }

    // Siklus tumpukan berjalan sendiri selama tile terlihat.
    let observer: IntersectionObserver | null = null
    const offLoaded = app.when("loaded", () => {
      if (destroyed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      observer = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : active?.pause()), {
        rootMargin: "10%",
      })
      observer.observe(tile)
    })

    // Pita grid (garis kotak 34px) versi CSS: hanya untuk perangkat sentuh, karena di desktop
    // pita ini sudah digambar oleh grid WebGL (canvas/gl/wiring.ts) dan akan dobel.
    const band = document.createElement("div")
    band.className = "grid-band grid-lines"
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) section.prepend(band)
    const sizeBand = () => {
      const h = section.getBoundingClientRect().height
      band.style.top = "0px"
      band.style.height = (Math.floor(h / 34 - 0.5) + 0.5) * 34 + "px"
    }
    sizeBand()
    ScrollTrigger.addEventListener("refresh", sizeBand)

    return () => {
      destroyed = true
      offLoaded()
      observer?.disconnect()
      active?.kill()
      tile.removeEventListener("mousemove", onMove)
      tile.removeEventListener("mouseleave", onLeave)
      ScrollTrigger.removeEventListener("refresh", sizeBand)
      band.remove()
      items.forEach((it) => {
        gsap.killTweensOf(it.el)
        if (it.clone) it.el.remove()
        else if (it.createdLabel) it.label?.remove()
      })
      snapshot.forEach(({ el, img, src, imgClass, top, label, x, text }) => {
        if (src) img.setAttribute("src", src)
        img.className = imgClass
        el.style.setProperty("--top", top)
        el.style.removeProperty("--hover")
        el.style.zIndex = ""
        label?.style.setProperty("--x", x)
        if (label) label.textContent = text
      })
    }
  }, [])

  return <FoldersMarkup ref={ref} />
}
