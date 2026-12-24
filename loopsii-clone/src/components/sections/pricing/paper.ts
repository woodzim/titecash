import { Camera, Color, Mesh, Plane, Program, Quat, Renderer, Texture, Transform, Vec2, Vec3 } from "ogl"
import type { OGLRenderingContext } from "ogl"
import { gsap } from "@/lib/gsap"
import { paperFragment, paperVertex } from "./shaders"

const DEG = Math.PI / 180
const CORNERS = {
  "top-left": [-1, 1],
  "top-right": [1, 1],
  "bottom-left": [-1, -1],
  "bottom-right": [1, -1],
} as const
type Corner = keyof typeof CORNERS

const PARAMS = {
  segments: 128,
  corner: "top-left" as Corner,
  peekAt: 0.52,
  flapFrom: 180,
  radiusFrom: 64,
  radius: 110,
  radiusGrow: 110,
  radiusLand: 40,
  flap: 180,
  tension: 0,
  duration: 1.25,
  gustFrom: 0.6,
  gustDuration: 1.5,
  windX: 1,
  windLift: 0.45,
  windLiftZ: 140,
  windDepth: 700,
  windSpin: 28,
  windTilt: 26,
  wave: 7,
  waveSpeed: 9,
  arc: 8,
  cornerRadius: 20,
  lightX: -0.35,
  lightY: 0.55,
  lightZ: 1,
  ambient: 0.7,
  wrap: 0.48,
  sheen: 0.05,
  grain: 0,
  backDarken: 0.04,
  shadow: 0.32,
  shadowWidth: 215,
}
/** Ukuran desain kartu (px pada lebar 1920). */
const BASE = { w: 535, h: 530 }
/** Di perangkat sentuh animasi diputar lebih cepat. */
const TOUCH_SPEED = 1.7

type SheetState = { front: number; gust: number; shade: number; flap: number; radius: number }
const REST: SheetState = { front: 0, gust: 0, shade: 1, flap: PARAMS.flapFrom * DEG, radius: PARAMS.radiusFrom }

export type Plan = { key: string; title: string; amount: string; period: string; note: string; color: string }

type Sheet = { plan: Plan; canvas: HTMLCanvasElement; texture: Texture; mesh: Mesh; back: Color }
type Ghost = { mesh: Mesh; texture: Texture; back: Color; state: SheetState }
type Rect = { left: number; top: number; width: number; height: number; bottom: number }

/** Ukuran font harga (px desain) paling besar; harga yang lebih panjang dikecilkan agar muat. */
const AMOUNT_MAX = 164
const PERIOD_SIZE = 28
const PAD = 40

/** Lebar teks (px desain, skala 1) dengan gaya kartu harga. */
function measure(ctx: CanvasRenderingContext2D, text: string, size: number, weight: number, family: string) {
  ctx.font = `${weight} ${size}px ${family}`
  ctx.letterSpacing = `${-0.02 * size}px`
  return ctx.measureText(text).width
}

/**
 * Ukuran font harga (px desain) yang sama untuk semua paket: sebesar mungkin (maks. 164) selama
 * "harga + periode" muat dalam satu baris di kartu (lebar 535 dikurangi padding).
 */
export function fitAmountSize(plans: Plan[], family: string) {
  const ctx = document.createElement("canvas").getContext("2d")
  if (!ctx) return AMOUNT_MAX
  const room = BASE.w - PAD * 2
  return plans.reduce((size, plan) => {
    const amount = measure(ctx, plan.amount, AMOUNT_MAX, 500, family)
    const period = measure(ctx, plan.period, PERIOD_SIZE, 600, family)
    const fit = amount > 0 ? (AMOUNT_MAX * (room - 4 - period)) / amount : AMOUNT_MAX
    return Math.min(size, fit)
  }, AMOUNT_MAX)
}

