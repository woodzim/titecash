"use client"

import { MorphSVGPlugin } from "gsap/MorphSVGPlugin"
import { app } from "@/lib/app"
import { gsap } from "@/lib/gsap"
import { loadLottie, LOTTIE } from "@/lib/lottie"
import { SHAPES, SHAPE_KEYS, SHAPE_WEIGHTS, type ShapeKey } from "./shapes"

gsap.registerPlugin(MorphSVGPlugin)

type Cell = {
  el: HTMLElement
  col0: number
  row0: number
  col: number
  row: number
  compact: number
  svg: SVGSVGElement
  path: SVGPathElement | null
  shape: string
  cx?: number
  cy?: number
  scaleTo?: (v: number) => void
}

type Move = { index: number; fromCol: number; fromRow: number; col: number; row: number }
type Step = { moves: Move[]; frame: number | null; stagger: number; hold: number }
type Piece = {
  el: HTMLElement
  x: number
  y: number
  line: boolean
  side: "left" | "right" | null
  offX: number
  offY: number
  low: boolean
}

const isTouch = () => window.matchMedia("(hover: none) and (pointer: coarse)").matches
const key = (c: number, r: number) => c + ":" + r

/** Detail tepi bingkai hero, dikirim lewat event `"hero-clip"` untuk grid WebGL. */
export type HeroClip = { left: number; right: number; top: number }

/**
 * Bentuk-bentuk berwarna di grid hero: bergeser antarsel secara acak, merapat ke tengah
 * (bingkai menyempit, `--g`), berganti bentuk (morph SVG), mengecil di dekat kursor, dan
 * bingkai/garis/label melebar mengikuti `--reveal` / `--hero-mask` dari scroll intro.
 */
export class HeroElements {
  private destroyed = false
  private inView = true
  private held: boolean
  private cells: Cell[] = []
  private fixed: { col: number; row: number }[] = []
  private blocked = new Set<string>()
  private cols = 0
  private rows = 0
  private visibleCols = 11
  private steps: Step[] = []
  private movers: Cell[] = []
  private box!: HTMLElement
  private heroSection: HTMLElement | null = null
  private clip: HTMLElement | null = null
  private tl: gsap.core.Timeline | null = null
  private observer: IntersectionObserver | null = null
  private offs: (() => void)[] = []
  private ticks: (() => void)[] = []

  // frame
  private pieces: Piece[] = []
  private frameBox = { left: 0, right: 0, bottom: 0 }
  private clipBox = { left: 0, right: 0 }
  private frameLines = { left: 0, right: 0 }
  private frameEdges = { left: 0, right: 0 }
  private frameLift = 0
  private clipPath = ""
  private maskLast: number | null = null
  private maskKey = ""
  private dirty = 0
  private cssGrid: HTMLElement | null = null
  private cssGridBox = { left: 0, right: 0, top: 0 }
  private cssGridClip: string | null = null

  // spotlight
  private mouse = { x: -9999, y: -9999 }
  private bounds: DOMRect | null = null
  private spotActive = false
  private spotFrame = 0

  // konfigurasi animasi
  private forwardSteps = 3
  private hRun = 1
  private vRun = 2
  private verticalBias = 5
  private breatheCycles = 4
  private stepDuration = 0.5
  private stepHold = 0.2
  private compactHold = 0.8
  private shapeChangesPerStep = 2
  private spotlightRadius = 100
  private spotlightScale = 0.72

  constructor(private instance: HTMLElement) {
    this.held = !app.loaded
    if (this.held) {
      this.offs.push(app.on("revealed", () => this.release()), app.on("loaded", () => this.release()))
    }
    // Loader menghapus transform label/garis di akhir intro: paksa sinkron ulang.
    this.offs.push(
      app.on("loaded", () => {
        this.pieces.forEach((p) => {
          p.x = NaN
          p.y = NaN
        })
        this.resize()
      }),
      app.on("resize", () => this.resize()),
    )
    this.init()
  }

