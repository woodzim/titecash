"use client"

import { gsap } from "@/lib/gsap"
import { keepChildren, keepStyle, reducedMotion, watchVisible } from "./utils"

const HOLD = 3.2
const TYPE_SPEED = 0.028
const TOP_SHIFT = 56
const VIEW_H = 320
type Exchange = { question: string; tools: string[]; line: string; quote: string | null; source: string; tag: string }
const SCRIPT: Exchange[] = [
  {
    question: "Berapa sisa kas kecil cabang Samarinda?",
    tools: ["balance", "get_branch"],
    line: "Sisa kas kecil cabang Samarinda Rp2.350.000.",
    quote: "“Top up kas kecil Rp5 jt disetujui.”",
    source: "Direktur · Approval · 2 Jul",
    tag: "dari log approval",
  },
  {
    question: "Berapa total gaji karyawan periode Juli?",
    tools: ["list_payroll", "get_period"],
    line: "Total gaji Juli Rp186.400.000 untuk 48 karyawan.",
    quote: null,
    source: "Payroll · Periode Juli · 48 slip",
    tag: "dari data payroll",
  },
  {
    question: "Invoice mana yang belum dibayar?",
    tools: ["list_invoices", "get_invoice"],
    line: "Satu invoice belum dibayar: #INV-7684.",
    quote: "“Jasa konsultasi pajak, jatuh tempo 15 Jul.”",
    source: "Invoice · #INV-7684 · Rp1.560.000",
    tag: "dari invoice",
  },
]

/** Konsol API: permintaan diketik, chip endpoint muncul berputar, lalu jawaban; thread menggulir ke atas. */
export function initAgent(root: HTMLElement) {
  const thread = root.querySelector<HTMLElement>(".agent_thread")
  const sources = [".agent_user", ".agent_tools", ".agent_answer"].map((s) => root.querySelector<HTMLElement>(s))
  if (!thread || sources.some((s) => !s)) return () => {}
  if (reducedMotion()) return () => {}

  const templates = sources.map((s) => s!.cloneNode(true) as HTMLElement)
  const restoreChildren = keepChildren(thread)
  const restoreStyle = keepStyle([thread])
  const state = { shift: TOP_SHIFT }
  let index = 0
  let active: gsap.core.Timeline | null = null
  let destroyed = false

  const unit = () => root.getBoundingClientRect().width / 635 || 1
  const bottom = (el: HTMLElement) => (el.offsetTop + el.offsetHeight) / unit()
  const applyShift = () => thread.style.setProperty("--shift", String(state.shift))

  const build = (ex: Exchange) => {
    const [user, tools, answer] = templates.map((t) => t.cloneNode(true) as HTMLElement)
    const pick = <T extends Element = HTMLElement>(el: Element, s: string) => el.querySelector<T>(s)!
    pick(user, ".agent_question").textContent = ""
    tools.querySelectorAll(".agent_tool-name").forEach((el, i) => (el.textContent = ex.tools[i]))
    pick(answer, ".agent_line").textContent = ex.line
    pick(answer, ".agent_quote").style.display = ex.quote ? "" : "none"
    pick(answer, ".agent_quote-text").textContent = ex.quote || ""
    pick(answer, ".agent_source").textContent = ex.source
    pick(answer, ".agent_tag").textContent = ex.tag
    const parts = [user, tools, answer]
    gsap.set(parts, { autoAlpha: 0, y: 10 })
    thread.append(...parts)
    return {
      user,
      question: pick(user, ".agent_question"),
      chips: [...tools.querySelectorAll<HTMLElement>(".agent_tool")],
      icons: [...tools.querySelectorAll<HTMLElement>(".agent_tool-icon")],
      arrow: pick(tools, ".agent_arrow"),
      answer,
      spark: pick(answer, ".agent_spark"),
      lines: [pick(answer, ".agent_line"), pick(answer, ".agent_quote"), pick(answer, ".agent_meta")],
    }
  }
  const prune = () => {
    const children = [...thread.children] as HTMLElement[]
    const gone = children.filter((el) => bottom(el) + state.shift < -10)
    if (!gone.length) return
    const first = children[gone.length]
    state.shift += first.offsetTop / unit()
    gone.forEach((el) => el.remove())
    applyShift()
  }
  const scroll = (tl: gsap.core.Timeline, el: HTMLElement, at: number, duration = 0.6) => {
    // Nilai tujuan dihitung saat tween mulai (setelah elemen terlihat ukurannya).
    tl.to(
      state,
      {
        shift: () => Math.min(TOP_SHIFT, VIEW_H - bottom(el)),
        duration,
        ease: "power2.inOut",
        onUpdate: applyShift,
      },
      at,
    )
  }
  const step = () => {
    if (destroyed) return
    prune()
    const ex = SCRIPT[++index % SCRIPT.length]
    const n = build(ex)
    const typed = { n: 0 }
    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: step })
    scroll(tl, n.user, 0)
    tl.to(n.user, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.35).to(
      typed,
      {
        n: ex.question.length,
        duration: ex.question.length * TYPE_SPEED,
        ease: "none",
        onUpdate: () => void (n.question.textContent = ex.question.slice(0, Math.round(typed.n))),
      },
      0.6,
    )
    const a = 0.6 + ex.question.length * TYPE_SPEED + 0.5
    scroll(tl, n.chips[1].parentElement as HTMLElement, a, 0.5)
    tl.fromTo(n.chips[0], { scale: 0.85 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35 }, a)
      .fromTo(n.icons[0], { rotation: 0 }, { rotation: 360, duration: 0.9, ease: "power1.inOut" }, a)
      .to(n.arrow, { autoAlpha: 1, y: 0, duration: 0.3 }, a + 0.7)
      .fromTo(n.chips[1], { scale: 0.85 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35 }, a + 0.9)
      .fromTo(n.icons[1], { rotation: 0 }, { rotation: 360, duration: 0.9, ease: "power1.inOut" }, a + 0.9)
    const o = a + 1.9
    scroll(tl, n.answer, o, 0.7)
    tl.to(n.answer, { autoAlpha: 1, y: 0, duration: 0.5 }, o + 0.1)
      .fromTo(n.spark, { scale: 0.4, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(2)" }, o + 0.15)
      .fromTo(n.lines, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.15 }, o + 0.3)
      .to({}, { duration: HOLD }, o + 1)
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
    restoreStyle()
  }
}
