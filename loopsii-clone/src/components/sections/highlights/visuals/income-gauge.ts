"use client"

import { gsap } from "@/lib/gsap"
import { keepStyle, reducedMotion, watchVisible } from "./utils"

const KEYS = ["paid", "invoiced", "unbilled", "inconv"] as const
const INCOME = ["paid", "invoiced", "unbilled"] as const
type Key = (typeof KEYS)[number]
type Values = Record<Key, number>

const LIMITS = { income: [0.3, 0.85], step: [0.05, 0.15], inconv: [0.05, 0.18], segmentMin: 0.03, gapMin: 0.03 }
// Nilai dalam ribuan rupiah (goal 10000 = Rp10 jt); tampil dalam juta: Rp3,8 jt / Rp1,15 jt.
const jt = (v: number, max: number) =>
  (v / 1000).toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: max })
const money = (v: number) => `Rp${jt(v, 2)} jt`

/** Gauge pengeluaran vs anggaran: segmen terisi berurutan, lalu nilainya "bergeser" acak terus-menerus. */
export function initIncomeGauge(root: HTMLElement) {
  const goal = Number(root.dataset.goal) || 10000
  const lim = {
    income: LIMITS.income.map((v) => v * goal) as [number, number],
    step: LIMITS.step.map((v) => v * goal) as [number, number],
    inconv: LIMITS.inconv.map((v) => v * goal) as [number, number],
    segmentMin: LIMITS.segmentMin * goal,
    gapMin: LIMITS.gapMin * goal,
  }
  const segments = KEYS.map((key) => {
    const el = root.querySelector<SVGPathElement>(`.income-gauge_seg[data-key="${key}"]`)!
    return { key, el, base: Number(el?.dataset.value ?? 0) }
  }).filter((s) => s.el)
  if (segments.length !== KEYS.length) return () => {}
  const base = Object.fromEntries(segments.map((s) => [s.key, s.base])) as Values
  const values: Values = { ...base }
  const labels = Object.fromEntries(
    [...root.querySelectorAll<HTMLElement>(".income-gauge_value")].map((el) => [el.dataset.key, el]),
  ) as Record<string, HTMLElement>
  const needle = root.querySelector<SVGElement>(".income-gauge_needle")
  const counter = root.querySelector(".income-gauge_counter")
  const percent = root.querySelector(".income-gauge_percent")
  const chips = [...root.querySelectorAll<HTMLElement>(".income-gauge_chip")]
  if (reducedMotion()) return () => {}

  // Simpan keadaan awal untuk dikembalikan saat cleanup.
  const initial = {
    seg: segments.map((s) => [s.el.getAttribute("stroke-dasharray"), s.el.getAttribute("stroke-dashoffset")]),
    needle: needle?.getAttribute("transform") ?? null,
    counter: counter?.textContent ?? "",
    percent: percent?.textContent ?? "",
    labels: Object.entries(labels).map(([k, el]) => [k, el.textContent] as const),
  }
  const restoreChips = keepStyle(chips)

  let active: gsap.core.Tween | null = null
  const income = (v: Values) => INCOME.reduce((s, k) => s + v[k], 0)

  const render = (v: Values) => {
    let offset = 0
    segments.forEach(({ key, el }) => {
      el.setAttribute("stroke-dasharray", `${v[key]} ${goal}`)
      el.setAttribute("stroke-dashoffset", String(-offset))
      offset += v[key]
    })
    const n = income(v)
    needle?.setAttribute("transform", `rotate(${-180 * (1 - n / goal)} 237.5 237.5)`)
    if (counter) counter.textContent = jt(n, 1)
    if (percent) percent.textContent = `${Math.round((n / goal) * 100)}%`
    const total = KEYS.reduce((s, k) => s + v[k], 0)
    KEYS.forEach((k) => labels[k] && (labels[k].textContent = money(v[k])))
    if (labels.gap) labels.gap.textContent = money(Math.min(goal - total, goal - 10))
  }
  const lightChips = (lit: (k: Key) => boolean) =>
    chips.forEach((c, i) => c.style.setProperty("opacity", lit(KEYS[i]) ? "1" : "0.35"))

  const nextIncome = (cur: number, jump: boolean) => {
    const [lo, hi] = lim.income
    const [smin, smax] = lim.step
    for (let i = 0; i < 20; i++) {
      const v = jump ? gsap.utils.random(lo, hi) : cur + (Math.random() < 0.5 ? -1 : 1) * gsap.utils.random(smin, smax)
      if (v >= lo && v <= hi && Math.abs(v - cur) >= smin) return v
    }
    return cur >= (lo + hi) / 2 ? cur - smin : cur + smin
  }
  const distribute = (target: number) => {
    const raw = INCOME.map((k) => base[k] * gsap.utils.random(0.8, 1.2))
    const sum = raw.reduce((a, b) => a + b, 0)
    const out = {} as Values
    INCOME.forEach((k, i) => (out[k] = Math.max(lim.segmentMin, (raw[i] / sum) * target)))
    const max = Math.min(lim.inconv[1], goal - lim.gapMin - target)
    out.inconv = gsap.utils.clamp(lim.inconv[0], max, base.inconv * gsap.utils.random(0.7, 1.3))
    KEYS.forEach((k) => (out[k] = Math.round(out[k] / 10) * 10))
    return out
  }
  const wait = (t: number) => {
    active = gsap.delayedCall(t, drift)
  }
  function drift() {
    const jump = Math.random() < 0.35
    const next = distribute(nextIncome(income(values), jump))
    active = gsap.to(values, {
      ...next,
      duration: jump ? gsap.utils.random(1.6, 2.4) : gsap.utils.random(0.8, 1.3),
      ease: jump ? "power2.inOut" : "sine.inOut",
      onUpdate: () => render(values),
      onComplete: () => wait(gsap.utils.random(0.5, 1.8)),
    })
  }
  const start = () => {
    if (active) {
      active.resume()
      return
    }
    const fill = { value: 0 }
    const total = KEYS.reduce((s, k) => s + base[k], 0)
    active = gsap.to(fill, {
      value: total,
      duration: 2.6,
      ease: "power2.inOut",
      onUpdate: () => {
        let acc = 0
        const v = {} as Values
        KEYS.forEach((k) => {
          v[k] = gsap.utils.clamp(0, base[k], fill.value - acc)
          acc += base[k]
        })
        render(v)
        lightChips((k) => v[k] === base[k])
      },
      onComplete: () => wait(1.6),
    })
  }

  render({ paid: 0, invoiced: 0, unbilled: 0, inconv: 0 })
  lightChips(() => false)
  const unwatch = watchVisible(root, start, () => active?.pause())

  return () => {
    unwatch()
    active?.kill()
    gsap.killTweensOf(values)
    segments.forEach((s, i) => {
      const [da, off] = initial.seg[i]
      if (da !== null) s.el.setAttribute("stroke-dasharray", da)
      if (off !== null) s.el.setAttribute("stroke-dashoffset", off)
    })
    if (needle && initial.needle !== null) needle.setAttribute("transform", initial.needle)
    if (counter) counter.textContent = initial.counter
    if (percent) percent.textContent = initial.percent
    initial.labels.forEach(([k, t]) => labels[k] && (labels[k].textContent = t))
    restoreChips()
  }
}
