"use client"

import { gsap } from "@/lib/gsap"
import { keepChildren, keepStyle, moveTo, reducedMotion, setPos, tap, watchVisible } from "./utils"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]
const MONTH_W = 177.5
const HALF = MONTH_W / 2
const DAYS_PER_SHIFT = 15
const PX_PER_DAY = MONTH_W / 30
const ORIGIN = { x: 40, y: 40 }
const TODAY_X = 357
const HATCH_END = 583
const LANES = [112, 180, 248]
const PARK = { x: 470, y: 358 }
const CHECK_OFFSET = { x: -8, y: 22 }
const WIDTHS = [220, 260, 300, 340]
const NAMES = ["Payroll bulanan", "Lembur", "Bonus kinerja", "Tunjangan", "BPJS", "PPh 21"]
// Tanggal gajian = tanggal paling awal sebuah jalur kosong + jeda proses.
const PAYDAY_OFFSET = 17
const COLORS = ["bg-coral", "bg-apricot", "bg-sky", "bg-main", "bg-steel", "bg-sage"]
const SPAWN_CHANCE = 0.85
const LOOK = {
  active: { weight: 600, color: "#0b2150" },
  muted: { weight: 400, color: "#6b6b66" },
}

type Bar = { el: HTMLElement; x: number; w: number; lane: number; check: HTMLElement | null; done: boolean }
type Month = { el: HTMLElement; x: number; label: HTMLElement; line: HTMLElement; weight: number }