/** Menggambar isi kartu harga (judul, harga, periode, catatan) ke canvas 2D untuk tekstur. */
function drawCard(
  canvas: HTMLCanvasElement,
  w: number,
  h: number,
  scale: number,
  plan: Plan,
  family: string,
  amountSize = AMOUNT_MAX,
) {
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  ctx.fillStyle = plan.color
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = "#000"
  ctx.textBaseline = "alphabetic"
  const font = (size: number, weight: number) => {
    ctx.font = `${weight} ${size * scale}px ${family}`
    ctx.letterSpacing = `${-0.02 * size * scale}px`
  }
  const metrics = (size: number) => {
    const m = ctx.measureText("Hg")
    return [m.fontBoundingBoxAscent ?? size * scale * 0.95, m.fontBoundingBoxDescent ?? size * scale * 0.25]
  }
  // Baseline untuk teks yang atasnya di y (line-height lh).
  const topBase = (size: number, lh: number) => {
    const [a, d] = metrics(size)
    return (lh * size * scale - a - d) / 2 + a
  }
  // Offset baseline untuk teks yang bawahnya di y (line-height lh).
  const bottomBase = (size: number, lh: number) => {
    const [a, d] = metrics(size)
    return (a - d - lh * size * scale) / 2
  }
  const pad = PAD * scale
  ctx.textAlign = "left"

  font(PERIOD_SIZE, 600)
  ctx.fillText(plan.title, pad, pad + topBase(PERIOD_SIZE, 1.3))
  const periodW = ctx.measureText(plan.period).width
  const noteW = plan.note ? ctx.measureText(plan.note).width : 0
  font(amountSize, 500)
  const amountW = ctx.measureText(plan.amount).width
  // Seperti DOM: baris "harga + periode" rata kiri, catatan rata kanan di bawahnya (self-end).
  const rowW = amountW + 4 * scale + periodW
  const blockW = Math.max(rowW, noteW)
  // Bawah baris harga: padding bawah 40, atau (dengan catatan) padding 32 + tinggi catatan.
  // (Acuan memakai -10 karena "$10" tanpa descender; "Rp" butuh jarak agar "p" tidak menempel.)
  const y = plan.note ? h - 32 * scale - 49.2 * scale : h - pad

  if (plan.note) {
    font(PERIOD_SIZE, 600)
    ctx.textAlign = "right"
    ctx.globalAlpha = 0.3
    ctx.fillText(plan.note, pad + blockW, h - 44 * scale + bottomBase(PERIOD_SIZE, 0.9))
    ctx.globalAlpha = 1
    ctx.textAlign = "left"
  }
  font(amountSize, 500)
  ctx.fillText(plan.amount, pad, y + bottomBase(amountSize, 0.9))
  font(PERIOD_SIZE, 600)
  ctx.fillText(plan.period, pad + amountW + 4 * scale, y - 12 * scale + bottomBase(PERIOD_SIZE, 0.9))
}

/**
 * Efek "kertas" WebGL di kartu harga (port dari paper.js situs acuan, ditulis ulang dengan OGL).
 * Dua lembar (bulanan, tahunan) ditumpuk tepat di atas `[data-pricing-sheet]`. `peek()` menggulung
 * sudut kiri atas saat toggle di-hover, `flip()` menggulung habis lembar atas lalu meniupnya
 * keluar layar sehingga lembar paket lain terlihat.
 */
export class Paper {
  private params = { ...PARAMS }
  private state: SheetState = { ...REST }
  private top = 0
  private head = { t: 0 }
  private ghosts = new Set<Ghost>()
  private version = 0
  private rendered = { w: 0, h: 0, text: "" }
  private quat = new Quat()
  private pivot = new Vec3()
  private inflow: boolean
  private speed: number
  private canvas: HTMLCanvasElement
  private target: HTMLElement
  private family: string
  private plans: Plan[]
  private renderer!: Renderer
  private gl!: OGLRenderingContext
  private scene = new Transform()
  private camera!: Camera
  private stage = { w: 0, h: 0 }
  private shown = false
  private lastSignature = ""
  private renderedAt = 0
  private rect: Rect | null = null
  private origin = { left: 0, top: 0 }
  private material!: Program
  private geometry!: Plane
  private sheets: Sheet[] | null = null
  private tl!: gsap.core.Timeline
  private layoutObserver?: ResizeObserver
  private playing = false
  private heading: number | null = null
  private startTime = performance.now()
  private destroyed = false
  ok = false

  constructor(private section: HTMLElement) {
    this.inflow = window.matchMedia("(hover: none) and (pointer: coarse)").matches
    this.speed = this.inflow ? TOUCH_SPEED : 1
    this.canvas = section.querySelector<HTMLCanvasElement>(
      this.inflow ? "[data-pricing-stage]" : "[data-pricing-canvas]",
    )!
    this.target = section.querySelector<HTMLElement>("[data-pricing-sheet]")!
    this.family = this.target ? getComputedStyle(this.target).fontFamily : "sans-serif"
    const raw = JSON.parse(section.dataset.pricingPlans || "{}") as Record<string, Omit<Plan, "key">>
    this.plans = Object.entries(raw).map(([key, v]) => ({ ...v, key }))
    if (!this.canvas || !this.target || this.plans.length < 2) return
    if (!this.setRenderer()) return
    this.updateRects()
    this.setProgram()
    this.setGeometry()
    this.setSheets()
    this.setLayoutObserver()
    this.tl = this.buildTimeline()
    this.section.classList.add("is-gl")
    this.ok = true
    Promise.all([document.fonts?.load(`600 48px ${this.family}`), document.fonts?.ready])
      .catch(() => null)
      .then(() => !this.destroyed && this.renderCards(true))
  }

