import { app } from "@/lib/app"
import { gsap } from "@/lib/gsap"
import { Camera, Renderer, Transform } from "ogl"
import { Fluid } from "./fluid"
import { Footer } from "./footer"
import { Grid } from "./grid"
import type { Clock, GLHost, Sizes } from "./host"
import { Reveal } from "./reveal"

const FOV_DIST = 1200

function readSizes(parent: HTMLElement): Sizes {
  const touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches
  return {
    width: window.innerWidth,
    height: parent.clientHeight || window.innerHeight,
    touch,
    isMobile: /Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
  }
}

/**
 * Canvas WebGL global di belakang konten (renderer OGL + kamera piksel-ke-unit).
 * Lapisan: grid (hero/intro + pita grid), reveal (latar sel hijau), footer (figur piksel), fluid (jejak mouse).
 * Render hanya bila ada perubahan (signature) dan dibatasi scissor bila hanya grid yang tampil.
 */
export class GLWorld implements GLHost {
  renderer: Renderer
  gl: GLHost["gl"]
  scene = new Transform()
  camera: Camera
  sizes: Sizes
  time: Clock = { elapsed: 0, delta: 16 }
  fluidTexture: GLHost["fluidTexture"] = null

  grid: Grid
  reveal: Reveal
  footer: Footer | null = null
  fluid: Fluid | null = null

  private start = performance.now()
  private last = performance.now()
  private lastSignature = ""
  private rendered = 0
  private contextLost = false
  private destroyed = false
  private offs: Array<() => void> = []

  constructor(
    private canvas: HTMLCanvasElement,
    private parent: HTMLElement,
  ) {
    this.sizes = readSizes(parent)
    const pixelRatio = Math.min(window.devicePixelRatio, this.sizes.isMobile ? 1.5 : 2)
    this.renderer = new Renderer({
      canvas,
      width: this.sizes.width,
      height: this.sizes.height,
      dpr: Math.min(pixelRatio, 1.5),
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    })
    this.gl = this.renderer.gl
    this.gl.clearColor(0, 0, 0, 0)

    this.camera = new Camera(this.gl, {
      fov: this.fov(),
      aspect: this.sizes.width / this.sizes.height,
      near: 1,
      far: 2000,
    })
    this.camera.position.z = FOV_DIST

    // Fluid butuh render target half-float (WebGL2); dilewati di perangkat mobile seperti acuan.
    if (!this.sizes.isMobile && this.renderer.isWebgl2) this.fluid = new Fluid(this)
    this.grid = new Grid(this)
    this.reveal = new Reveal(this)
    const section = document.querySelector<HTMLElement>("[data-footer-trigger]")
    if (section) this.footer = new Footer(this, section, () => this.fluid)

    this.warm()
    this.bind()
  }

  scroll() {
    return app.lenis?.animatedScroll ?? window.scrollY
  }

  private fov() {
    return Math.atan(this.sizes.height / 2 / FOV_DIST) * 2 * (180 / Math.PI)
  }

  /** Kompilasi semua program sekali (render 1x1 px) agar tidak tersendat saat pertama tampil. */
  private warm() {
    const meshes = [this.grid.mesh, this.reveal.mesh, this.footer?.mesh].filter(
      (m): m is NonNullable<typeof m> => !!m && !m.visible,
    )
    meshes.forEach((m) => (m.visible = true))
    const gl = this.gl
    gl.enable(gl.SCISSOR_TEST)
    gl.scissor(0, 0, 1, 1)
    this.renderer.render({ scene: this.scene, camera: this.camera })
    gl.disable(gl.SCISSOR_TEST)
    meshes.forEach((m) => (m.visible = false))
    this.fluid?.kick()
  }

