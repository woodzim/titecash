"use client"

import Lenis from "lenis"
import { useEffect } from "react"
import { app } from "@/lib/app"
import { gsap, ScrollTrigger } from "@/lib/gsap"

/**
 * Menyiapkan smooth scroll (Lenis) yang disinkronkan dengan ticker GSAP dan ScrollTrigger,
 * dengan konfigurasi yang sama seperti situs acuan. Scroll dikunci sampai loader selesai.
 */
export function SiteRuntime() {
  useEffect(() => {
    app.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    history.scrollRestoration = "manual"
    window.scrollTo(0, 0)

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: false,
      syncTouchLerp: 0.08,
      wheelMultiplier: 1.6,
      autoRaf: false,
    })
    app.lenis = lenis
    if (!app.loaded) lenis.stop()

    const onScroll = () => ScrollTrigger.update()
    lenis.on("scroll", onScroll)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    const onRefresh = () => lenis.resize()
    ScrollTrigger.addEventListener("refresh", onRefresh)

    let timer: ReturnType<typeof setTimeout> | undefined
    const onResize = () => {
      clearTimeout(timer)
      timer = setTimeout(() => app.trigger("resize"), 150)
    }
    window.addEventListener("resize", onResize)

    return () => {
      clearTimeout(timer)
      window.removeEventListener("resize", onResize)
      ScrollTrigger.removeEventListener("refresh", onRefresh)
      gsap.ticker.remove(raf)
      lenis.destroy()
      app.lenis = null
    }
  }, [])

  return null
}
