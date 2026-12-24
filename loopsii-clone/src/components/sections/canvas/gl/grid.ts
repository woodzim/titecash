import { app } from "@/lib/app"
import { gsap } from "@/lib/gsap"
import { Color, Mesh, Plane, Program, Texture, Vec2 } from "ogl"
import type { GLHost } from "./host"
import { gridFragment, planeVertex } from "./shaders"

const PARAMS = {
  cellSize: 34,
  thickness: 1,
  thicknessBoost: 0.5,
  // Garis biru muda TiteCash (pada alpha 0.15 di atas latar abu terang).
  color: "#3d78d6",
  colorHot: "#004aad",
  baseAlpha: 0.15,
  hotAlpha: 0.4,
}

export const REVEAL_STYLES = ["sweep", "center", "weave", "scan", "random", "radial"] as const
export const REVEAL_EASES = [
  "none",
  "power2.inOut",
  "power3.inOut",
  "power4.inOut",
  "expo.inOut",
  "power3.out",
  "expo.out",
  "sine.inOut",
] as const

export interface GridRevealOptions {
  style?: (typeof REVEAL_STYLES)[number]
  out?: boolean
  duration?: number
  spread?: number
  ease?: (typeof REVEAL_EASES)[number]
  origin?: { x: number; y: number }
  soft?: number
}

/** Area klip grid dalam px dari tepi viewport. */
export interface Clip {
  left: number
  right: number
  top: number
  bottom: number
}

type U = { value: number }

/** Data event `"hero-clip"` dari bagian hero (px viewport). */
export interface HeroClip {
  left: number
  right: number
  top: number
}

/**
 * Grid garis merah muda (sel 34px) yang ikut scroll. Area tampil dibatasi `clip`.
 * Default (`autoClip`): area di bawah bingkai hero, mengikuti garis bingkai `.hero_bottom`.
 */
export class Grid {
  mesh: Mesh
  program: Program
  clip: Clip = { left: 0, right: 0, top: 0, bottom: 0 }
  autoClip = true
  /** false = uScroll dibekukan (grid diam terhadap layar). */
  scrollUpdateAllow = true
  following = false
  private hold = 0
  private keptScroll = 0
  private disabled: boolean
  private geometry: Plane
  private black: Texture
  private revealTween?: gsap.core.Tween
  private heroBottom: HTMLElement | null = null
  private observer: ResizeObserver

  constructor(private host: GLHost) {
    const gl = host.gl
    this.disabled = host.sizes.touch
    this.black = new Texture(gl, {
      image: new Uint8Array([0, 0, 0, 255]),
      width: 1,
      height: 1,
      generateMipmaps: false,
      flipY: false,
    })
    this.program = new Program(gl, {
      vertex: planeVertex,
      fragment: gridFragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      cullFace: false,
      uniforms: {
        uResolution: { value: new Vec2(host.sizes.width, host.sizes.height) },
        uTrail: { value: this.black },
        uCellSize: { value: PARAMS.cellSize },
        uScroll: { value: 0 },
        uThickness: { value: PARAMS.thickness },
        uThicknessBoost: { value: PARAMS.thicknessBoost },
        uColor: { value: new Color(PARAMS.color) },
        uColorHot: { value: new Color(PARAMS.colorHot) },
        uBaseAlpha: { value: PARAMS.baseAlpha },
        uHotAlpha: { value: PARAMS.hotAlpha },
        uClip: { value: [0, 0, 0, 0] },
        uRevealOn: { value: 0 },
        uRevealT: { value: 0 },
        uRevealDur: { value: 1 },
        uRevealSpread: { value: 0.5 },
        uRevealOut: { value: 0 },
        uRevealStyle: { value: 1 },
        uRevealEase: { value: 2 },
        uRevealOrigin: { value: new Vec2() },
        uRevealSoft: { value: 160 },
        uRevealMax: { value: 1 },
      },
    })
    this.geometry = new Plane(gl, { width: 1, height: 1 })
    this.mesh = new Mesh(gl, {
      geometry: this.geometry,
      program: this.program,
      frustumCulled: false,
      renderOrder: -1,
    })
    this.mesh.scale.set(host.sizes.width, host.sizes.height, 1)
    this.mesh.setParent(host.scene)
    this.collect()
    this.updateClip()
    this.observer = new ResizeObserver(() => this.updateClip())
    this.observer.observe(document.body)
    // Bagian hero mengirim tepi bingkainya (seperti syncMask di situs acuan); begitu ada,
    // klip otomatis (pembacaan DOM) dimatikan dan grid mengikuti data hero.
    this.offHeroClip = app.on("hero-clip", (data) => this.setHeroClip(data as HeroClip))
  }

  private offHeroClip: () => void

  /** Klip dari hero: `left`/`right` = tepi kiri/kanan bingkai (px viewport), `top` = garis bawah bingkai. */
  setHeroClip({ left, right, top }: HeroClip) {
    if (this.following) return
    this.autoClip = false
    this.clip.left = left
    this.clip.right = this.host.sizes.width - right
    this.clip.top = top
    this.clip.bottom = 0
  }

  get uniforms() {
    return this.program.uniforms as Record<string, { value: unknown }>
  }

  private collect() {
    this.heroBottom = document.querySelector<HTMLElement>(".hero_bottom")
  }

