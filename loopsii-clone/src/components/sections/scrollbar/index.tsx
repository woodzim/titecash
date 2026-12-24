"use client"

import { useEffect, useRef } from "react"
import { app } from "@/lib/app"

/** Lebar area track (px), jarak atas/bawah, tinggi thumb minimum, dan jeda sebelum memudar (ms). */
const WIDTH = 14
const INSET = 4
const MIN_THUMB = 32
const IDLE = 1000

/**
 * Scrollbar kustom (kelas scrollbar di `Scroll` situs acuan). Scrollbar native disembunyikan lewat
 * `html[data-scrollbar]` (base.css, hanya untuk `pointer: fine`). Thumb muncul saat scroll
 * (`data-active`), melebar saat kursor di dekat tepi kanan (`data-near`), bisa di-drag
 * (`data-grabbing`), dan berwarna putih di atas bagian `[data-scrollbar-dark]` (`data-dark`).
 */
export function PageScrollbar() {
  const trackRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const thumb = thumbRef.current
    if (!track || !thumb || !matchMedia("(pointer: fine)").matches) return

    const root = document.documentElement
    const darks = [...document.querySelectorAll<HTMLElement>("[data-scrollbar-dark]")]
    let scrollable = true
    let width = 0
    let length = 0
    let size = 0
    let limit = 0
    let drag: { from: number; start: number } | null = null
    let idle = 0
    let last = window.scrollY

    const position = () => {
      const offset = Math.min(Math.max(window.scrollY / limit, 0), 1) * (length - size)
      thumb.style.transform = `translate3d(0, ${offset}px, 0)`
      const x = width - WIDTH / 2
      const y = INSET + offset + size / 2
      const dark = darks.some((el) => {
        const r = el.getBoundingClientRect()
        return r.left <= x && r.right >= x && r.top <= y && r.bottom >= y
      })
      if (track.hasAttribute("data-dark") !== dark) track.toggleAttribute("data-dark", dark)
    }

    const measure = () => {
      const view = root.clientHeight
      const total = root.scrollHeight
      limit = total - view
      const hide = !scrollable || limit < 1 || length <= MIN_THUMB
      if (track.hidden !== hide) track.hidden = hide
      if (hide) return
      size = Math.min(length, Math.max(MIN_THUMB, (length * view) / total))
      thumb.style.height = `${size}px`
      position()
    }

    const place = () => {
      scrollable = !/hidden|clip/.test(getComputedStyle(root).overflowY)
      width = root.clientWidth
      length = root.clientHeight - INSET * 2
      measure()
    }

    const settle = () => {
      clearTimeout(idle)
      idle = window.setTimeout(() => {
        if (!drag) delete track.dataset.active
      }, IDLE)
    }

    const onScroll = () => {
      measure()
      const y = window.scrollY
      if (track.hidden || y === last) return
      last = y
      track.dataset.active = ""
      settle()
    }

    const near = (e: PointerEvent) => {
      const isNear =
        !track.hidden &&
        e.clientX >= width - WIDTH &&
        e.clientY >= INSET &&
        e.clientY <= INSET + length
      if (isNear !== track.hasAttribute("data-near")) track.toggleAttribute("data-near", isNear)
    }

    const onLeave = (e: PointerEvent) => {
      if (!track.contains(e.relatedTarget as Node | null)) delete track.dataset.near
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      e.preventDefault()
      thumb.setPointerCapture(e.pointerId)
      drag = { from: e.clientY, start: window.scrollY }
      track.dataset.grabbing = ""
    }

    const onMove = (e: PointerEvent) => {
      if (!drag || length <= size) return
      const target = drag.start + ((e.clientY - drag.from) / (length - size)) * limit
      if (app.lenis) app.lenis.scrollTo(target, { immediate: true })
      else window.scrollTo(0, target)
    }

    const onUp = (e: PointerEvent) => {
      drag = null
      delete track.dataset.grabbing
      near(e)
      settle()
    }

    const resizeObserver = new ResizeObserver(place)
    resizeObserver.observe(document.body)
    // Kelas `is-loading`/`lenis-stopped` atau style overflow di <html> mengubah apakah halaman bisa di-scroll.
    const mutations = new MutationObserver(place)
    mutations.observe(root, { attributes: true, attributeFilter: ["class", "style"] })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", place)
    root.addEventListener("pointermove", near, { passive: true })
    root.addEventListener("pointerleave", onLeave)
    thumb.addEventListener("pointerdown", onDown)
    thumb.addEventListener("pointermove", onMove)
    thumb.addEventListener("pointerleave", near)
    thumb.addEventListener("lostpointercapture", onUp)
    place()

    return () => {
      clearTimeout(idle)
      resizeObserver.disconnect()
      mutations.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", place)
      root.removeEventListener("pointermove", near)
      root.removeEventListener("pointerleave", onLeave)
      thumb.removeEventListener("pointerdown", onDown)
      thumb.removeEventListener("pointermove", onMove)
      thumb.removeEventListener("pointerleave", near)
      thumb.removeEventListener("lostpointercapture", onUp)
      track.hidden = true
      for (const attr of ["data-active", "data-near", "data-grabbing", "data-dark"]) {
        track.removeAttribute(attr)
      }
    }
  }, [])

  return (
    <div ref={trackRef} className="page-scrollbar" aria-hidden="true" hidden>
      <div ref={thumbRef} className="page-scrollbar_thumb" />
    </div>
  )
}
