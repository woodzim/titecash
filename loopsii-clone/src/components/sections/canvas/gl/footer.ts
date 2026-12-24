import { Color, Mesh, Plane, Program, Texture, Vec2 } from "ogl"
import { FigureSource } from "./figures"
import type { Fluid } from "./fluid"
import type { GLHost } from "./host"
import { footerFragment, planeVertex } from "./shaders"

const PARAMS = {
  cellSize: 8,
  bgColor: "#004aad",
  bgDot1: "#003f96",
  bgDot2: "#0b57c2",
  figureColor: "#fdac58",
  cellColor: "#063e91",
  crossColor: "#ffffff",
  depthHi: 0.49,
  depthLo: 0.22,
  lumaDark: 0.53,
  jitter: 0.26,
  scale: 1,
  offsetY: 0.5,
  dotSize: 0.35,
  armW: 0.07,
  pad: 0.16,
  animSpeed: 0,
  fluidStrength: 0.6,
  fluidSwell: 0.12,
  pulseStrength: 1,
  pulseDecay: 0.92,
  pulseScramble: 14,
  typeSplats: 6,
  typeRadius: 58,
  typeForce: 500,
  revealJitter: 0.61,
  revealSpan: 1,
}

type Uniforms = Record<string, { value: unknown }>

/**
 * Latar footer: pola biru bertitik + dua figur piksel di kiri/kanan kartu footer,
 * muncul per sel dari bawah saat `[data-footer-trigger]` masuk layar, bereaksi pada mouse (fluid).
 */
export class Footer {
  mesh: Mesh
  program: Program
  private geometry: Plane
  private black: Texture
  private texture: Texture
  private source: FigureSource
  private rect: DOMRect
  private pulse = 0
  private inView = false
  /** false bila `.nav_legal` belum bisa diukur (mis. masih tersembunyi). */
  private legalMeasured = false
  private layoutObserver: ResizeObserver
  private onType: (e: Event) => void

