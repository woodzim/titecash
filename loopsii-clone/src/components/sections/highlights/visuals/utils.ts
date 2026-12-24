"use client"

import { gsap } from "@/lib/gsap"

export type Point = { x: number; y: number }

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Set posisi elemen `.unit-pos` (variabel CSS --x / --y dalam unit visual 635). */
export const setPos = (el: HTMLElement, p: Point) => {
  el.style.setProperty("--x", String(p.x))
  el.style.setProperty("--y", String(p.y))
}

/** Gerakkan elemen `.unit-pos` ke titik tujuan (boleh fungsi), dengan lengkung `arc`. */
export const moveTo = (
  el: HTMLElement,
  to: Point | (() => Point),
  { duration, arc = 0, ease = "power2.inOut" }: { duration: number; arc?: number; ease?: string },
) => {
  const state = { t: 0 }
  let from: Point | null = null
  let dest: Point | null = null
  const read = () => {
    from = {
      x: parseFloat(el.style.getPropertyValue("--x")),
      y: parseFloat(el.style.getPropertyValue("--y")),
    }
    dest = typeof to === "function" ? to() : to
  }
  return gsap.to(state, {
    t: 1,
    duration,
    ease,
    immediateRender: false,
    onStart: read,
    onUpdate: () => {
      if (!from || !dest) read()
      const t = state.t
      setPos(el, {
        x: from!.x + (dest!.x - from!.x) * t,
        y: from!.y + (dest!.y - from!.y) * t - arc * Math.sin(Math.PI * t),
      })
    },
    onComplete: () => {
      from = null
      dest = null
    },
  })
}

/** Animasi "klik" kursor: kecilkan sebentar lalu memantul. */
export const tap = (cursor: HTMLElement) =>
  gsap
    .timeline()
    .to(cursor.firstElementChild, { scale: 0.8, duration: 0.1, ease: "power2.in" })
    .to(cursor.firstElementChild, { scale: 1, duration: 0.18, ease: "back.out(2)" })

/** IntersectionObserver sederhana: panggil onIn/onOut saat elemen masuk/keluar layar. */
export const watchVisible = (el: Element, onIn: () => void, onOut: () => void) => {
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? onIn() : onOut()), { rootMargin: "10%" })
  io.observe(el)
  return () => io.disconnect()
}

/** Simpan anak-anak asli (milik React) agar bisa dikembalikan saat cleanup. */
export const keepChildren = (el: Element) => {
  const nodes = [...el.childNodes]
  return () => el.replaceChildren(...nodes)
}

/** Simpan atribut style asli (variabel CSS dari React) agar bisa dikembalikan. */
export const keepStyle = (els: Element[]) => {
  const saved = els.map((el) => [el, el.getAttribute("style")] as const)
  return () =>
    saved.forEach(([el, s]) => (s === null ? el.removeAttribute("style") : el.setAttribute("style", s)))
}