  private get view() {
    return this.inflow
      ? { w: this.section.clientWidth, h: this.section.clientHeight }
      : { w: window.innerWidth, h: window.innerHeight }
  }

  private setRenderer() {
    const view = this.view
    try {
      this.renderer = new Renderer({
        canvas: this.canvas,
        width: view.w,
        height: view.h,
        dpr: this.inflow ? Math.min(window.devicePixelRatio || 1, 3) : Math.min(window.devicePixelRatio || 1, 2),
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        powerPreference: "low-power",
        webgl: 2,
      })
    } catch (e) {
      console.warn("[Paper] no WebGL context:", (e as Error).message)
      return false
    }
    if (!this.renderer.isWebgl2) {
      // Shader memakai GLSL 300 es: tanpa WebGL2 kembali ke kartu DOM.
      return false
    }
    this.gl = this.renderer.gl
    this.gl.clearColor(0, 0, 0, 0)
    this.camera = new Camera(this.gl, { fov: 45, aspect: 1, near: 1, far: 3000 })
    this.camera.position.z = 1200
    this.stage = view
    this.setCamera()
    return true
  }

  private setCamera() {
    const { w, h } = this.stage
    this.camera.perspective({ fov: Math.atan(h / 2 / 1200) * 2 * (180 / Math.PI), aspect: w / h })
  }

  private fitStage() {
    const { w, h } = this.view
    if (w === this.stage.w && h === this.stage.h) return
    this.stage = { w, h }
    this.renderer.setSize(w, h)
    this.setCamera()
    this.lastSignature = ""
  }

  private show(on: boolean) {
    if (on === this.shown) return
    this.shown = on
    if (on) this.lastSignature = ""
    this.canvas.classList.toggle("is-shown", on)
  }

  private render() {
    const busy = gsap.isTweening(this.head) || this.ghosts.size > 0
    const sig = this.signature()
    const now = performance.now()
    if (!busy && sig === this.lastSignature && now - this.renderedAt < 1000) return
    this.lastSignature = sig
    this.renderedAt = now
    this.renderer.render({ scene: this.scene, camera: this.camera })
  }

  private setProgram() {
    const p = this.params
    this.material = new Program(this.gl, {
      vertex: paperVertex,
      fragment: paperFragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      cullFace: false,
      uniforms: {
        uMap: { value: null },
        uSize: { value: new Vec2(BASE.w, BASE.h) },
        uCorner: { value: new Vec2(...CORNERS[p.corner]) },
        uFront: { value: 0 },
        uRadius: { value: p.radiusFrom },
        uFlap: { value: p.flapFrom * DEG },
        uTension: { value: p.tension },
        uWave: { value: 0 },
        uWaveTime: { value: 0 },
        uArc: { value: 0 },
        uCornerRadius: { value: p.cornerRadius },
        uBack: { value: new Color("#000000") },
        uLight: { value: new Vec3(p.lightX, p.lightY, p.lightZ) },
        uAmbient: { value: p.ambient },
        uWrap: { value: p.wrap },
        uSheen: { value: p.sheen },
        uGrain: { value: p.grain },
        uAlpha: { value: 1 },
        uShadowFront: { value: -1 },
        uShadow: { value: p.shadow },
        uShadowWidth: { value: p.shadowWidth },
      },
    })
  }

  private setGeometry() {
    const seg = this.params.segments
    this.geometry = new Plane(this.gl, { width: 1, height: 1, widthSegments: seg, heightSegments: seg })
    this.sortIndices()
  }

