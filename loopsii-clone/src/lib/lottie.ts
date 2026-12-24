"use client"

import type { AnimationItem } from "lottie-web"

const cache = new WeakMap<Element, Promise<AnimationItem | null>>()

/** Muat animasi Lottie (SVG) ke dalam `container`, sekali per elemen. */
export function loadLottie(
  container: Element,
  { path, frame = null }: { path: string; frame?: number | null },
): Promise<AnimationItem | null> {
  const cached = cache.get(container)
  if (cached) return cached

  const promise = import("lottie-web/build/player/lottie_light").then(
    ({ default: lottie }) =>
      new Promise<AnimationItem | null>((resolve) => {
        const anim = lottie.loadAnimation({
          container,
          renderer: "svg",
          loop: false,
          autoplay: false,
          path,
          rendererSettings: { progressiveLoad: false },
        })
        anim.addEventListener("DOMLoaded", () => {
          if (frame !== null) anim.goToAndStop(frame, true)
          resolve(anim)
        })
        anim.addEventListener("data_failed", () => resolve(null))
      }),
  )
  cache.set(container, promise)
  return promise
}

function visibleWithin(el: Element | null, root: Element) {
  let node = el
  while (node && node !== root) {
    const style = getComputedStyle(node)
    if (style.display === "none" || parseFloat(style.opacity) === 0) return false
    node = node.parentNode as Element | null
  }
  return true
}

/** Kotak pembatas semua path yang terlihat di dalam animasi Lottie. */
export function lottieBounds(root: Element) {
  const rects = [...root.querySelectorAll("path")]
    .filter((p) => !p.closest("defs, mask, clipPath") && visibleWithin(p, root))
    .map((p) => p.getBoundingClientRect())
    .filter((r) => r.width > 0 && r.height > 0)
  if (!rects.length) return null
  const left = Math.min(...rects.map((r) => r.left))
  const top = Math.min(...rects.map((r) => r.top))
  const right = Math.max(...rects.map((r) => r.right))
  const bottom = Math.max(...rects.map((r) => r.bottom))
  return { width: right - left, height: bottom - top, cx: (left + right) / 2, cy: (top + bottom) / 2 }
}

export const LOTTIE = {
  left: "/lotties/logo-left.json",
  right: "/lotties/logo-right.json",
  loop: "/lotties/logo-loop.json",
  full: "/lotties/logo.json",
} as const
