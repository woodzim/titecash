"use client"

import { useEffect, useRef } from "react"
import { app } from "@/lib/app"
import { gsap } from "@/lib/gsap"
import { ClockSim } from "./clock"
import { WaitlistMarkup } from "./markup"

/**
 * Bagian waitlist: modul `Counter` (angka naik dari 0 ke target dalam 1,4 detik, ease cubic-out)
 * dan modul `Clock` (jam dengan bentuk-bentuk yang disapu jarum detik, lihat clock.ts).
 * Tombol `.btn` ditangani `runtime/buttons.tsx`.
 */
export function Waitlist() {
  const ref = useRef<HTMLElement>(null)

  // Counter. Situs acuan mengambil jumlah terbaru dari `/api/users-count`; clone tidak punya API,
  // jadi target memakai angka di markup.
  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(".counter")
    if (!el) return
    const original = el.textContent?.trim() ?? ""
    const target = parseInt(original.replace(/\D/g, ""), 10) || 0
    // Akhiran non-angka (mis. "+" pada "1000+") ikut ditampilkan selama hitungan.
    const suffix = original.replace(/^[\d.,\s]+/, "")
    el.textContent = `0${suffix}`
    let raf = 0
    const start = performance.now()
    const frame = (now: number) => {
      const t = Math.min((now - start) / 1400, 1)
      el.textContent = `${Math.round(target * (1 - (1 - t) ** 3))}${suffix}`
      if (t < 1) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      el.textContent = original
    }
  }, [])

  // Clock.
  useEffect(() => {
    const root = ref.current?.querySelector<HTMLElement>(".clock")
    if (!root?.querySelector(".clock_canvas")) return
    let sim: ClockSim
    try {
      sim = new ClockSim(root)
    } catch (error) {
      console.warn("[Clock] canvas gagal dibuat", error)
      return
    }

    let inView = false
    const observer = new IntersectionObserver((entries) => (inView = entries[0].isIntersecting), {
      rootMargin: "15%",
    })
    observer.observe(root)

    const tick = (_time: number, delta: number) => {
      if (inView) sim.update(delta)
    }
    gsap.ticker.add(tick)

    // Gerak kursor menjadi "angin" di dalam jam (hanya perangkat dengan pointer presisi).
    const fine = matchMedia("(pointer: fine)").matches
    const onPointerMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect()
      sim.pointer(e.clientX - rect.left, e.clientY - rect.top, performance.now())
    }
    if (fine) window.addEventListener("pointermove", onPointerMove, { passive: true })

    const offResize = app.on("resize", () => sim.resize())

    return () => {
      gsap.ticker.remove(tick)
      observer.disconnect()
      window.removeEventListener("pointermove", onPointerMove)
      offResize()
    }
  }, [])

  return <WaitlistMarkup ref={ref} />
}