  constructor(
    private host: GLHost,
    private section: HTMLElement,
    private getFluid: () => Fluid | null,
  ) {
    const gl = host.gl
    this.rect = section.getBoundingClientRect()
    this.black = new Texture(gl, {
      image: new Uint8Array([0, 0, 0, 255]),
      width: 1,
      height: 1,
      generateMipmaps: false,
      flipY: false,
    })
    this.source = new FigureSource()
    this.texture = new Texture(gl, {
      image: this.source.canvas,
      generateMipmaps: false,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
    })
    this.program = new Program(gl, {
      vertex: planeVertex,
      fragment: footerFragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      cullFace: false,
      uniforms: {
        uTexture: { value: this.texture },
        // Sumber prosedural selalu siap: tata letak "dual" (4 panel: warna/kedalaman x 2 figur).
        uHasVideo: { value: 1 },
        uVideoRes: { value: new Vec2(this.source.width * 0.25, this.source.height) },
        uCellSize: { value: PARAMS.cellSize },
        uBgColor: { value: new Color(PARAMS.bgColor) },
        uBgDot1: { value: new Color(PARAMS.bgDot1) },
        uBgDot2: { value: new Color(PARAMS.bgDot2) },
        uFigureColor: { value: new Color(PARAMS.figureColor) },
        uCellColor: { value: new Color(PARAMS.cellColor) },
        uCrossColor: { value: new Color(PARAMS.crossColor) },
        uDepthHi: { value: PARAMS.depthHi },
        uDepthLo: { value: PARAMS.depthLo },
        uLumaDark: { value: PARAMS.lumaDark },
        uPackScale: { value: 0.25 },
        uSideOff: { value: 0.5 },
        uJitter: { value: PARAMS.jitter },
        uScale: { value: PARAMS.scale },
        uOffsetY: { value: PARAMS.offsetY },
        uDotSize: { value: PARAMS.dotSize },
        uArmW: { value: PARAMS.armW },
        uPad: { value: PARAMS.pad },
        uSideCenter: { value: new Vec2(host.sizes.width * 0.25, host.sizes.width * 0.75) },
        uSideWidth: { value: host.sizes.width * 0.5 },
        uSingle: { value: 0 },
        uTime: { value: 0 },
        uAnimSpeed: { value: PARAMS.animSpeed },
        uFluid: { value: this.black },
        uViewport: { value: new Vec2(host.sizes.width, host.sizes.height) },
        uFluidStrength: { value: PARAMS.fluidStrength },
        uFluidSwell: { value: PARAMS.fluidSwell },
        uPulse: { value: 0 },
        uPulseScramble: { value: PARAMS.pulseScramble },
        uReveal: { value: 0 },
        uRevealJitter: { value: PARAMS.revealJitter },
        uFireworks: { value: this.black },
        uFireworksActive: { value: 0 },
        uVideoHide: { value: 0 },
      },
    })
    this.geometry = new Plane(gl, { width: 1, height: 1 })
    this.mesh = new Mesh(gl, {
      geometry: this.geometry,
      program: this.program,
      frustumCulled: false,
      renderOrder: 0,
    })
    this.mesh.scale.set(host.sizes.width, host.sizes.height, 1)
    this.mesh.setParent(host.scene)
    this.setSideCenters()
    this.setPosition()

    this.layoutObserver = new ResizeObserver(() => {
      this.updateRect()
      this.setSideCenters()
    })
    this.layoutObserver.observe(document.body)

    // Mengetik di input mana pun: semburan fluid di sekitar input + pola glyph diacak.
    this.onType = (e: Event) => {
      const target = e.target as HTMLElement | null
      if (!target || !target.matches("input")) return
      const r = target.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      this.pulse = 1
      const fluid = this.getFluid()
      if (!fluid) return
      const n = Math.round(PARAMS.typeSplats)
      const { width, height } = this.host.sizes
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.6
        fluid.splats.push({
          x: (cx + Math.cos(a) * PARAMS.typeRadius) / width,
          y: 1 - (cy + Math.sin(a) * PARAMS.typeRadius) / height,
          dx: Math.cos(a) * PARAMS.typeForce,
          dy: -Math.sin(a) * PARAMS.typeForce,
        })
      }
      fluid.lastInput = this.host.time.elapsed
    }
    document.addEventListener("input", this.onType)
  }

  private get u() {
    return this.program.uniforms as Uniforms
  }

  updateRect() {
    this.rect = this.section.getBoundingClientRect()
  }

  setScroll() {
    this.updateRect()
  }

  /** Posisi figur: di tengah ruang kosong kiri & kanan kartu legal footer (`.nav_legal`). */
  setSideCenters() {
    const W = this.host.sizes.width
    const u = this.u
    const single = window.matchMedia("(max-width: 1023px)").matches
    u.uSingle.value = single ? 1 : 0
    const center = u.uSideCenter.value as Vec2
    if (single) {
      center.set(W * 0.5, W * 0.5)
      u.uSideWidth.value = W
      this.legalMeasured = true
      return
    }
    const legal = document.querySelector<HTMLElement>(".nav_legal")
    const legalW = legal?.offsetWidth ?? 0
    this.legalMeasured = legalW > 0
    const side = legalW > 0 ? Math.max((W - legalW) * 0.5, 0) : W * 0.5
    center.set(side * 0.5, W - side * 0.5)
    u.uSideWidth.value = side
  }

  private setPosition() {
    const H = this.host.sizes.height
    this.inView = this.rect.bottom > 0 && this.rect.top < H
    this.mesh.visible = this.inView
    const p = (H - this.rect.top) / (H * PARAMS.revealSpan)
    this.u.uReveal.value = Math.min(Math.max(p, 0), 1) * 1.02
  }

  /** Mengembalikan true bila ada perubahan animasi yang perlu dirender. */
  update() {
    this.setPosition()
    if (!this.mesh.visible) return false
    if (!this.legalMeasured) this.setSideCenters()
    const u = this.u
    const seconds = this.host.time.elapsed * 0.001
    u.uTime.value = seconds
    u.uFluid.value = this.host.fluidTexture || this.black
    this.pulse *= PARAMS.pulseDecay
    u.uPulse.value = this.pulse * PARAMS.pulseStrength
    const changed = this.source.update(seconds)
    if (changed) this.texture.needsUpdate = true
    return changed || this.pulse > 0.001
  }

  signature() {
    return `${this.mesh.visible},${this.u.uReveal.value}`
  }

  resize() {
    const { width, height } = this.host.sizes
    this.mesh.scale.set(width, height, 1)
    ;(this.u.uViewport.value as Vec2).set(width, height)
    this.updateRect()
    this.setSideCenters()
  }

  destroy() {
    document.removeEventListener("input", this.onType)
    this.layoutObserver.disconnect()
    this.mesh.setParent(null)
    this.geometry.remove()
    this.program.remove()
  }
}
