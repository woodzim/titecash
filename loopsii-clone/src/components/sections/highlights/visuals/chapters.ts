"use client"

import { gsap } from "@/lib/gsap"
import { keepStyle, moveTo, type Point, reducedMotion, setPos, tap, watchVisible } from "./utils"

const URGENT = "Mendesak"
const APPROVED = "Disetujui"
const TAG_COLORS: Record<string, string> = {
  Rendah: "#d9d9d9",
  Normal: "rgba(157,184,227,0.5)",
  Sedang: "rgba(157,184,227,0.5)",
  Tinggi: "rgba(255,110,110,0.5)",
  [URGENT]: "rgba(255,110,110,0.5)",
  [APPROVED]: "rgba(169,193,236,0.7)",
}
const LIFT = { borderColor: "#ff6e6e", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", scale: 1.04, rotation: -2 }
const DROP = { borderColor: "rgba(255,110,110,0)", boxShadow: "0 4px 12px rgba(0,0,0,0)", scale: 1, rotation: 0 }
const COLUMN_BG = { idle: "rgba(0,0,0,0.02)", target: "rgba(0,0,0,0.06)" }
const YOU_OFFSET = { x: 110, y: 48 }
const CLIENT_OFFSET = { x: 64, y: 48 }
const DRAG = { duration: 1.2, arc: 22 }

/** Papan approval: kartu pengajuan "Mendesak" diseret antar kolom oleh kursor "Anda" dan "Atasan". */
export function initChapters(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)
  const columns = [...root.querySelectorAll<HTMLElement>(".chapters_column")]
  const card = q(".chapters_drag")
  const cardTag = q(".chapters_drag-tag")
  const comment = q(".chapters_comment")
  const you = q(".chapters_you")
  const client = q(".chapters_client")
  const tag = q(".chapters_tag")
  const dropdown = q(".chapters_dropdown")
  const options = [...root.querySelectorAll<HTMLElement>(".chapters_option")]
  if (!card || !cardTag || !comment || !you || !client || !tag || !dropdown || columns.length < 4 || !options.length) {
    return () => {}
  }
  if (reducedMotion()) return () => {}

  const priorities = options.map((o) => (o.textContent || "").trim())
  const tagText = tag.firstElementChild?.textContent ?? ""
  const cardTagText = cardTag.firstElementChild?.textContent ?? ""
  const restoreStyle = keepStyle([card, cardTag, comment, you, client, tag, dropdown, ...columns])
  let cycle = 0

  gsap.set(client.firstElementChild, { transformOrigin: "0% 0%" })
  gsap.set(you.firstElementChild, { transformOrigin: "50% 0%" })
  gsap.set(comment, { scale: 0, autoAlpha: 0 })

  const box = root.getBoundingClientRect()
  const k = box.width / 635 || 1
  const rect = (el: Element) => {
    const r = el.getBoundingClientRect()
    return { x: (r.left - box.left) / k, y: (r.top - box.top) / k, w: r.width / k, h: r.height / k }
  }
  const slot = (col: number, row: number): Point => {
    const items = [...columns[col].querySelectorAll(".chapters_card")].map(rect)
    const step = items[1] ? items[1].y - items[0].y : items[0].h + 5
    return { x: items[0].x, y: items[0].y + step * row }
  }
  const add = (a: Point, b: Point) => ({ x: a.x + b.x, y: a.y + b.y })

  const setTag = (el: HTMLElement, text: string) => {
    if (el.firstElementChild) el.firstElementChild.textContent = text
    gsap.to(el, { backgroundColor: TAG_COLORS[text], duration: 0.25 })
  }
  const reset = (p: Point) => {
    setPos(card, p)
    if (cardTag.firstElementChild) cardTag.firstElementChild.textContent = URGENT
    gsap.set(cardTag, { backgroundColor: TAG_COLORS[URGENT], scale: 1 })
    gsap.set(comment, { scale: 0, autoAlpha: 0 })
    gsap.set(card, { scale: 0.9 })
  }
  const drag = (
    tl: gsap.core.Timeline,
    at: number,
    to: Point,
    col: number,
    cursor: HTMLElement,
    offset: Point,
    opts = DRAG,
  ) => {
    tl.to(card, { ...LIFT, duration: 0.25, ease: "power2.out" }, at)
      .to(columns[col], { backgroundColor: COLUMN_BG.target, duration: 0.3 }, at + 0.2)
      .add(moveTo(card, to, opts), at + 0.2)
      .add(moveTo(cursor, add(to, offset), opts), at + 0.2)
      .to(card, { ...DROP, duration: 0.3, ease: "power2.out" }, at + 0.2 + opts.duration)
      .to(columns[col], { backgroundColor: COLUMN_BG.idle, duration: 0.4 }, at + 0.2 + opts.duration)
  }

  const s02 = slot(0, 2)
  const s11 = slot(1, 1)
  const s12 = slot(1, 2)
  const s22 = slot(2, 2)
  const s31 = slot(3, 1)
  const tagBox = rect(tag)
  const optionBoxes = options.map(rect)
  const tagCorner = { x: tagBox.x + tagBox.w - 5, y: tagBox.y + tagBox.h }
  const nextPriority = () => priorities[(cycle + 1) % priorities.length]
  const nextOption = () => {
    const o = optionBoxes[(cycle + 1) % optionBoxes.length]
    return { x: o.x + 10, y: o.y + o.h / 2 - 2 }
  }

  const loop = gsap.timeline({
    repeat: -1,
    repeatDelay: 0.8,
    defaults: { ease: "power2.inOut" },
    onRepeat: () => void cycle++,
  })
  loop
    .add(moveTo(client, nextOption, { duration: 0.7, arc: 6 }), 0.2)
    .add(tap(client), 1)
    .call(() => setTag(tag, nextPriority()), undefined, 1.08)
    .to(dropdown, { autoAlpha: 0, duration: 0.25 }, 1.2)
    .add(moveTo(you, add(s12, YOU_OFFSET), { duration: 1, arc: 12 }), 0.4)
    .add(moveTo(client, add(s22, CLIENT_OFFSET), { duration: 1.2, arc: 16 }), 1.5)
    .add(tap(client), 2.8)
    .to(comment, { scale: 1, autoAlpha: 1, duration: 0.35, ease: "back.out(2)" }, 2.9)
  drag(loop, 3.5, s31, 3, client, CLIENT_OFFSET)
  loop
    .call(() => setTag(cardTag, APPROVED), undefined, 5.1)
    .to(cardTag, { scale: 1.15, duration: 0.15, yoyo: true, repeat: 1, ease: "power2.out" }, 5.1)
    .to(card, { autoAlpha: 0, duration: 0.35 }, 5.9)
    .add(moveTo(client, tagCorner, { duration: 1.4, arc: 18 }), 5.8)
    .add(moveTo(you, add(s02, YOU_OFFSET), { duration: 1, arc: 12 }), 5.5)
    .call(() => reset(s02), undefined, 6.3)
    .to(card, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(1.5)" }, 6.4)
  drag(loop, 7, s11, 1, you, YOU_OFFSET, { duration: 1.1, arc: 20 })
  loop.add(tap(client), 7.6).to(dropdown, { autoAlpha: 1, duration: 0.25 }, 7.7)
  drag(loop, 8.9, s22, 2, you, YOU_OFFSET)

  const tl = gsap
    .timeline({ paused: true })
    .add(moveTo(card, s22, { duration: 1.1, arc: 12 }), 0)
    .add(moveTo(you, add(s22, YOU_OFFSET), { duration: 1.1, arc: 12 }), 0)
    .to(card, { ...DROP, duration: 0.3, ease: "power2.out" }, 1.1)
    .add(loop, 1.5)

  const unwatch = watchVisible(root, () => void tl.play(), () => void tl.pause())

  return () => {
    unwatch()
    tl.kill()
    loop.kill()
    gsap.killTweensOf([tag, cardTag, comment, card, dropdown, ...columns])
    if (tag.firstElementChild) tag.firstElementChild.textContent = tagText
    if (cardTag.firstElementChild) cardTag.firstElementChild.textContent = cardTagText
    gsap.set([client.firstElementChild, you.firstElementChild, card, cardTag, comment, you, client, tag, dropdown, ...columns], {
      clearProps: "all",
    })
    restoreStyle()
  }
}
