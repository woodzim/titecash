"use client"

import { gsap } from "@/lib/gsap"
import { keepChildren, keepStyle, reducedMotion, setPos, watchVisible } from "./utils"

const ROW_STEP = 93
const FIRST_Y = 52
const HOLD = 2.6
const ENTER = { rotationX: -55, z: -120, transformOrigin: "50% 100%" }
const LEAVE = { rotationX: 18, transformOrigin: "50% 0%" }
const SOURCES = {
  kas: { icon: "/highlights/icon-wallet.svg", color: "bg-sky" },
  invoice: { icon: "/highlights/icon-invoice.svg", color: "bg-apricot" },
  reimburse: { icon: "/highlights/icon-receipt.svg", color: "bg-lime-light" },
} as const
type Request = { source: keyof typeof SOURCES; quote: string; meta: string; link?: string; tag: string }
// Nominal di tag ditulis "Rp<angka> rb" dan dihitung naik dari Rp0 rb.
const FEED: Request[] = [
  { source: "kas", quote: "Isi ulang galon kantor", meta: "via kas kecil · 3 Jul", tag: "tercatat" },
  { source: "reimburse", quote: "Reimburse parkir klien", meta: "diajukan · 3 Jul", tag: "menunggu approval" },
  { source: "invoice", quote: "Terima pembayaran #INV-7684", meta: "via invoice · 4 Jul", tag: "jurnal · Rp450 rb" },
  { source: "kas", quote: "Bensin kendaraan operasional", meta: "via kas kecil · 4 Jul", tag: "jurnal · Rp150 rb" },
  { source: "kas", quote: "Beli ATK kantor", meta: "via kas kecil · 5 Jul", tag: "tercatat" },
  { source: "invoice", quote: "Bayar invoice vendor", meta: "via invoice · 6 Jul", tag: "jurnal · Rp180 rb" },
  { source: "reimburse", quote: "Reimburse perjalanan dinas", meta: "diajukan · 6 Jul", tag: "menunggu approval" },
]

/** Feed transaksi terbaru: baris baru jatuh masuk dari atas (3D), baris lama turun dan menghilang. */
export function initRequests(root: HTMLElement) {
  const list = root.querySelector<HTMLElement>(".requests_stack")
  let rows = [...root.querySelectorAll<HTMLElement>(".requests_row")]
  if (!list || !rows.length) return () => {}
  if (reducedMotion()) return () => {}

  const template = rows[0].cloneNode(true) as HTMLElement
  const restoreChildren = keepChildren(list)
  const originals = [...rows]
  const restoreStyle = keepStyle(originals)
  let index = 0
  let active: gsap.core.Timeline | null = null
  let destroyed = false

  const create = (r: Request) => {
    const row = template.cloneNode(true) as HTMLElement
    const { icon, color } = SOURCES[r.source]
    const iconBox = row.querySelector<HTMLElement>(".requests_icon")
    if (iconBox) {
      iconBox.className = iconBox.className.replace(/bg-\S+/, color)
      const img = iconBox.querySelector("img")
      if (img) img.src = icon
    }
    const quote = row.querySelector(".requests_quote")
    if (quote) quote.textContent = r.quote
    const meta = row.querySelector(".requests_meta")
    if (meta) {
      meta.textContent = r.meta
      if (r.link) {
        const link = document.createElement("span")
        link.className = "underline"
        link.textContent = r.link
        meta.append(link)
      }
    }
    const tagText = row.querySelector(".requests_tag p")
    if (tagText) tagText.textContent = "…"
    setPos(row, { x: 0, y: -41 })
    gsap.set(row, { autoAlpha: 0, ...ENTER })
    list.prepend(row)
    return row
  }

  const step = () => {
    if (destroyed) return
    const r = FEED[index++ % FEED.length]
    const row = create(r)
    const tag = row.querySelector<HTMLElement>(".requests_tag")!
    const label = tag.firstElementChild as HTMLElement
    const money = /Rp(\d+)/.exec(r.tag)
    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: step })
    tl.to(row, { "--y": FIRST_Y, rotationX: 0, z: 0, autoAlpha: 1, duration: 0.85 }, 0)
    rows.forEach((el, i) => {
      const leaving = i >= 2
      tl.to(el, { "--y": FIRST_Y + (i + 1) * ROW_STEP, ...(leaving ? LEAVE : {}), duration: 0.7 }, 0)
      if (leaving) tl.to(el, { autoAlpha: 0, duration: 0.4 }, 0.1).call(() => el.remove(), undefined, 0.7)
    })
    rows = [row, ...rows.slice(0, 2)]
    tl.to(tag, { scale: 0.6, duration: 0.12, ease: "power2.in" }, 1)
      .call(() => void (label.textContent = money ? r.tag.replace(money[0], "Rp0") : r.tag), undefined, 1.12)
      .to(tag, { scale: 1, duration: 0.35, ease: "back.out(2.5)" }, 1.12)
    if (money) {
      const n = { value: 0 }
      tl.to(
        n,
        {
          value: Number(money[1]),
          duration: 0.6,
          ease: "power2.out",
          onUpdate: () => void (label.textContent = r.tag.replace(money[0], `Rp${Math.round(n.value)}`)),
        },
        1.15,
      )
    }
    tl.to({}, { duration: HOLD }, 1.5)
    active = tl
  }

  const unwatch = watchVisible(
    root,
    () => (active ? active.resume() : step()),
    () => active?.pause(),
  )

  return () => {
    destroyed = true
    unwatch()
    active?.kill()
    restoreChildren()
    gsap.set(originals, { clearProps: "all" })
    restoreStyle()
  }
}
