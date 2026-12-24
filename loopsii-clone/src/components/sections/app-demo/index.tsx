"use client"

import { useEffect, useRef } from "react"
import { app } from "@/lib/app"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import "./adm.css"
import { AppDemoController } from "./demo"
import { AppDemoMarkup } from "./markup"

/** Ukuran dasar judul (unit spacing-head) dan batas tambahan saat judul besar. */
const TITLE_BASE = 74
const TITLE_BOOST_MAX = 110
/** Lebar maksimum judul besar relatif lebar layar. */
const TITLE_MAX_W = 0.9

export function AppDemo() {
  const ref = useRef<HTMLElement>(null)

  // Judul "Karena itulah TiteCash hadir" mengecil dari sangat besar ke ukuran h2 saat di-scroll.
  useGSAP(
    () => {
      const instance = ref.current
      if (!instance) return
      const block = instance.querySelector<HTMLElement>(".app-demo_title")!
      const title = block.querySelector<HTMLElement>(".app-demo_heading .h2")!
      const stage = instance.querySelector<HTMLElement>(".app-demo_stage")!
      const cta = instance.querySelector<HTMLElement>(".dash-cta")

      let revealTl: gsap.core.Timeline | null = null
      let revealScroll: ScrollTrigger | null = null
      let pulse: IntersectionObserver | null = null
      let stageObserver: ResizeObserver | null = null
      let refreshTimer = 0

      const measure = () => {
        const progress = parseFloat(String(gsap.getProperty(title, "--progress"))) || 0
        gsap.set(title, { "--progress": 1 })
        instance.style.setProperty("--app-demo-block", `${block.getBoundingClientRect().height}px`)
        const w = title.getBoundingClientRect().width
        const boost = w
          ? Math.min(TITLE_BOOST_MAX, Math.max(0, TITLE_BASE * ((window.innerWidth * TITLE_MAX_W) / w - 1)))
          : TITLE_BOOST_MAX
        instance.style.setProperty("--app-demo-boost", boost.toFixed(2))
        gsap.set(title, { "--progress": progress })
      }

      const cleanup = () => {
        revealScroll?.kill()
        revealTl?.kill()
        pulse?.disconnect()
        stageObserver?.disconnect()
        window.clearTimeout(refreshTimer)
        revealScroll = revealTl = null
        pulse = stageObserver = null
        gsap.set(title, { clearProps: "transform,--progress" })
      }

      const build = () => {
        cleanup()
        if (!instance.getClientRects().length) return // tersembunyi (<1024px)
        gsap.set(title, { xPercent: -50, yPercent: -50 })
        measure()
        revealTl = gsap.timeline({ paused: true })
        revealTl.fromTo(title, { "--progress": 0 }, { "--progress": 1, duration: 0.8, ease: "none" })
        revealScroll = ScrollTrigger.create({
          trigger: instance,
          start: "top top-=45%",
          end: "+=65%",
          scrub: true,
          animation: revealTl,
          onRefresh: measure,
        })

        // Cincin denyut tombol CTA berhenti saat tidak terlihat.
        if (cta) {
          pulse = new IntersectionObserver(([e]) => cta.classList.toggle("is-paused", !e.isIntersecting))
          pulse.observe(cta)
        }

        // Tinggi stage berubah (mockup selesai dimuat) → refresh posisi ScrollTrigger.
        let height = stage.offsetHeight
        stageObserver = new ResizeObserver(() => {
          const h = stage.offsetHeight
          if (h === height) return
          height = h
          window.clearTimeout(refreshTimer)
          refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150)
        })
        stageObserver.observe(stage)
      }

      build()
      const offLoaded = app.when("loaded", build)
      const offResize = app.on("resize", build)
      return () => {
        offLoaded()
        offResize()
        cleanup()
      }
    },
    { scope: ref },
  )

  // Mockup aplikasi interaktif.
  useEffect(() => {
    const root = ref.current?.querySelector<HTMLElement>(".adm")
    if (!root) return
    const controller = new AppDemoController(root)
    return () => controller.destroy()
  }, [])

  return <AppDemoMarkup ref={ref} />
}
