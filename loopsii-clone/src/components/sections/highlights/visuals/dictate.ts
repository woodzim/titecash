"use client"

import { gsap } from "@/lib/gsap"
import { keepChildren, keepStyle, reducedMotion, watchVisible } from "./utils"

/**
 * Demo "Pantau dari mana saja" (mesin animasi mode "apps" situs acuan): data mentah hasil
 * sinkronisasi muncul kata per kata dengan blur, token teknis menghilang, kata lain meluncur
 * ke posisi ringkasan yang rapi; pill indikator sinkron dengan level aktivitas, berganti
 * perangkat Desktop / Smartphone.
 */

const WORD_GAP = 0.13
const TICK = 0.08
const HOLD = 2.4
const FINISH = [0.1, 0.4, 0.8, 1, 0.8, 0.4, 0.1, 0]
const INK = "11, 33, 80"
const START_AT = 0.5
// Format token: "mentah|rapi", "mentah|" (hilang), "+rapi" (muncul), "/" paragraf baru, "//" baris baru.
const SCENES = [
  {
    app: "Desktop",
    label: "Ringkasan kas",
    color: "bg-steel",
    said: "sinkron…| saldo|Saldo +kas +kecil smd|Samarinda: 2350000|Rp2.350.000. / pengajuan:3|3 +pengajuan +menunggu +approval.",
  },
  {
    app: "Smartphone",
    label: "Notifikasi approval",
    color: "bg-coral",
    said: "notif| topup|Top +up +kas +Rp5 +jt approved|disetujui dir|Direktur. / 02/07|2 +Jul, 14:05|14.05 +WITA",
  },
  {
    app: "Desktop",
    label: "Laporan Juli",
    color: "bg-apricot",
    said: "export| lap_kas|Laporan +kas jul|Juli siap|siap +dibagikan. / terpakai|Pengeluaran 71%|71% +dari +anggaran. pdf|",
  },
  {
    app: "Smartphone",
    label: "Kas Cabang Balikpapan",
    color: "bg-sage",
    said: "upload| nota|Nota baru|baru +diunggah: bbm|BBM +operasional 180000|Rp180.000. / saldo|Sisa +saldo 1620000|Rp1.620.000.",
  },
]

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const easeIn2 = (v: number) => clamp01(v) ** 2
const easeIn3 = (v: number) => clamp01(v) ** 3
const easeOut3 = (v: number) => 1 - (1 - clamp01(v)) ** 3
const easeInOut3 = (v: number) => (clamp01(v) < 0.5 ? 4 * clamp01(v) ** 3 : 1 - (-2 * clamp01(v) + 2) ** 3 / 2)
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const backOut = (v: number, s = 1.4) => {
  const n = 1 - clamp01(v)
  return 1 - n * n * ((s + 1) * n - s)
}

type Token = {
  raw: string | null
  clean: string | null
  brk: "gap" | "line" | null
  at?: number
  gone?: number
  show?: number
  move?: number
  span?: number
  far?: number
  a?: [number, number]
  b?: [number, number]
  el?: HTMLSpanElement
  text?: string
}
type Tick = { at: number; levels: number[] }
type Scene = (typeof SCENES)[number] & {
  tokens: Token[]
  end: number
  morph: number
  hide: number
  out: number
  ticks: Tick[]
  start: number
  dur: number
}

function parse(said: string): Token[] {
  const out: Token[] = []
  let brk: Token["brk"] = null
  for (const part of said.split(" ")) {
    if (part === "/" || part === "//") {
      brk = part === "/" ? "gap" : "line"
      continue
    }
    const [raw, clean = raw] = part.startsWith("+") ? [null, part.slice(1)] : part.split("|")
    const tok: Token = { raw, clean: clean || null, brk: null }
    if (tok.clean) {
      tok.brk = brk
      brk = null
    }
    out.push(tok)
  }
  return out
}

function meter(spoken: Token[], end: number, hide: number): Tick[] {
  const ticks: Tick[] = []
  let levels = [0, 0, 0, 0, 0]
  let loud = 0
  let beat = 0
  let next = 0
  for (let t = 0.28; t <= hide + 1e-9; t += TICK) {
    while (next < spoken.length && (spoken[next].at ?? 0) - 0.06 <= t) {
      loud = gsap.utils.random(0.65, 1)
      next++
    }
    let v: number
    if (t >= end) v = FINISH[beat++ % FINISH.length]
    else {
      v = Math.max(loud * gsap.utils.random(0.6, 1), levels[4] * 0.6)
      loud *= 0.7
    }
    levels = [...levels.slice(1), v < 0.01 ? 0 : v]
    ticks.push({ at: t, levels })
  }
  return ticks
}

