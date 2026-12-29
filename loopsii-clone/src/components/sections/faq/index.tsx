"use client"

import { useEffect, useRef } from "react"
import { app } from "@/lib/app"
import { ScrollTrigger } from "@/lib/gsap"
import { FaqMarkup, type FaqProps } from "./markup"

/** Ruang yang ditempati nav di atas layar (situs acuan: `app.nav.room`). */
function navRoom() {
  const body = getComputedStyle(document.body)
  const height = parseFloat(body.getPropertyValue("--nav-height"))
  if (Number.isFinite(height) && height > 0) {
    return height + (parseFloat(body.getPropertyValue("--nav-offset")) || 0)
  }
  const nav = document.querySelector<HTMLElement>(".nav_body")
  return nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0
}

/**
 * Accordion FAQ (modul `faq` situs acuan). Animasi tinggi, jawaban, dan ikon +/× ditangani CSS
 * (`.faq_item.is-open` di faq.css); JS mengatur kelas, aria, `inert`, menjaga item tetap terlihat,
 * dan memesan `min-height` daftar supaya tinggi bagian tidak berubah saat item dibuka/ditutup.
 */
export function Faq(props: FaqProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    const list = root?.querySelector<HTMLElement>(".faq_list")
    if (!root || !list) return
    const items = [...root.querySelectorAll<HTMLElement>(".faq_item")]
    const body = (item: HTMLElement) => item.querySelector<HTMLElement>(".faq_body")!

    const sync = (item: HTMLElement, open: boolean) => {
      item.classList.toggle("is-open", open)
      item.querySelector(".faq_toggle")?.setAttribute("aria-expanded", String(open))
      body(item).inert = !open
    }
    items.forEach((item) => sync(item, item.classList.contains("is-open")))

    // Tinggi daftar = semua item tertutup + jawaban terpanjang, agar layout di bawahnya stabil.
    const reserve = () => {
      const prev = list.style.minHeight
      list.style.minHeight = ""
      const openHeight = items
        .filter((item) => item.classList.contains("is-open"))
        .reduce((sum, item) => sum + body(item).offsetHeight, 0)
      const tallest = Math.max(
        ...items.map((item) => item.querySelector<HTMLElement>(".faq_answer")!.offsetHeight),
      )
      list.style.minHeight = `${list.offsetHeight - openHeight + tallest}px`
      return list.style.minHeight !== prev
    }
    const resize = () => {
      if (reserve()) ScrollTrigger.refresh()
    }

    const keepInView = (item: HTMLElement) => {
      const open = items.find((other) => other !== item && other.classList.contains("is-open"))
      const shift = open && items.indexOf(open) < items.indexOf(item) ? body(open).offsetHeight : 0
      const room = navRoom()
      const top = item.getBoundingClientRect().top - shift
      if (top >= room) return
      app.lenis?.scrollTo(window.scrollY + top - room, { duration: 0.6 })
    }

    const toggle = (item: HTMLElement) => {
      const open = !item.classList.contains("is-open")
      if (open) keepInView(item)
      items.forEach((other) => sync(other, other === item && open))
    }

    const onClick = (event: MouseEvent) => {
      const item = (event.target as Element).closest(".faq_aside")?.closest<HTMLElement>(".faq_item")
      if (item) toggle(item)
    }

    root.addEventListener("click", onClick)
    reserve()
    let alive = true
    document.fonts?.ready.then(() => alive && resize())
    const offResize = app.on("resize", resize)

    return () => {
      alive = false
      root.removeEventListener("click", onClick)
      offResize()
      list.style.minHeight = ""
    }
  }, [])

  return <FaqMarkup ref={ref} {...props} />
}