  /** Urutkan segitiga dari sudut yang menggulung supaya bagian gulungan tergambar paling akhir. */
  private sortIndices() {
    const indexAttr = this.geometry.attributes.index
    const index = indexAttr.data as Uint16Array | Uint32Array
    const pos = this.geometry.attributes.position.data as Float32Array
    const [cx, cy] = CORNERS[this.params.corner]
    const wx = -cx * (this.rect?.width || BASE.w)
    const wy = -cy * (this.rect?.height || BASE.h)
    const tris: [number, number, number, number][] = []
    for (let i = 0; i < index.length; i += 3) {
      const a = index[i]
      const b = index[i + 1]
      const c = index[i + 2]
      const sx = pos[a * 3] + pos[b * 3] + pos[c * 3]
      const sy = pos[a * 3 + 1] + pos[b * 3 + 1] + pos[c * 3 + 1]
      tris.push([sx * wx + sy * wy, a, b, c])
    }
    tris.sort((m, n) => n[0] - m[0])
    tris.forEach((t, i) => {
      index[i * 3] = t[1]
      index[i * 3 + 1] = t[2]
      index[i * 3 + 2] = t[3]
    })
    this.geometry.updateAttribute(indexAttr)
  }

  private setSheets() {
    this.sheets = this.plans.map((plan, i) => {
      const canvas = document.createElement("canvas")
      const texture = new Texture(this.gl, { image: canvas, anisotropy: 8 })
      const mesh = new Mesh(this.gl, {
        geometry: this.geometry,
        program: this.material,
        frustumCulled: false,
        renderOrder: i === this.top ? 6 : 5,
      })
      mesh.visible = false
      mesh.setParent(this.scene)
      const sheet: Sheet = { plan, canvas, texture, mesh, back: new Color(plan.color) }
      mesh.onBeforeRender(() => this.bind(sheet))
      return sheet
    })
    this.renderCards(true)
  }

  private bind(sheet: Sheet) {
    const s = this.state
    if (this.sheets?.[this.top] === sheet) this.apply(sheet, s, s.front, s.gust, -1, 0)
    else this.apply(sheet, s, 0, 0, s.front > 0 ? s.front : -1, this.params.shadow * s.shade)
  }

  private apply(
    sheet: { texture: Texture; back: Color },
    s: SheetState,
    front: number,
    gust: number,
    shadowFront: number,
    shadow: number,
  ) {
    const u = this.material.uniforms
    const p = this.params
    const sc = this.scale
    const wind = Math.min(1, gust * 3) * (1 - 0.3 * gust)
    u.uMap.value = sheet.texture
    u.uBack.value = sheet.back
    u.uFront.value = front
    u.uFlap.value = s.flap
    u.uRadius.value = s.radius * sc
    u.uTension.value = p.tension
    u.uWave.value = p.wave * sc * wind
    u.uWaveTime.value = ((performance.now() - this.startTime) / 1000) * p.waveSpeed
    u.uArc.value = p.arc * sc * wind
    u.uCornerRadius.value = p.cornerRadius * sc
    u.uShadowWidth.value = p.shadowWidth * sc
    u.uShadow.value = shadow
    u.uShadowFront.value = shadowFront
  }

  private renderCards(force = false) {
    if (!this.rect || !this.sheets) return
    const dpr = this.renderer.dpr
    const w = Math.max(1, Math.round(this.rect.width * dpr))
    const h = Math.max(1, Math.round(this.rect.height * dpr))
    const copies = this.sheets.map((s) => this.copy(s.plan))
    const text = JSON.stringify(copies)
    if (!force && w === this.rendered.w && h === this.rendered.h && text === this.rendered.text) return
    this.rendered = { w, h, text }
    const amountSize = fitAmountSize(copies, this.family)
    this.sheets.forEach((s, i) => {
      drawCard(s.canvas, w, h, this.scale * dpr, copies[i], this.family, amountSize)
      s.texture.needsUpdate = true
    })
    this.backs()
  }

  /** Ambil teks terbaru dari DOM (kalau diterjemahkan/diubah). */
  private copy(plan: Plan): Plan {
    const el = this.section.querySelector(`[data-plan-price="${plan.key}"]`)
    const read = (sel: string, fallback: string) =>
      el?.querySelector(sel)?.textContent?.replace(/\s+/g, " ").trim() ?? fallback
    return {
      ...plan,
      title: read(".pricing_card-title", plan.title),
      amount: read(".pricing_amount", plan.amount),
      period: read(".pricing_period", plan.period),
      note: read(".pricing_note", plan.note),
    }
  }

  private backs() {
    const k = 1 - this.params.backDarken
    for (const s of this.sheets ?? []) {
      const [r, g, b] = new Color(s.plan.color)
      s.back.set(r * k, g * k, b * k)
    }
    this.touch()
  }

