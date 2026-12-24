"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { CustomEase } from "gsap/CustomEase"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { Observer } from "gsap/Observer"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

let registered = false

if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, DrawSVGPlugin, Observer, useGSAP)
  // Default global situs acuan.
  gsap.defaults({ duration: 0.8, ease: "expo.out" })
  ScrollTrigger.config({ ignoreMobileResize: true })
  ScrollTrigger.clearScrollMemory("manual")
  registered = true
}

/** Easing yang sering dipakai situs acuan. */
export const EASE = {
  inOut: "power3.inOut",
  smooth: "cubic-bezier(.76,0,.24,1)",
} as const

export { CustomEase, DrawSVGPlugin, gsap, Observer, ScrollTrigger, SplitText, useGSAP }
