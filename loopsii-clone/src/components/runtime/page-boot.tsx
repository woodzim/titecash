"use client"

import { useEffect } from "react"
import { app } from "@/lib/app"

/**
 * Pengganti loader untuk halaman selain beranda: menunggu font siap, lalu menampilkan konten,
 * membuka scroll, memunculkan nav, dan mengirim event "loaded"/"revealed" yang ditunggu
 * komponen lain. Pasang setelah `<SiteRuntime />`.
 */
export function PageBoot() {
  useEffect(() => {
    let alive = true
    const boot = () => {
      if (!alive || app.loaded) return
      document.querySelector<HTMLElement>("main")?.style.setProperty("visibility", "visible")
      document.documentElement.classList.remove("is-loading")
      app.lenis?.start()
      app.trigger("nav-reveal")
      app.trigger("loaded")
      app.trigger("revealed")
    }
    // Jaga-jaga bila font lambat: jangan tahan halaman lebih dari 1,5 detik.
    const timer = setTimeout(boot, 1500)
    document.fonts?.ready.then(() => requestAnimationFrame(boot))
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [])

  return null
}