/** Jadwal payroll: proses selesai dicentang, proses baru masuk, timeline bergeser per setengah bulan. */
export function initTimeline(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)
  const world = q(".timeline_world")
  const hatch = q(".timeline_hatch")
  const free = q(".timeline_free")
  const startEl = q(".timeline_start")
  const you = q(".timeline_you")
  const template = q(".timeline_bar")
  if (!world || !hatch || !free || !startEl || !you || !template) return () => {}

  let bars: Bar[] = [...root.querySelectorAll<HTMLElement>(".timeline_bar")].map((el) => ({
    el,
    x: Number(el.dataset.x),
    w: Number(el.dataset.w),
    lane: Number(el.dataset.lane),
    check: el.querySelector<HTMLElement>(".timeline_check"),
    done: false,
  }))
  const months: Month[] = [...root.querySelectorAll<HTMLElement>(".timeline_month")].map((el) => ({
    el,
    x: Number(el.dataset.x),
    label: el.querySelector("p")!,
    line: el.querySelector<HTMLElement>(".timeline_month-line")!,
    weight: 400,
  }))
  if (!months.length || months.some((m) => !m.label || !m.line)) return () => {}
  if (reducedMotion()) return () => {}

  // Snapshot untuk cleanup (node, style, kelas, dan teks milik React).
  const restoreChildren = keepChildren(world)
  const styled = [world, hatch, you, ...bars.map((b) => b.el), ...months.flatMap((m) => [m.el, m.label, m.line])]
  const restoreStyle = keepStyle(styled)
  const labelState = months.map((m) => [m.label, m.label.className, m.label.textContent] as const)
  const freeText = free.textContent
  const startText = startEl.textContent

  let lastMonth = MONTHS.indexOf((months[months.length - 1].label.textContent || "").trim())
  const today = new Date(2026, 8, 8)
  const view = { shift: 0 }
  let spawned = 0
  let active: gsap.core.Timeline | null = null
  let destroyed = false

  gsap.set(you.firstElementChild, { transformOrigin: "50% 0%" })
  const groups: Record<"active" | "muted", HTMLElement[]> = { active: [], muted: [] }
  months.forEach((m) => {
    const kind = m.label.classList.contains("font-semibold") ? "active" : "muted"
    m.label.classList.remove("font-semibold")
    m.weight = LOOK[kind].weight
    m.label.style.fontVariationSettings = `'wght' ${m.weight}`
    groups[kind].push(m.label)
  })
  for (const kind of ["active", "muted"] as const) {
    if (groups[kind].length) gsap.set(groups[kind], { color: LOOK[kind].color })
  }
  const checks = bars.map((b) => b.check).filter(Boolean) as HTMLElement[]
  if (checks.length) gsap.set(checks, { scale: 0 })

  const laneEnd = (lane: number) =>
    bars
      .filter((b) => b.lane === lane)
      .reduce((m, b) => Math.max(m, b.done ? Math.min(b.x + b.w, TODAY_X) : b.x + b.w), -Infinity)
  const freeLanes = () => LANES.map((_, i) => i).filter((i) => laneEnd(i) <= 361)
  const canStartX = () => Math.min(...LANES.map((_, i) => Math.max(TODAY_X, laneEnd(i))))
  const dateAt = (x: number) => {
    const d = new Date(today)
    d.setDate(d.getDate() + Math.round((x - TODAY_X) / PX_PER_DAY) + PAYDAY_OFFSET)
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "short" })
  }
  // Jumlah karyawan (timeline_free) tetap; yang bergerak tanggal gajian dan arsiran.
  const stat = (tl: gsap.core.Timeline, at: number) => {
    const x = canStartX()
    const date = dateAt(x)
    const hx = ORIGIN.x + x + 2
    tl.call(() => void (startEl.textContent = date), undefined, at)
      .to(hatch, { "--x": hx, "--w": HATCH_END - hx, duration: 0.5 }, at)
  }
  const spawn = (lane: number): Bar => {
    const el = template.cloneNode(true) as HTMLElement
    const w = WIDTHS[(spawned * 2 + lane) % WIDTHS.length]
    const x = Math.max(363, laneEnd(lane) + 8) + gsap.utils.random(0, 36)
    const name = NAMES[spawned % NAMES.length]
    const color = COLORS[spawned % COLORS.length]
    spawned++
    el.className = el.className.replace(/bg-\S+/, color)
    el.style.opacity = ""
    const label = el.querySelector("p")
    if (label) label.textContent = name
    el.style.setProperty("--w", String(w))
    setPos(el, { x, y: LANES[lane] - 14 })
    gsap.set(el, { autoAlpha: 0, opacity: 0, scale: 0.94, transformOrigin: "0% 50%" })
    const check = el.querySelector<HTMLElement>(".timeline_check")
    if (check) gsap.set(check, { scale: 0, autoAlpha: 0 })
    world.insertBefore(el, months[0].el)
    const bar = { el, x, w, lane, check, done: false }
    bars.push(bar)
    return bar
  }
  const nearest = (offset: number) =>
    months.reduce((best, m) => (Math.abs(m.x - offset - TODAY_X) < Math.abs(best.x - offset - TODAY_X) ? m : best))
  const emphasize = (m: Month, look: { weight: number; color: string }, d: number) => {
    const lineAlpha = look.weight === LOOK.active.weight ? 0 : 1
    return gsap
      .timeline()
      .to(
        m,
        {
          weight: look.weight,
          duration: d,
          ease: "power2.inOut",
          onUpdate: () => void (m.label.style.fontVariationSettings = `'wght' ${Math.round(m.weight)}`),
        },
        0,
      )
      .to(m.label, { color: look.color, duration: d, ease: "power2.inOut" }, 0)
      .to(m.line, { autoAlpha: lineAlpha, duration: d, ease: "power2.inOut" }, 0)
  }
  const normalize = () => {
    view.shift = 0
    world.style.setProperty("--shift", "0")
    today.setDate(today.getDate() + DAYS_PER_SHIFT)
    bars = bars.filter((b) => {
      b.x -= HALF
      if (b.x + b.w < -ORIGIN.x - 10) {
        b.el.remove()
        return false
      }
      setPos(b.el, { x: b.x, y: LANES[b.lane] })
      return true
    })
    months.forEach((m) => {
      m.x -= HALF
      if (m.x < -MONTH_W / 2) {
        m.x += MONTH_W * months.length
        lastMonth = (lastMonth + 1) % MONTHS.length
        m.label.textContent = MONTHS[lastMonth]
      }
      setPos(m.el, { x: m.x, y: 82 })
    })
  }
  const step = () => {
    if (destroyed) return
    const tl = gsap.timeline({ onComplete: step })
    let t = 0
    const due = bars.filter((b) => !b.done && b.x + b.w <= 369)
    due.forEach((b) => {
      const target = { x: ORIGIN.x + b.x + b.w + CHECK_OFFSET.x, y: ORIGIN.y + LANES[b.lane] + CHECK_OFFSET.y }
      tl.add(moveTo(you, target, { duration: 0.8, arc: 10 }), t)
      t += 0.85
      tl.add(tap(you), t)
        .call(() => void (b.done = true), undefined, t + 0.1)
        .to(b.el, { opacity: 0.55, duration: 0.4 }, t + 0.1)
      if (b.check) tl.to(b.check, { scale: 1, autoAlpha: 1, duration: 0.35, ease: "back.out(2)" }, t + 0.15)
      t += 0.7
    })
    if (due.length) {
      tl.add(moveTo(you, PARK, { duration: 0.7, arc: 8 }), t)
      stat(tl, t)
      t += 0.6
    }
    const open = freeLanes()
    let picked = open.filter(() => Math.random() < SPAWN_CHANCE)
    if (open.length && !picked.length) picked = [gsap.utils.random(open)]
    const fresh = picked.map(spawn)
    fresh.forEach((b) => {
      tl.to(b.el, { "--y": LANES[b.lane], scale: 1, autoAlpha: 1, duration: 0.55, ease: "back.out(1.4)" }, t)
      t += 0.35
    })
    if (fresh.length) {
      stat(tl, t + 0.3)
      t += 0.6
    }
    t += 0.9
    const now = nearest(0)
    const next = nearest(HALF)
    if (next !== now) {
      tl.add(emphasize(now, LOOK.muted, 1.3), t)
      tl.add(emphasize(next, LOOK.active, 1.3), t)
    }
    tl.to(
      view,
      {
        shift: HALF,
        duration: 1.3,
        ease: "power2.inOut",
        onUpdate: () => world.style.setProperty("--shift", String(view.shift)),
      },
      t,
    )
    tl.call(normalize, undefined, t + 1.3)
    active = tl
  }
  const play = () => {
    if (active) active.resume()
    else {
      gsap.to(you, { autoAlpha: 1, duration: 0.4 })
      step()
    }
  }

  const unwatch = watchVisible(root, play, () => active?.pause())

  return () => {
    destroyed = true
    unwatch()
    active?.kill()
    gsap.killTweensOf([you, view, hatch, ...months, ...months.flatMap((m) => [m.label, m.line])])
    restoreChildren()
    gsap.set([...styled, ...checks, you.firstElementChild], { clearProps: "all" })
    restoreStyle()
    labelState.forEach(([el, cls, text]) => {
      el.className = cls
      el.textContent = text
    })
    free.textContent = freeText
    startEl.textContent = startText
  }
}
