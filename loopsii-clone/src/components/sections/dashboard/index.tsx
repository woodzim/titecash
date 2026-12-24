"use client"

import { useRef } from "react"
import { app } from "@/lib/app"
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap"
import { DashboardMarkup } from "./markup"

const isTouch = () => window.matchMedia("(hover: none) and (pointer: coarse)").matches

/**
 * Versi dashboard untuk layar <1024px (di desktop diganti app-demo).
 * Judul muncul per kata, kartu-kartu bermunculan mengikuti scroll, kemiringan 3D mengikuti kursor,
 * dan cincin denyut CTA berhenti saat tidak terlihat.
 * (Grid WebGL berefek fluid di belakang mockup asli belum di-port.)
 */
export function Dashboard() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const instance = ref.current
      if (!instance) return
      const title = instance.querySelector<HTMLElement>("h2")!
      const wrapper = instance.querySelector<HTMLElement>(".dashboard_wrapper")
      const scene = instance.querySelector<HTMLElement>(".dashboard_scene")
      const stage = instance.querySelector<HTMLElement>(".dashboard_stage")
      const cta = instance.querySelector<HTMLElement>(".dash-cta")
      let active = false
      let offs: (() => void)[] = []

      const fitTitle = (parent: HTMLElement) => {
        title.style.setProperty("--progress", "1")
        title.style.width = "max-content"
        const v = (parseFloat(getComputedStyle(title).fontSize) * parent.clientWidth) / title.offsetWidth
        title.style.removeProperty("width")
        title.style.removeProperty("--progress")
        return v
      }

      const initTitle = () => {
        const desktop = window.matchMedia("(min-width: 1024px)").matches
        const parent = title.parentElement!
        parent.style.removeProperty("--title-fit")
        if (desktop) parent.style.setProperty("--title-fit", fitTitle(parent) + "px")
        const split = new SplitText(title, { type: "lines, words" })
        const tl = gsap.timeline({ paused: true })
        if (split.isSplit) {
          gsap.set(split.lines, { overflow: "hidden", paddingBottom: "0.1em", marginBottom: "-0.1em" })
          tl.fromTo(split.words, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "power4", stagger: 0.04 }, 0)
        }
        let st: ScrollTrigger
        if (desktop) {
          tl.fromTo(title, { "--progress": 0 }, { "--progress": 1, duration: 2, ease: "none" }, 0)
          st = ScrollTrigger.create({ trigger: parent, start: "top bottom", end: "center center", scrub: true, animation: tl })
        } else {
          st = ScrollTrigger.create({ trigger: parent, start: "top 85%", onEnter: () => tl.play() })
        }
        return () => {
          st.kill()
          tl.kill()
          split.revert()
        }
      }

      const initCards = () => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !wrapper || !scene) return () => {}
        const cards = [...scene.querySelectorAll<HTMLElement>(".dash-card, .dash-cta")]
        if (!cards.length) return () => {}
        const order = (el: HTMLElement) =>
          (parseFloat(el.style.getPropertyValue("--y")) || 0) + (parseFloat(el.style.getPropertyValue("--x")) || 0) * 0.3
        const max = Math.max(...cards.map(order)) || 1
        const tl = gsap.timeline({ paused: true })
        tl.fromTo(scene, { scale: 0.8, transformOrigin: "50% 0%" }, { scale: 1, duration: 1, ease: "power1.out" }, 0)
        for (const el of cards)
          tl.fromTo(el, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.25, ease: "back(1.2)" }, (order(el) / max) * 0.45)
        const st = ScrollTrigger.create(
          isTouch()
            ? { trigger: wrapper, start: "top 85%", onEnter: () => tl.duration(1.4).play() }
            : { trigger: wrapper, start: "top 95%", end: "+=80%", scrub: true, animation: tl },
        )
        return () => {
          st.kill()
          tl.kill()
          // Jangan "all": itu ikut menghapus --x/--y/--z (posisi kartu) dari atribut style.
          gsap.set([scene, ...cards], { clearProps: "transform,translate,rotate,scale,opacity,visibility" })
        }
      }

      const initTilt = () => {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || !scene || !stage) return () => {}
        const vars = { duration: 1.2, ease: "power3.out" }
        const rx = gsap.quickTo(stage, "rotationX", vars)
        const ry = gsap.quickTo(stage, "rotationY", vars)
        const cards = [...stage.querySelectorAll<HTMLElement>(".dash-card, .dash-cta")].map((el) => ({
          z: parseFloat(el.style.getPropertyValue("--z")) || 0,
          x: gsap.quickTo(el, "x", vars),
          y: gsap.quickTo(el, "y", vars),
        }))
        const move = (e: MouseEvent) => {
          const r = scene.getBoundingClientRect()
          if (r.bottom < 0 || r.top > window.innerHeight) return
          const a = gsap.utils.clamp(-1, 1, ((e.clientX - r.left) / r.width) * 2 - 1)
          const o = gsap.utils.clamp(-1, 1, ((e.clientY - r.top) / r.height) * 2 - 1) * -8
          const s = a * 8
          rx(o)
          ry(s)
          const unit = r.width / 1920
          const dx = Math.sin((s * Math.PI) / 180) * unit
          const dy = -Math.sin((o * Math.PI) / 180) * unit
          cards.forEach((c) => {
            c.x(c.z * dx)
            c.y(c.z * dy)
          })
        }
        window.addEventListener("mousemove", move)
        return () => {
          window.removeEventListener("mousemove", move)
          gsap.killTweensOf(stage)
          gsap.set(stage, { clearProps: "transform" })
        }
      }

      const initPulse = () => {
        if (!cta) return () => {}
        const io = new IntersectionObserver(([e]) => cta.classList.toggle("is-paused", !e.isIntersecting))
        io.observe(cta)
        return () => io.disconnect()
      }

      const stop = () => {
        offs.forEach((fn) => fn())
        offs = []
        active = false
      }
      const start = () => {
        stop()
        active = true
        offs = [initTitle(), initCards(), initTilt(), initPulse()]
      }
      // Hanya aktif saat bagian ini terlihat (<1024px).
      const sync = () => {
        const visible = instance.getClientRects().length > 0
        if (visible) start()
        else if (active) stop()
      }

      sync()
      const offLoaded = app.when("loaded", sync)
      const offResize = app.on("resize", sync)
      return () => {
        offLoaded()
        offResize()
        stop()
      }
    },
    { scope: ref },
  )

  return <DashboardMarkup ref={ref} />
}