  private bind() {
    const onMouse = (e: MouseEvent) => {
      if (!this.fluid) return
      if (this.readsFluid()) this.fluid.onMouse(e.clientX, e.clientY)
      else this.fluid.lastMouse.set(-1, -1)
    }
    window.addEventListener("mousemove", onMouse)
    this.offs.push(() => window.removeEventListener("mousemove", onMouse))

    const onScroll = () => {
      this.grid.setScroll()
      this.footer?.setScroll()
    }
    const lenis = app.lenis
    if (lenis) this.offs.push(lenis.on("scroll", onScroll))
    else {
      window.addEventListener("scroll", onScroll, { passive: true })
      this.offs.push(() => window.removeEventListener("scroll", onScroll))
    }

    this.offs.push(app.on("resize", () => this.resize()))
    const onWinResize = () => this.resize()
    window.addEventListener("resize", onWinResize)
    this.offs.push(() => window.removeEventListener("resize", onWinResize))

    const lost = (e: Event) => {
      e.preventDefault()
      this.contextLost = true
    }
    const restored = () => {
      this.contextLost = false
      this.resize()
    }
    this.canvas.addEventListener("webglcontextlost", lost)
    this.canvas.addEventListener("webglcontextrestored", restored)
    this.offs.push(() => {
      this.canvas.removeEventListener("webglcontextlost", lost)
      this.canvas.removeEventListener("webglcontextrestored", restored)
    })

    const tick = () => this.update()
    gsap.ticker.add(tick)
    this.offs.push(() => gsap.ticker.remove(tick))
  }

  private readsFluid() {
    return this.grid.mesh.visible || !!this.footer?.mesh.visible
  }

  private signature() {
    return [
      this.sizes.width,
      this.sizes.height,
      this.grid.signature(),
      this.reveal.signature(),
      this.footer?.signature() ?? "",
    ].join("|")
  }

  /** Bila hanya grid yang tampil, batasi render ke area klipnya. */
  private scissor() {
    if (!this.grid.mesh.visible || this.reveal.mesh.visible || this.footer?.mesh.visible) return null
    const c = this.grid.clip
    return {
      left: c.left,
      bottom: c.bottom,
      right: this.sizes.width - c.right,
      top: this.sizes.height - c.top,
    }
  }

  private update() {
    if (this.destroyed || this.contextLost || document.hidden) return
    const now = performance.now()
    this.time.delta = Math.min(now - this.last, 100)
    this.last = now
    this.time.elapsed = now - this.start

    const fluidChanged = this.readsFluid() && !!this.fluid?.update()
    this.grid.update()
    const footerChanged = !!this.footer?.update()
    const changed = fluidChanged || footerChanged

    const sig = this.signature()
    const anyVisible = this.grid.mesh.visible || this.reveal.mesh.visible || !!this.footer?.mesh.visible
    if (!changed && sig === this.lastSignature && (!anyVisible || now - this.rendered < 1000)) return
    this.lastSignature = sig
    this.rendered = now
    this.draw(this.scissor())
  }

  private draw(box: { left: number; right: number; top: number; bottom: number } | null) {
    if (!box) {
      this.renderer.render({ scene: this.scene, camera: this.camera })
      return
    }
    const gl = this.gl
    const dpr = this.renderer.dpr
    const x0 = Math.max(0, Math.floor(box.left * dpr) - 1)
    const y0 = Math.max(0, Math.floor(box.bottom * dpr) - 1)
    const x1 = Math.min(gl.drawingBufferWidth, Math.ceil(box.right * dpr) + 1)
    const y1 = Math.min(gl.drawingBufferHeight, Math.ceil(box.top * dpr) + 1)
    this.renderer.bindFramebuffer()
    gl.clear(gl.COLOR_BUFFER_BIT)
    if (x1 <= x0 || y1 <= y0) return
    gl.enable(gl.SCISSOR_TEST)
    gl.scissor(x0, y0, x1 - x0, y1 - y0)
    this.renderer.render({ scene: this.scene, camera: this.camera, clear: false })
    gl.disable(gl.SCISSOR_TEST)
  }

  resize() {
    if (this.destroyed) return
    const next = readSizes(this.parent)
    Object.assign(this.sizes, next)
    this.renderer.setSize(this.sizes.width, this.sizes.height)
    this.camera.perspective({ fov: this.fov(), aspect: this.sizes.width / this.sizes.height })
    this.fluid?.resize()
    this.grid.resize()
    this.reveal.resize()
    this.footer?.resize()
    this.lastSignature = ""
  }

  destroy() {
    if (this.destroyed) return
    this.destroyed = true
    this.offs.forEach((off) => off())
    this.offs = []
    this.fluid?.destroy()
    this.grid.destroy()
    this.reveal.destroy()
    this.footer?.destroy()
    this.gl.getExtension("WEBGL_lose_context")?.loseContext()
  }
}
