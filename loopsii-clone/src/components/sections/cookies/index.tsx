"use client"

import { useEffect, useRef } from "react"
import { app } from "@/lib/app"
import { gsap } from "@/lib/gsap"
import { CookiesMarkup } from "./markup"

const STORAGE_KEY = "titecash-cookies"

function accepted() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1"
  } catch {
    return false
  }
}

/**
 * Kartu cookie kiri bawah (modul `Cookies`): muncul dari bawah setelah loader selesai,
 * tombol OK menyimpan pilihan di localStorage lalu menyembunyikan kartu.
 */
export function Cookies() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const card = root.querySelector<HTMLElement>(".cookies_card")
    const button = root.querySelector<HTMLButtonElement>(".cookies_ok")
    if (!card) return

    // Cukup disembunyikan (tidak dihapus dari DOM) supaya aman di React.
    if (accepted()) {
      root.hidden = true
      return
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let shown = false

    const show = () => {
      if (shown || !root.isConnected) return
      shown = true
      gsap.fromTo(
        card,
        { yPercent: 120, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: reduce ? 0 : 1, ease: "power4", delay: 0.4 },
      )
    }

    const dismiss = () => {
      try {
        localStorage.setItem(STORAGE_KEY, "1")
      } catch {}
      button?.removeEventListener("click", dismiss)
      gsap.killTweensOf(card)
      gsap.to(card, {
        yPercent: 120,
        autoAlpha: 0,
        duration: reduce ? 0 : 0.6,
        ease: "power3.in",
        onComplete: () => {
          root.hidden = true
        },
      })
    }

    button?.addEventListener("click", dismiss)
    const offLoaded = app.when("loaded", show)

    return () => {
      offLoaded()
      button?.removeEventListener("click", dismiss)
      gsap.killTweensOf(card)
      gsap.set(card, { clearProps: "all" })
      root.hidden = false
    }
  }, [])

  return <CookiesMarkup ref={ref} />
}