  /** Klip otomatis: di bawah garis bawah bingkai hero, di antara garis vertikal kiri/kanan. */
  updateClip() {
    if (!this.autoClip || this.following) return
    const box = this.heroBottom
    if (!box || !box.isConnected) {
      this.collect()
      if (!this.heroBottom) return
    }
    const el = this.heroBottom!
    const W = this.host.sizes.width
    const rect = el.getBoundingClientRect()
    let left = rect.left - 1
    let right = rect.right + 1
    let top = rect.bottom
    const yLines = el.querySelectorAll<HTMLElement>(".hero_bottom-y-line")
    if (yLines.length >= 2) {
      left = Infinity
      right = -Infinity
      yLines.forEach((l) => {
        const r = l.getBoundingClientRect()
        left = Math.min(left, r.left)
        right = Math.max(right, r.right)
      })
    }
    const xLines = el.querySelectorAll<HTMLElement>(".hero_bottom-x-line")
    if (xLines.length) {
      top = -Infinity
      xLines.forEach((l) => (top = Math.max(top, l.getBoundingClientRect().top)))
    }
    this.clip.left = left
    this.clip.right = W - right
    this.clip.top = top
    this.clip.bottom = 0
  }

  setScroll() {
    this.updateClip()
  }

  update() {
    if (this.disabled) this.mesh.visible = false
    if (!this.mesh.visible) return
    // Bingkai hero bisa beranimasi tanpa scroll: ikuti tiap frame selama hero masih dekat layar.
    if (this.autoClip && !this.following && this.clip.top > -this.host.sizes.height) this.updateClip()
    const u = this.uniforms
    const c = u.uClip.value as number[]
    c[0] = this.clip.left
    c[1] = this.clip.right
    c[2] = this.clip.top
    c[3] = this.clip.bottom
    const scroll = this.host.scroll()
    if (this.following) u.uScroll.value = scroll - this.hold
    else if (this.scrollUpdateAllow) u.uScroll.value = scroll
    u.uTrail.value = this.host.fluidTexture || this.black
  }

  /** Signature untuk menentukan perlu render ulang atau tidak. */
  signature() {
    const u = this.uniforms
    return [
      this.mesh.visible,
      u.uScroll.value,
      this.clip.left,
      this.clip.right,
      this.clip.top,
      this.clip.bottom,
      u.uRevealOn.value,
      u.uRevealT.value,
    ].join()
  }

  private setReveal({
    style = "center",
    out = false,
    duration = 1,
    spread = 0.5,
    ease = "power3.inOut",
    origin,
    soft = 160,
  }: GridRevealOptions = {}) {
    const u = this.uniforms
    const { width: W, height: H } = this.host.sizes
    const ox = origin?.x ?? W / 2
    const oy = origin?.y ?? H / 2
    this.revealTween?.kill()
    u.uRevealOn.value = 1
    u.uRevealOut.value = out ? 1 : 0
    u.uRevealStyle.value = Math.max(0, REVEAL_STYLES.indexOf(style))
    u.uRevealEase.value = Math.max(0, REVEAL_EASES.indexOf(ease))
    u.uRevealDur.value = duration
    u.uRevealSpread.value = spread
    ;(u.uRevealOrigin.value as Vec2).set(ox, oy)
    u.uRevealSoft.value = soft
    u.uRevealMax.value = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) + soft
    return duration + spread * (style === "scan" ? 1.5 : 1)
  }

  play(opts: GridRevealOptions = {}) {
    const total = this.setReveal(opts)
    const t = this.uniforms.uRevealT as U
    t.value = 0
    this.revealTween = gsap.to(t, { value: total, duration: total, ease: "none" })
    return this.revealTween
  }

  show(opts: GridRevealOptions = {}) {
    this.mesh.visible = true
    this.autoClip = false
    Object.assign(this.clip, { left: 0, right: 0, top: 0, bottom: 0 })
    return this.play({ ...opts, out: false })
  }

  hide(opts: GridRevealOptions = {}) {
    const tween = this.play({ ...opts, out: true })
    tween.eventCallback("onComplete", () => {
      this.mesh.visible = false
      this.resetReveal()
    })
    return tween
  }

  resetReveal() {
    this.revealTween?.kill()
    this.uniforms.uRevealOn.value = 0
  }

  /** Tampilkan grid hanya pada pita vertikal [top, bottom] (px viewport), dibulatkan ke garis grid. */
  band(top: number, bottom: number, hold = 0) {
    const u = this.uniforms
    if (!this.following) this.keptScroll = u.uScroll.value as number
    this.following = true
    this.hold = hold
    this.mesh.visible = true
    this.autoClip = false
    this.resetReveal()
    const cell = u.uCellSize.value as number
    const H = this.host.sizes.height
    const a = H - (this.host.scroll() - hold)
    const o = a - (Math.ceil((a - top) / cell - 0.5) + 0.5) * cell
    const s = a - (Math.floor((a - bottom) / cell - 0.5) + 0.5) * cell
    Object.assign(this.clip, { left: 0, right: 0, top: Math.max(0, o), bottom: Math.max(0, H - s) })
  }

  unband() {
    if (!this.following) return
    this.following = false
    this.mesh.visible = false
    this.uniforms.uScroll.value = this.keptScroll
    Object.assign(this.clip, { left: 0, right: 0, top: 0, bottom: 0 })
  }

  resize() {
    const { width, height, touch } = this.host.sizes
    this.disabled = touch
    this.mesh.scale.set(width, height, 1)
    ;(this.uniforms.uResolution.value as Vec2).set(width, height)
    this.collect()
    this.updateClip()
  }

  destroy() {
    this.revealTween?.kill()
    this.offHeroClip()
    this.observer.disconnect()
    this.mesh.setParent(null)
    this.geometry.remove()
    this.program.remove()
  }
}