  private updateRects() {
    const r = this.target.getBoundingClientRect()
    this.rect = { left: r.left, top: r.top, width: r.width, height: r.height, bottom: r.bottom }
    if (this.inflow) {
      const o = this.section.getBoundingClientRect()
      this.origin = { left: o.left, top: o.top }
    } else this.origin = { left: 0, top: 0 }
  }

  private setLayoutObserver() {
    this.layoutObserver = new ResizeObserver(() => {
      this.updateRects()
      this.fitStage()
      this.renderCards()
    })
    this.layoutObserver.observe(document.body)
  }

  private setPosition() {
    if (!this.rect || !this.sheets) return
    const r = this.rect
    const s = this.state
    const vh = window.innerHeight
    const near = r.bottom > -vh && r.top < vh + vh
    const x = r.left - this.origin.left + r.width / 2 - this.stage.w / 2
    const y = this.stage.h / 2 - (r.top - this.origin.top + r.height / 2)
    this.show(near || s.gust > 0 || this.ghosts.size > 0)
    // Lembar bawah hanya perlu digambar saat lembar atas tergulung; kalau tidak, tepi antialias
    // keduanya bercampur dan memberi garis warna tipis di tepi kartu.
    const peeled = s.front > 0 || s.gust > 0 || this.ghosts.size > 0
    this.sheets.forEach((sheet, i) => {
      sheet.mesh.visible = this.shown && (i === this.top || peeled)
      this.pose(sheet.mesh, i === this.top ? s : REST_POSE, x, y, r)
    })
    for (const g of this.ghosts) {
      g.mesh.visible = this.shown
      this.pose(g.mesh, g.state, x, y, r)
    }
    ;(this.material.uniforms.uSize.value as Vec2).set(r.width, r.height)
  }

  /** Posisi + rotasi lembar; saat `gust` > 0 lembar berputar di sekitar sudutnya dan terbang ke kanan. */
  private pose(mesh: Mesh, s: Pick<SheetState, "gust">, x: number, y: number, r: Rect) {
    if (s.gust <= 0) {
      mesh.position.set(x, y, 0)
      mesh.rotation.set(0, 0, 0)
      return
    }
    const p = this.params
    const [cx, cy] = CORNERS[p.corner]
    const g = s.gust
    const g2 = g * g
    const out = 1 - (1 - g) * (1 - g)
    mesh.rotation.set(
      p.windTilt * 0.5 * DEG * Math.sin(g * Math.PI * 2.2 + 0.8),
      p.windTilt * DEG * Math.sin(g * Math.PI * 1.5),
      p.windSpin * DEG * out,
    )
    this.quat.fromEuler(mesh.rotation)
    this.pivot.set(-cx * r.width, -cy * r.height, 0).applyQuaternion(this.quat)
    mesh.position.set(
      x - cx * r.width - this.pivot.x + g2 * p.windX * (this.stage.w + r.width),
      y - cy * r.height - this.pivot.y + out * p.windLift * r.height,
      -this.pivot.z + p.windLiftZ * this.scale * Math.sin(Math.PI * g) - p.windDepth * g * g,
    )
  }

  /** Lembar yang sedang tertiup dilepas jadi "ghost" supaya flip berikutnya bisa langsung mulai. */
  private detach() {
    if (!this.sheets) return
    const sheet = this.sheets[this.top]
    const s = this.state
    const p = this.params
    const mesh = new Mesh(this.gl, {
      geometry: this.geometry,
      program: this.material,
      frustumCulled: false,
      renderOrder: 7,
    })
    mesh.setParent(this.scene)
    const ghost: Ghost = {
      mesh,
      texture: sheet.texture,
      back: sheet.back,
      state: { front: s.front, flap: s.flap, radius: s.radius, gust: s.gust, shade: 0 },
    }
    mesh.onBeforeRender(() => this.apply(ghost, ghost.state, ghost.state.front, ghost.state.gust, -1, 0))
    this.ghosts.add(ghost)
    const d = Math.max(0.05, (p.gustDuration * (1 - s.gust)) / this.speed)
    gsap.to(ghost.state, { gust: 1, duration: d, ease: "none" })
    gsap.to(ghost.state, { front: 1, radius: p.radiusLand, duration: Math.min(d, 0.5), ease: "power1.out" })
    gsap.delayedCall(d, () => this.release(ghost))
  }

  private release(g: Ghost) {
    gsap.killTweensOf(g.state)
    this.scene.removeChild(g.mesh)
    this.ghosts.delete(g)
    this.touch()
  }