function compose() {
  let start = 0
  const cycles: Scene[] = SCENES.map((s) => {
    const tokens = parse(s.said)
    const spoken = tokens.filter((t) => t.raw !== null)
    spoken.forEach((t, i) => (t.at = 0.55 + i * WORD_GAP))
    const end = 0.55 + spoken.length * WORD_GAP + 0.3
    const morph = end + 0.5
    const hide = end + 0.65
    let k = 0
    for (const t of tokens) if (t.raw !== null && !t.clean) t.gone = morph + 0.03 * k++
    const out = morph + 1.5 + HOLD
    const scene: Scene = { ...s, tokens, end, morph, hide, out, ticks: meter(spoken, end, hide), start, dur: out + 0.4 }
    start += scene.dur
    return scene
  })
  return { cycles, duration: start }
}

export function initDictate(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)
  const frame = q(".dictate_frame")
  const area = q(".dictate_area")
  const dot = q(".dictate_app-dot")
  const appEl = q(".dictate_app")
  const labelEl = q(".dictate_label")
  const pill = q(".dictate_pill")
  const bars = [...root.querySelectorAll<HTMLElement>(".dictate_bar")]
  if (!frame || !area || !dot || !appEl || !labelEl || !pill || !bars.length) return () => {}
  root.classList.add("is-apps")
  if (reducedMotion()) return () => root.classList.remove("is-apps")

  const restoreArea = keepChildren(area)
  const restoreStyle = keepStyle([frame, pill, dot, ...bars])
  const dotClass = dot.className
  const headText = [appEl.textContent, labelEl.textContent]

  const { cycles, duration } = compose()
  const state = { t: START_AT }
  let shown = -1
  let playing = false
  let active: gsap.core.Tween | null = null
  let destroyed = false

  area.replaceChildren()
  bars.forEach((b) => (b.style.transform = `scaleY(${3 / 16})`))

  const word = (text: string) => {
    const s = document.createElement("span")
    s.className = "dictate_word"
    s.textContent = text
    return s
  }
  const measure = () => {
    const box = document.createElement("div")
    box.className = "dictate_measure"
    area.append(box)
    const cs = getComputedStyle(area)
    const fs = parseFloat(cs.fontSize)
    const lh = parseFloat(cs.lineHeight) / fs
    for (const scene of cycles) {
      const rawP = document.createElement("p")
      const cleanBox = document.createElement("div")
      box.replaceChildren(rawP, cleanBox)
      const placed: ["a" | "b", Token, HTMLElement, HTMLElement][] = []
      for (const t of scene.tokens) {
        if (t.raw === null) continue
        if (rawP.childNodes.length) rawP.append(" ")
        placed.push(["a", t, rawP, rawP.appendChild(word(t.raw))])
      }
      let para: HTMLElement | null = null
      for (const t of scene.tokens) {
        if (!t.clean) continue
        if (!para || t.brk) {
          para = cleanBox.appendChild(document.createElement("p"))
          if (t.brk === "gap") para.className = "dictate_gap"
        } else para.append(" ")
        placed.push(["b", t, cleanBox, para.appendChild(word(t.clean))])
      }
      for (const [key, t, parent, el] of placed) {
        t[key] = [(el.offsetLeft - parent.offsetLeft) / fs, (el.offsetTop - parent.offsetTop) / fs]
      }
      const rows = [...new Set(scene.tokens.filter((t) => t.clean).map((t) => t.b![1]))].sort((x, y) => x - y)
      let k = 0
      for (const t of scene.tokens) {
        if (!t.clean) continue
        const land = scene.morph + 0.8 + 0.1 * rows.indexOf(t.b![1])
        if (t.raw === null) t.show = land - 0.1
        else {
          t.move = scene.morph + 0.25 + 0.01 * k++
          t.span = land - t.move
          t.far = Math.min(1, Math.hypot(t.b![0] - t.a![0], t.b![1] - t.a![1]) / lh)
        }
      }
    }
    box.remove()
  }
  const fill = (scene: Scene) => {
    dot.className = dot.className.replace(/bg-\w+/, scene.color)
    appEl.textContent = scene.app
    labelEl.textContent = scene.label
    for (const t of scene.tokens) {
      t.el = word(t.raw ?? t.clean ?? "")
      t.text = t.el.textContent ?? ""
    }
    area.replaceChildren(...scene.tokens.map((t) => t.el!))
  }
  const place = (t: Token, x: number, y: number, opacity: number, blur: number, alpha: number, text: string | null) => {
    const el = t.el!
    if (text !== null && text !== t.text) {
      el.textContent = text
      t.text = text
    }
    el.style.transform = `translate(${x.toFixed(4)}em, ${y.toFixed(4)}em)`
    el.style.opacity = String(opacity)
    el.style.filter = blur > 0.001 ? `blur(${blur.toFixed(4)}em)` : "none"
    el.style.color = `rgba(${INK}, ${alpha.toFixed(3)})`
  }
  const levelsAt = (scene: Scene, t: number) => {
    let i = -1
    while (i + 1 < scene.ticks.length && scene.ticks[i + 1].at <= t) i++
    const zero = [0, 0, 0, 0, 0]
    if (i < 0) return zero
    const prev = i ? scene.ticks[i - 1].levels : zero
    const k = clamp01((t - scene.ticks[i].at) / TICK)
    return scene.ticks[i].levels.map((v, j) => prev[j] + (v - prev[j]) * k)
  }
  const render = (time: number) => {
    const t = ((time % duration) + duration) % duration
    const idx = cycles.findIndex((c) => t < c.start + c.dur)
    const scene = cycles[idx]
    const local = t - scene.start
    if (idx !== shown) {
      fill(scene)
      shown = idx
    }
    const inA = easeOut3(local / 0.5)
    const outA = easeIn2((local - scene.out) / 0.4)
    const fb = 6 * (1 - inA + outA)
    frame.style.opacity = String(inA * (1 - outA))
    frame.style.filter = fb > 0.01 ? `blur(${fb.toFixed(3)}px)` : "none"
    frame.style.transform = `scale(${0.98 + 0.02 * inA - 0.02 * outA})`

    for (const tok of scene.tokens) {
      if (tok.raw === null) {
        const k = easeOut3((local - tok.show!) / 0.35)
        place(tok, tok.b![0], tok.b![1], k, 0.15 * (1 - k), 1, tok.clean)
        continue
      }
      const appear = easeOut3((local - tok.at!) / 0.5)
      if (!tok.clean) {
        const g = easeIn2((local - tok.gone!) / 0.3)
        place(tok, tok.a![0], tok.a![1], appear * (1 - g), 0.15 * (1 - appear) + 0.15 * g, 0.4, tok.raw)
        continue
      }
      const m = easeInOut3((local - tok.move!) / tok.span!)
      const changed = tok.clean !== tok.raw
      const flight = smoothstep(0, 0.2, m) * (1 - smoothstep(0.88, 1, m)) * Math.max(tok.far!, changed ? 0.7 : 0)
      place(
        tok,
        tok.a![0] + (tok.b![0] - tok.a![0]) * m,
        tok.a![1] + (tok.b![1] - tok.a![1]) * m,
        appear * (1 - 0.75 * flight),
        0.15 * (1 - appear) + 0.14 * flight,
        0.4 + 0.6 * m,
        changed && m >= 0.5 ? tok.clean : tok.raw,
      )
    }

    let scale: number, opacity: number, y: number, blur: number
    if (local < scene.hide) {
      const k = backOut(local / 0.5)
      scale = 0.6 + 0.4 * k
      opacity = Math.min(1, k)
      y = 6 * (1 - k)
      blur = Math.max(0, 6 * (1 - k))
    } else {
      const k = easeIn3((local - scene.hide) / 0.3)
      scale = 1 - 0.1 * k
      opacity = 1 - k
      y = 0
      blur = 4 * k
    }
    pill.style.opacity = String(opacity)
    pill.style.filter = blur > 0.01 ? `blur(${blur.toFixed(3)}px)` : "none"
    pill.style.transform = `translateY(${y.toFixed(3)}px) scale(${scale.toFixed(4)})`
    const lv = levelsAt(scene, local)
    bars.forEach((b, i) => (b.style.transform = `scaleY(${((3 + 11 * lv[i]) / 16).toFixed(4)})`))
  }
  const begin = () => {
    measure()
    active = gsap.fromTo(
      state,
      { t: 0 },
      {
        t: duration,
        duration,
        ease: "none",
        repeat: -1,
        paused: !playing,
        onUpdate: () => render(state.t),
      },
    )
    active.time(START_AT, true)
    render(START_AT)
  }
  const play = () => {
    playing = true
    if (active) active.resume()
    else document.fonts.ready.then(() => playing && !active && !destroyed && begin())
  }
  const pause = () => {
    playing = false
    active?.pause()
  }

  const unwatch = watchVisible(root, play, pause)

  return () => {
    destroyed = true
    unwatch()
    active?.kill()
    restoreArea()
    restoreStyle()
    dot.className = dotClass
    appEl.textContent = headText[0]
    labelEl.textContent = headText[1]
    root.classList.remove("is-apps")
  }
}
