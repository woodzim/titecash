"use client"

import { useRef } from "react"
import { app } from "@/lib/app"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { DistractionMarkup } from "./markup"
import { DistractionPhoto } from "./photo"

/** Skala minimum tag saat tidak muat tinggi layar. */
const MIN_TAG_SCALE = 0.6

const isTouch = () => window.matchMedia("(hover: none) and (pointer: coarse)").matches

export function Distraction() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const instance = ref.current
      if (!instance) return
      const titleWrapper = instance.querySelector<HTMLElement>(".title_wrapper")!
      const titles = [...titleWrapper.querySelectorAll<HTMLElement>(":scope > p")]
      const container = instance.querySelector<HTMLElement>(".container")!
      const wrapper = instance.querySelector<HTMLElement>(".distraction_wrapper")!
      const parenthesis = [...instance.querySelectorAll<HTMLElement>(".parenthesis")]
      const tags = [...instance.querySelectorAll<HTMLElement>(".inner-tag")]
      const tagsWrapper = instance.querySelector<HTMLElement>(".distraction_tags")!
      const lines = [...titleWrapper.querySelectorAll<HTMLElement>(":scope > .pointer-events-none > div")]
      const overlay = document.querySelector<HTMLElement>(".intro_overlay")

      const canvas = instance.querySelector<HTMLCanvasElement>(".distraction_photo")
      const photo = canvas ? new DistractionPhoto(canvas) : null

      let triggers: ScrollTrigger[] = []
      let timelines: gsap.core.Timeline[] = []

      const fitTags = () => {
        tagsWrapper.style.removeProperty("--spacing")
        if (!window.matchMedia("(min-width: 1024px)").matches) return
        const pad = (gsap.getProperty(container, "paddingLeft") as number) * 2
        const fs = gsap.getProperty(titles[0], "fontSize") as number
        const unit = parseFloat(getComputedStyle(document.body).fontSize) / 16
        const max = window.innerHeight - 40 * unit
        let scale = 1
        for (let i = 0; i < 3 && scale > MIN_TAG_SCALE; i++) {
          const tagsH = tagsWrapper.getBoundingClientRect().height - tags[0].getBoundingClientRect().height * 2
          const total = tagsH + titleWrapper.getBoundingClientRect().height + pad - fs * 0.2
          if (total <= max) return
          scale = Math.max(MIN_TAG_SCALE, (scale * (tagsH - (total - max))) / tagsH)
          tagsWrapper.style.setProperty("--spacing", `calc(var(--size-font) / var(--size-unit) * ${scale})`)
        }
      }

      const kill = () => {
        triggers.forEach((t) => t.kill())
        timelines.forEach((t) => t.kill())
        triggers = []
        timelines = []
      }

      const init = () => {
        kill()
        gsap.set(wrapper, { "--intro": 1, "--leave": 0 })
        const moving = [...titles, ...lines]
        gsap.set([...tags, ...parenthesis], { clearProps: "transform,opacity,visibility" })
        gsap.set(moving, { clearProps: "transform" })
        gsap.set(titleWrapper, { width: "auto", height: "auto" })
        fitTags()

        const before = moving.map((el) => el.getBoundingClientRect())
        const pad = (gsap.getProperty(container, "paddingLeft") as number) * 2
        const inset = pad * (parseFloat(getComputedStyle(wrapper).getPropertyValue("--frame-inset")) || 1)
        const fs = gsap.getProperty(titles[0], "fontSize") as number
        const openRect = parenthesis[0].parentElement!.getBoundingClientRect()
        const gap = parenthesis[1].parentElement!.getBoundingClientRect().left - openRect.right
        const tagsH = tagsWrapper.getBoundingClientRect().height
        const mobile = window.matchMedia("(max-width: 479px)").matches
        const height = mobile
          ? tagsH + titles.reduce((s, t) => s + t.getBoundingClientRect().height, 0) + pad + fs * 2.2
          : tagsH + titleWrapper.getBoundingClientRect().height + pad - tags[0].getBoundingClientRect().height * 2 - fs * 0.2
        gsap.set(titleWrapper, { width: window.innerWidth - inset, height })
        const after = moving.map((el) => el.getBoundingClientRect())

        const tl = gsap.timeline({ paused: true, defaults: { ease: "power4", force3D: true } })
        tl.fromTo(
          moving,
          { x: (i: number) => before[i].left - after[i].left, y: (i: number) => before[i].top - after[i].top },
          { x: 0, y: 0 },
        )
        tl.fromTo(
          parenthesis[0],
          { x: "0px", y: "0px" },
          {
            x: tags[0].getBoundingClientRect().left - openRect.left - openRect.width - gap + "px",
            y: -tagsWrapper.getBoundingClientRect().height / 2 + fs * 0.38 + "px",
          },
          "<",
        )
        tl.fromTo(
          parenthesis[1],
          { x: "0px", y: "0px" },
          {
            x:
              tags[tags.length - 1].getBoundingClientRect().right +
              gap -
              parenthesis[1].parentElement!.getBoundingClientRect().left +
              "px",
            y: tagsWrapper.getBoundingClientRect().height / 2 - fs * 0.38 + "px",
          },
          "<",
        )
        const from = tags.findIndex((t) => t.hasAttribute("data-tag-origin"))
        tl.fromTo(
          tags,
          { opacity: 0, scale: 0.01, force3D: true },
          {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: "back(1.2)",
            stagger: { each: 0.02, from: from >= 0 ? from : "center" },
          },
          "<",
        )

        const scrub = !isTouch() || 0.1
        const scroll = ScrollTrigger.create({
          trigger: instance,
          start: "top top",
          end: mobile ? "bottom bottom" : "bottom bottom+=50%",
          scrub,
          animation: tl,
        })

        const leaveTl = gsap.timeline({ paused: true, defaults: { ease: "none", duration: 1 } })
        leaveTl.fromTo(wrapper, { "--leave": 0 }, { "--leave": 1 })
        const leaveScroll = ScrollTrigger.create({
          trigger: instance,
          start: "bottom bottom",
          end: "+=100%",
          scrub,
          animation: leaveTl,
        })

        const revealTl = gsap.timeline({ paused: true, defaults: { ease: "none", duration: 1 } })
        revealTl.fromTo(wrapper, { "--intro": 0 }, { "--intro": 1 })
        if (overlay) revealTl.fromTo(overlay, { "--progress": 0 }, { "--progress": 0.6, duration: 0.6 }, "<")

        // Catatan: di situs acuan modul ini juga menyetel --nav-inverse; di clone hal itu
        // ditangani komponen nav (dihitung dari tumpang-tindih nav dengan .distraction_wrapper).

        const revealScroll = ScrollTrigger.create({
          trigger: instance,
          start: "top bottom",
          end: "top top",
          scrub,
          animation: revealTl,
        })

        timelines = [tl, leaveTl, revealTl]
        triggers = [scroll, leaveScroll, revealScroll]
      }

      // Ukur ulang setelah loader selesai (font & layout final).
      if (!app.loaded) init()
      const offLoaded = app.when("loaded", () => {
        init()
        ScrollTrigger.refresh()
      })
      const offResize = app.on("resize", () => init())

      return () => {
        offLoaded()
        offResize()
        kill()
        photo?.destroy()
        gsap.set([...titles, ...lines, ...tags, ...parenthesis], { clearProps: "all" })
        gsap.set(titleWrapper, { clearProps: "width,height" })
      }
    },
    { scope: ref },
  )

  return <DistractionMarkup ref={ref} />
}