  private release() {
    if (!this.held) return
    this.held = false
    if (this.inView) this.tl?.play()
  }

  private init() {
    this.setCells()
    this.setCell()
    if (!this.cells.length) return
    this.startMask()
    this.mountMark()
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    this.generateCompact()
    this.composeSteps()
    this.build()
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) this.startSpotlight()
    this.startVisibility()
  }

  private setCells() {
    const pos = (el: HTMLElement) => ({
      col: parseInt(el.style.gridColumn, 10) || 1,
      row: parseInt(el.style.gridRow, 10) || 1,
    })
    const all = [...this.instance.querySelectorAll<HTMLElement>(".hero-el_cell")]
    all.forEach((el) => {
      const { col, row } = pos(el)
      el.style.setProperty("--col0", String(col))
      el.style.setProperty("--row0", String(row))
      el.style.setProperty("--col", String(col))
      el.style.setProperty("--row", String(row))
    })
    this.cells = all
      .filter((el) => !el.classList.contains("hero-el_loop"))
      .map((el) => {
        const { col, row } = pos(el)
        return {
          el,
          col0: col,
          row0: row,
          col,
          row,
          compact: col,
          svg: el.querySelector("svg")!,
          path: el.querySelector("path"),
          shape: el.dataset.shape || "square",
        }
      })
    this.fixed = all.filter((el) => el.classList.contains("hero-el_loop")).map(pos)
    this.blocked = new Set(this.fixed.map((f) => key(f.col, f.row)))
    const p = all.map(pos)
    this.cols = Math.max(...p.map((c) => c.col))
    this.rows = Math.max(...p.map((c) => c.row))
    this.box = this.instance.closest<HTMLElement>(".hero_bottom") || this.instance
    this.box.style.setProperty("--g", "0")
  }

  private setCell() {
    this.visibleCols = parseFloat(getComputedStyle(this.box).getPropertyValue("--hero-cols")) || 11
    const cell = (this.box.getBoundingClientRect().width + 2) / this.visibleCols
    this.box.style.setProperty("--cell", cell + "px")
  }

  private generateCompact() {
    const span = this.cols - 2
    const byRow = new Map<number, Cell[]>()
    this.cells.forEach((c) => {
      if (!byRow.has(c.row0)) byRow.set(c.row0, [])
      byRow.get(c.row0)!.push(c)
    })
    const fixedByRow = new Map<number, Set<number>>()
    this.fixed.forEach((f) => {
      if (!fixedByRow.has(f.row)) fixedByRow.set(f.row, new Set())
      fixedByRow.get(f.row)!.add(f.col)
    })
    byRow.forEach((list, row) => {
      list.sort((a, b) => a.col0 - b.col0)
      const fixedCols = [...(fixedByRow.get(row) || [])].sort((a, b) => a - b)
      if (!fixedCols.length) {
        let n = 2 + Math.floor((span - list.length) / 2)
        list.forEach((c) => (c.compact = n++))
        return
      }
      const first = fixedCols[0]
      const last = fixedCols[fixedCols.length - 1]
      let n = first - 1
      list
        .filter((c) => c.col0 < first)
        .reverse()
        .forEach((c) => (c.compact = n--))
      n = last + 1
      list.filter((c) => c.col0 > last).forEach((c) => (c.compact = n++))
      list.filter((c) => c.col0 > first && c.col0 < last).forEach((c) => (c.compact = c.col0))
    })
    this.movers = this.cells.filter((c) => c.compact !== c.col0)
  }

  private genShuffle(): Move[][] {
    const dirs: [number, number][] = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]
    const shuffle = <T,>(a: T[]) => {
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[a[i], a[j]] = [a[j], a[i]]
      }
      return a
    }
    this.cells.forEach((c) => {
      c.col = c.col0
      c.row = c.row0
    })
    const occ = new Map<string, number>()
    this.cells.forEach((c, i) => occ.set(key(c.col, c.row), i))
    let lastDir = new Map<number, [number, number]>()
    const empties = () => {
      const out: [number, number][] = []
      for (let r = 1; r <= this.rows; r++)
        for (let c = 1; c <= this.cols; c++) if (!occ.has(key(c, r)) && !this.blocked.has(key(c, r))) out.push([c, r])
      return out
    }
    const inside = (c: number, r: number) => c >= 1 && c <= this.cols && r >= 1 && r <= this.rows
    const pick = (options: [number, number][], c: number, r: number) => {
      const weighted: { dir: [number, number]; weight: number }[] = []
      options.forEach(([dx, dy]) => {
        const idx = occ.get(key(c + dx, r + dy))!
        const prev = lastDir.get(idx)
        if (prev && prev[0] === dx && prev[1] === dy) return
        weighted.push({ dir: [dx, dy], weight: dy === 0 ? 1 : this.verticalBias })
      })
      if (!weighted.length) return null
      let total = 0
      weighted.forEach((w) => (total += w.weight))
      let x = Math.random() * total
      for (const w of weighted) if ((x -= w.weight) < 0) return w.dir
      return weighted[weighted.length - 1].dir
    }
    const forward: Move[][] = []
    for (let s = 0; s < this.forwardSteps; s++) {
      const used = new Set<string>()
      const moves: Move[] = []
      shuffle(empties()).forEach(([c, r]) => {
        const options = dirs.filter(([dx, dy]) => occ.has(key(c + dx, r + dy)) && !used.has(key(c + dx, r + dy)))
        const dir = pick(options, c, r)
        if (!dir) return
        const [dx, dy] = dir
        const run = dy === 0 ? this.hRun : this.vRun
        let x = c + dx
        let y = r + dy
        let n = 0
        while (n < run && inside(x, y) && occ.has(key(x, y)) && !used.has(key(x, y))) {
          n++
          moves.push({ index: occ.get(key(x, y))!, fromCol: x, fromRow: y, col: x - dx, row: y - dy })
          used.add(key(x, y))
          x += dx
          y += dy
        }
      })
      moves.forEach((m) => occ.delete(key(m.fromCol, m.fromRow)))
      const next = new Map<number, [number, number]>()
      moves.forEach((m) => {
        occ.set(key(m.col, m.row), m.index)
        this.cells[m.index].col = m.col
        this.cells[m.index].row = m.row
        next.set(m.index, [m.col - m.fromCol, m.row - m.fromRow])
      })
      lastDir = next
      forward.push(moves)
    }
    const back: Move[][] = []
    for (let s = this.forwardSteps - 1; s >= 0; s--)
      back.push(forward[s].map((m) => ({ index: m.index, fromCol: m.col, fromRow: m.row, col: m.fromCol, row: m.fromRow })))
    this.cells.forEach((c) => {
      c.col = c.col0
      c.row = c.row0
    })
    return [...forward, ...back]
  }

  private compactMoves(toCompact: boolean): Move[] {
    return this.movers.map((c) => {
      const index = this.cells.indexOf(c)
      return toCompact
        ? { index, fromCol: c.col0, fromRow: c.row0, col: c.compact, row: c.row0 }
        : { index, fromCol: c.compact, fromRow: c.row0, col: c.col0, row: c.row0 }
    })
  }

  private composeSteps() {
    this.steps = []
    for (let i = 0; i < this.breatheCycles; i++) {
      const shuffle = this.genShuffle().map((moves) => ({ moves, frame: null, stagger: 0, hold: this.stepHold }))
      this.steps.push(
        ...shuffle,
        { moves: this.compactMoves(true), frame: 1, stagger: 0, hold: this.compactHold },
        { moves: this.compactMoves(false), frame: 0, stagger: 0, hold: this.stepHold },
      )
    }
  }

  private build() {
    this.tl?.kill()
    this.cells.forEach((c) => {
      c.el.style.setProperty("--col", String(c.col0))
      c.el.style.setProperty("--row", String(c.row0))
      c.el.style.setProperty("--r", "0")
    })
    this.box.style.setProperty("--g", "0")
    const tl = gsap.timeline({
      repeat: -1,
      paused: this.held || !this.inView,
      defaults: { duration: this.stepDuration, ease: "power2.inOut" },
    })
    let t = 0
    this.steps.forEach((step) => {
      let end = t
      step.moves.forEach((m, i) => {
        const at = t + i * step.stagger
        tl.to(this.cells[m.index].el, { "--col": m.col, "--row": m.row }, at)
        end = Math.max(end, at + this.stepDuration)
      })
      if (step.frame !== null) tl.to(this.box, { "--g": step.frame, duration: this.stepDuration }, t)
      tl.call(() => this.morphStep(), undefined, t)
      tl.call(() => app.trigger("heroStep"), undefined, t)
      t = end + step.hold
    })
    this.tl = tl
  }

  private morphStep() {
    const pool = this.cells.filter((c) => c.path)
    const n = Math.min(this.shapeChangesPerStep, pool.length)
    for (let i = 0; i < n; i++) {
      const cell = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]
      const shape = this.pickShape(cell.shape)
      cell.shape = shape
      gsap.to(cell.path, { morphSVG: SHAPES[shape], duration: this.stepDuration, ease: "power2.inOut", overwrite: "auto" })
    }
  }

  private pickShape(current: string): ShapeKey {
    const options = SHAPE_KEYS.filter((k) => k !== current)
    const total = options.reduce((s, k) => s + (SHAPE_WEIGHTS[k] || 1), 0)
    let x = Math.random() * total
    for (const k of options) if ((x -= SHAPE_WEIGHTS[k] || 1) < 0) return k
    return options[options.length - 1]
  }

  private cacheCenters() {
    for (const c of this.cells) {
      const r = c.svg.getBoundingClientRect()
      c.cx = r.left + r.width / 2
      c.cy = r.top + r.height / 2
    }
  }

  private onPointerMove = (e: PointerEvent) => {
    this.mouse.x = e.clientX
    this.mouse.y = e.clientY
  }

  private onScroll = () => {
    this.bounds = this.instance.getBoundingClientRect()
  }

  private startSpotlight() {
    this.bounds = this.instance.getBoundingClientRect()
    this.cells.forEach((c) => {
      const sx = gsap.quickTo(c.svg, "scaleX", { duration: 0.4, ease: "power3.out" })
      const sy = gsap.quickTo(c.svg, "scaleY", { duration: 0.4, ease: "power3.out" })
      c.scaleTo = (v) => {
        sx(v)
        sy(v)
      }
    })
    window.addEventListener("pointermove", this.onPointerMove)
    window.addEventListener("scroll", this.onScroll, { passive: true })
    const tick = () => {
      if (!this.inView || !this.bounds) return
      const b = this.bounds
      const rad = this.spotlightRadius
      const near =
        this.mouse.x >= b.left - rad && this.mouse.x <= b.right + rad && this.mouse.y >= b.top - rad && this.mouse.y <= b.bottom + rad
      if (!near) {
        if (this.spotActive) {
          this.cells.forEach((c) => c.scaleTo?.(1))
          this.spotActive = false
        }
        return
      }
      if (this.spotActive) {
        this.spotFrame = (this.spotFrame + 1) & 3
        if (this.spotFrame === 0) this.cacheCenters()
      } else {
        this.cacheCenters()
        this.spotFrame = 0
        this.spotActive = true
      }
      for (const c of this.cells) {
        const d = Math.hypot((c.cx ?? 0) - this.mouse.x, (c.cy ?? 0) - this.mouse.y)
        c.scaleTo?.(gsap.utils.clamp(this.spotlightScale, 1, gsap.utils.mapRange(0, rad, this.spotlightScale, 1, d)))
      }
    }
    gsap.ticker.add(tick)
    this.ticks.push(tick)
  }

  private startVisibility() {
    this.observer = new IntersectionObserver(
      ([entry]) => {
        this.inView = entry.isIntersecting
        if (entry.isIntersecting && !this.held) this.tl?.play()
        else this.tl?.pause()
      },
      { rootMargin: "120px" },
    )
    this.observer.observe(this.instance)
  }

  private mountMark() {
    const mark = this.instance.querySelector(".hero-el_mark")
    const travels = getComputedStyle(this.instance).getPropertyValue("--hero-travel").trim() !== "0"
    if (mark && !travels) void loadLottie(mark, { path: LOTTIE.loop, frame: 21 })
  }

  // ---- bingkai (garis, label, clip) ----

  private startMask() {
    const yLines = this.box.querySelectorAll(".hero_bottom-y-line")
    if (yLines.length < 2 || !this.startFrame()) return
    const tick = () => {
      if (!this.inView || !this.heroSection) return
      const scroll = app.lenis?.animatedScroll ?? window.scrollY
      const s = this.heroSection.style
      const k = `${this.box.style.getPropertyValue("--g")}|${s.getPropertyValue("--reveal")}|${s.getPropertyValue("--hero-mask")}`
      const changed = this.dirty > 0 || scroll !== this.maskLast || k !== this.maskKey
      if (this.dirty > 0) this.dirty--
      this.maskLast = scroll
      this.maskKey = k
      if (changed) {
        this.syncFrame()
        this.syncMask()
      }
    }
    gsap.ticker.add(tick)
    this.ticks.push(tick)
  }

  private startFrame() {
    const parent = this.box.querySelector(".hero_bottom-absolute-parent")
    this.heroSection = this.box.closest<HTMLElement>(".hero")
    this.clip = this.instance.closest<HTMLElement>(".hero-el-clip")
    if (!parent || !this.heroSection || !this.clip) return false
    this.pieces = [
      ...parent.querySelectorAll<HTMLElement>(".hero_bottom-x-line, .hero_bottom-y-line, .hero_label"),
    ].map((el) => ({
      el,
      x: 0,
      y: 0,
      line: el.classList.contains("hero_bottom-y-line"),
      side: null,
      offX: 0,
      offY: 0,
      low: false,
    }))
    this.measureFrame()
    this.syncFrame()
    return true
  }

  private measureFrame() {
    if (!this.clip) return
    const b = this.box.getBoundingClientRect()
    const c = this.clip.getBoundingClientRect()
    const sy = window.scrollY
    const mid = (b.left + b.right) / 2
    this.frameBox = { left: b.left, right: b.right, bottom: b.bottom + sy }
    this.cssGrid = isTouch() ? this.box.querySelector<HTMLElement>(".hero_grid") : null
    if (this.cssGrid) this.measureCssGrid(b, sy)
    this.clipBox = { left: c.left, right: c.right }
    this.pieces.forEach((p) => {
      const r = p.el.getBoundingClientRect()
      const [tx, ty] = getComputedStyle(p.el)
        .translate.split(" ")
        .map((v, i) => (v.endsWith("%") ? (parseFloat(v) / 100) * (i ? r.height : r.width) : parseFloat(v) || 0))
      const px = Number.isFinite(p.x) ? p.x : 0
      const py = Number.isFinite(p.y) ? p.y : 0
      const left = r.left - px - (tx || 0)
      const top = r.top + sy - py - (ty || 0)
      p.side = r.width > b.width ? null : left + r.width / 2 < mid ? "left" : "right"
      p.offX = p.side ? left - b[p.side] : 0
      p.low = r.height < b.height && top > b.top + sy + b.height / 2
      p.offY = top - this.frameBox.bottom
    })
    const l = this.pieces.find((p) => p.line && p.side === "left")
    const rt = this.pieces.find((p) => p.line && p.side === "right")
    this.frameLines = { left: l?.offX ?? 0, right: rt ? rt.offX + rt.el.getBoundingClientRect().width : 0 }
  }

  private measureCssGrid(b: DOMRect, sy: number) {
    if (!this.cssGrid) return
    const main = this.instance.closest("main")
    const dist = main?.querySelector(".distraction")
    const intro = main?.querySelector(".intro")
    const depth = dist ? dist.getBoundingClientRect().top + window.innerHeight : intro?.getBoundingClientRect().bottom
    const st = this.cssGrid.style
    if (depth) st.setProperty("--grid-depth", depth - b.bottom + "px")
    const g = this.cssGrid.getBoundingClientRect()
    const top = g.top + sy
    const dpr = window.devicePixelRatio || 1
    this.cssGridBox = { left: g.left, right: g.right, top }
    this.cssGridClip = null
    st.setProperty("--grid-x", -g.left + "px")
    st.setProperty("--grid-y", Math.round(top * dpr) / dpr - top + "px")
  }

  private syncFrame() {
    if (!this.heroSection || !this.clip) return
    const hs = this.heroSection.style
    const g = parseFloat(this.box.style.getPropertyValue("--g")) || 0
    const reveal = parseFloat(hs.getPropertyValue("--reveal")) || 0
    const mask = parseFloat(hs.getPropertyValue("--hero-mask")) || 0
    const cell = parseFloat(this.box.style.getPropertyValue("--cell")) || 0
    const { left, right, bottom } = this.frameBox
    const inset = ((g - ((this.cols - this.visibleCols) / 2) * reveal) * (right - left)) / this.visibleCols
    const edge = { left: left + inset, right: right - inset }
    const dpr = window.devicePixelRatio || 1
    const round = (v: number) => Math.round(v * dpr) / dpr
    this.frameLift = mask * cell * 2
    this.frameEdges = { left: edge.left + this.frameLines.left, right: edge.right + this.frameLines.right }
    this.pieces.forEach((p) => {
      const x = p.side ? round(edge[p.side] + p.offX) - round(this.frameBox[p.side] + p.offX) : 0
      const y = p.low ? round(bottom - this.frameLift + p.offY) - round(bottom + p.offY) : 0
      if (x !== p.x || y !== p.y) {
        p.x = x
        p.y = y
        p.el.style.transform = x || y ? `translate(${x}px, ${y}px)` : ""
      }
    })
    const cp = `inset(0px ${this.clipBox.right - round(edge.right)}px ${this.frameLift}px ${round(edge.left) - this.clipBox.left}px)`
    if (cp !== this.clipPath) this.clip.style.clipPath = this.clipPath = cp
  }

  private syncMask() {
    if (this.cssGrid) {
      const b = this.cssGridBox
      const cp = `inset(${this.frameBox.bottom - this.frameLift - b.top}px ${b.right - this.frameEdges.right}px 0px ${this.frameEdges.left - b.left}px)`
      if (cp !== this.cssGridClip) this.cssGrid.style.setProperty("--grid-clip", (this.cssGridClip = cp))
      return
    }
    const r = this.box.getBoundingClientRect()
    const clip: HeroClip = { left: this.frameEdges.left, right: this.frameEdges.right, top: r.bottom - this.frameLift }
    app.trigger("hero-clip", clip)
  }

  resize() {
    if (this.destroyed) return
    this.setCell()
    if (this.pieces.length) this.measureFrame()
    this.mountMark()
    this.dirty = 30
    if (this.bounds) this.bounds = this.instance.getBoundingClientRect()
  }

  destroy() {
    if (this.destroyed) return
    this.destroyed = true
    this.tl?.kill()
    this.observer?.disconnect()
    this.ticks.forEach((t) => gsap.ticker.remove(t))
    this.offs.forEach((off) => off())
    window.removeEventListener("pointermove", this.onPointerMove)
    window.removeEventListener("scroll", this.onScroll)
    this.cells.forEach((c) => {
      gsap.killTweensOf(c.path)
      gsap.killTweensOf(c.svg)
    })
  }
}
