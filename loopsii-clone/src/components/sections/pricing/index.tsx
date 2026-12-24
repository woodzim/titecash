"use client"

import { useRef } from "react"
import { app } from "@/lib/app"
import { gsap, useGSAP } from "@/lib/gsap"
import { PricingMarkup } from "./markup"
import { Paper } from "./paper"

type PlanKey = "monthly" | "yearly"

/**
 * Pricing: toggle bulanan/tahunan (kelas `is-yearly`, aria, harga aktif) dan efek kertas WebGL
 * (lihat `paper.ts`) yang menggulung/meniup kartu harga saat paket diganti. Tanpa WebGL atau
 * dengan prefers-reduced-motion, kartu DOM + transisi CSS yang dipakai.
 * Port dari Pricing.js + paper.js situs acuan.
 */
export function Pricing() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const instance = ref.current
      if (!instance) return
      const sw = instance.querySelector<HTMLButtonElement>("[data-switch]")
      const toggle = instance.querySelector<HTMLElement>(".pricing_toggle")
      const options = [...instance.querySelectorAll<HTMLElement>("[data-plan]")]
      const prices = [...instance.querySelectorAll<HTMLElement>("[data-plan-price]")]
      if (!sw || !toggle) return
      const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      let plan: PlanKey = "monthly"
      let paper: Paper | null = null

      const applyDom = (next: PlanKey) => {
        const yearly = next === "yearly"
        instance.classList.toggle("is-yearly", yearly)
        sw.setAttribute("aria-checked", String(yearly))
        options.forEach((o) => o.classList.toggle("is-active", o.dataset.plan === next))
        prices.forEach((p) => {
          const on = p.dataset.planPrice === next
          p.classList.toggle("is-active", on)
          p.setAttribute("aria-hidden", String(!on))
        })
      }
      const set = (next: PlanKey) => {
        if (next === plan) return
        plan = next
        applyDom(next)
        paper?.flip(next === "yearly" ? 1 : 0)
      }

      const onSwitch = () => set(plan === "monthly" ? "yearly" : "monthly")
      const onOption = (e: Event) => set((e.currentTarget as HTMLElement).dataset.plan as PlanKey)
      const onEnter = () => paper?.peek(true)
      const onLeave = () => paper?.peek(false)
      sw.addEventListener("click", onSwitch)
      options.forEach((o) => o.addEventListener("click", onOption))
      if (hover) {
        toggle.addEventListener("mouseenter", onEnter)
        toggle.addEventListener("mouseleave", onLeave)
      }

      const tick = () => paper?.update()
      const offResize = app.on("resize", () => paper?.resize())
      if (!reduce) {
        paper = new Paper(instance)
        if (paper.ok) gsap.ticker.add(tick)
        else {
          paper.destroy()
          paper = null
        }
      }

      return () => {
        sw.removeEventListener("click", onSwitch)
        options.forEach((o) => o.removeEventListener("click", onOption))
        toggle.removeEventListener("mouseenter", onEnter)
        toggle.removeEventListener("mouseleave", onLeave)
        gsap.ticker.remove(tick)
        offResize()
        paper?.destroy()
        paper = null
        applyDom("monthly")
      }
    },
    { scope: ref },
  )

  return <PricingMarkup ref={ref} />
}