  private get scale() {
    return (this.rect?.width || BASE.w) / BASE.w
  }

  private touch() {
    this.version++
  }

  private rebuild(keep = false) {
    const p = keep && this.tl ? this.head.t / this.tl.duration() : 0
    gsap.killTweensOf(this.head)
    this.tl?.kill()
    this.tl = this.buildTimeline()
    this.head.t = p * this.tl.duration()
    this.tl.time(this.head.t)
  }

  private buildTimeline() {
    const p = this.params
    const s = this.state
    Object.assign(s, REST, { flap: p.flapFrom * DEG, radius: p.radiusFrom })
    return gsap
      .timeline({ paused: true })
      .fromTo(s, { front: 0 }, { front: 1, duration: p.duration, ease: "power2.inOut" }, 0)
      .fromTo(
        s,
        { flap: p.flapFrom * DEG, radius: p.radiusFrom },
        { flap: p.flap * DEG, radius: p.radius + p.radiusGrow, duration: p.duration * 0.4, ease: "power2.out" },
        0,
      )
      .to(s, { radius: p.radiusLand, duration: p.duration * 0.3, ease: "power2.inOut" }, p.duration * 0.4)
      .fromTo(s, { shade: 1 }, { shade: 0, duration: p.duration * 0.15, ease: "power1.inOut" }, p.duration * 0.45)
      .fromTo(s, { gust: 0 }, { gust: 1, duration: p.gustDuration, ease: "none" }, p.duration * p.gustFrom)
  }

  private drive(t: number, duration: number, ease: string, onComplete?: () => void) {
    gsap.killTweensOf(this.head)
    gsap.to(this.head, {
      t,
      duration,
      ease,
      onUpdate: () => {
        this.tl.time(this.head.t)
        this.touch()
      },
      onComplete,
    })
  }

  /** Hover pada toggle: sudut kertas sedikit tergulung. */
  peek(on: boolean) {
    if (!this.sheets || this.playing) return
    const p = this.params
    this.drive(on ? p.peekAt * p.duration : 0, on ? 0.7 : 0.55, on ? "power3.out" : "power2.inOut")
  }

  /** Ganti lembar teratas ke paket `index` (0 = bulanan, 1 = tahunan). */
  flip(index: number) {
    if (!this.sheets) return
    if (this.playing) {
      if (this.heading === index) return
      if (this.state.gust > 0) {
        this.detach()
        this.settle(this.heading ?? index)
        this.flip(index)
        return
      }
      this.heading = this.top
      this.drive(0, this.head.t / this.speed, "none", () => this.settle(this.top))
      return
    }
    if (index === this.top) return
    const total = this.tl.duration()
    this.playing = true
    this.heading = index
    this.drive(total, (total - this.head.t) / this.speed, "none", () => this.settle(index))
  }

  private settle(index: number) {
    this.top = index
    this.heading = null
    this.playing = false
    this.rebuild()
    this.sheets?.forEach((s, i) => (s.mesh.renderOrder = i === index ? 6 : 5))
    this.touch()
  }

  private signature() {
    if (!this.sheets) return ""
    const s = this.state
    const m = this.sheets[this.top]?.mesh
    return [this.version, m?.visible, this.top, s.front, s.flap, s.radius, s.gust, s.shade, m?.position.x, m?.position.y].join()
  }

  /** Dipanggil tiap frame (ticker GSAP). */
  update() {
    if (!this.sheets) return
    this.updateRects()
    this.setPosition()
    if (this.shown) this.render()
  }

  resize() {
    if (!this.sheets) return
    this.updateRects()
    this.fitStage()
    this.renderCards()
    this.sortIndices()
    this.lastSignature = ""
  }

  destroy() {
    this.destroyed = true
    this.layoutObserver?.disconnect()
    gsap.killTweensOf(this.head)
    this.ghosts.forEach((g) => this.release(g))
    this.tl?.kill()
    for (const s of this.sheets ?? []) {
      this.scene.removeChild(s.mesh)
      if (s.texture.texture) this.gl.deleteTexture(s.texture.texture)
    }
    this.geometry?.remove()
    this.material?.remove()
    // Konteks sengaja tidak di-lose: canvas yang sama dipakai lagi saat remount (Strict Mode/HMR).
    this.renderer?.gl.clear(this.renderer.gl.COLOR_BUFFER_BIT)
    this.sheets = null
    this.canvas?.classList.remove("is-shown")
    this.section.classList.remove("is-gl")
  }
}

const REST_POSE = { gust: 0 }
