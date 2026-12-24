import { Color, Mesh, Plane, Program, RenderTarget, Vec2 } from "ogl"
import type { GLHost } from "./host"
import {
  fluidAdvection,
  fluidClear,
  fluidCurl,
  fluidDivergence,
  fluidGradientSubtract,
  fluidPressure,
  fluidSplat,
  fluidVertex,
  fluidVorticity,
} from "./shaders"

const PARAMS = {
  simRes: 128,
  dyeRes: 256,
  iterations: 3,
  densityDissipation: 0.95,
  velocityDissipation: 0.95,
  pressureDissipation: 0.8,
  curlStrength: 14,
  radius: 0.35,
  splatForce: 950,
}

export interface Splat {
  x: number
  y: number
  dx: number
  dy: number
}

interface DoubleFBO {
  read: RenderTarget
  write: RenderTarget
  swap(): void
}

type Uniforms = Record<string, { value: unknown }>

/** Simulasi fluid kecil (stable fluids) untuk jejak mouse di grid dan footer. */
export class Fluid {
  splats: Splat[] = []
  lastInput = 0
  lastMouse = new Vec2(-1, -1)
  private idleMs = 2500
  private geometry: Plane
  private density!: DoubleFBO
  private velocity!: DoubleFBO
  private pressure!: DoubleFBO
  private curl!: RenderTarget
  private divergence!: RenderTarget
  private texelSize = new Vec2(1 / PARAMS.simRes, 1 / PARAMS.simRes)
  private passes: Mesh[] = []
  private clearPass!: Mesh
  private splatPass!: Mesh
  private advectionPass!: Mesh
  private divergencePass!: Mesh
  private curlPass!: Mesh
  private vorticityPass!: Mesh
  private pressurePass!: Mesh
  private gradientSubtractPass!: Mesh
  private white = new Color(1, 1, 1)

  constructor(private host: GLHost) {
    const gl = host.gl
    gl.getExtension("EXT_color_buffer_float")
    this.geometry = new Plane(gl, { width: 2, height: 2 })
    this.density = this.createDoubleFBO(PARAMS.dyeRes, gl.LINEAR)
    this.velocity = this.createDoubleFBO(PARAMS.simRes, gl.LINEAR)
    this.pressure = this.createDoubleFBO(PARAMS.simRes, gl.NEAREST)
    this.curl = this.createFBO(PARAMS.simRes, gl.NEAREST)
    this.divergence = this.createFBO(PARAMS.simRes, gl.NEAREST)
    this.createPasses()
    host.fluidTexture = this.density.read.texture
  }

  private createFBO(size: number, filter: number) {
    const gl = this.host.gl as WebGL2RenderingContext
    return new RenderTarget(this.host.gl, {
      width: size,
      height: size,
      type: gl.HALF_FLOAT,
      format: gl.RGBA,
      internalFormat: gl.RGBA16F,
      minFilter: filter,
      magFilter: filter,
      depth: false,
      stencil: false,
    })
  }

  private createDoubleFBO(size: number, filter: number): DoubleFBO {
    return {
      read: this.createFBO(size, filter),
      write: this.createFBO(size, filter),
      swap() {
        const t = this.read
        this.read = this.write
        this.write = t
      },
    }
  }

  private createPass(fragment: string, uniforms: Uniforms) {
    const program = new Program(this.host.gl, {
      vertex: fluidVertex,
      fragment,
      uniforms: { texelSize: { value: this.texelSize }, ...uniforms },
      depthTest: false,
      depthWrite: false,
    })
    const mesh = new Mesh(this.host.gl, { geometry: this.geometry, program, frustumCulled: false })
    this.passes.push(mesh)
    return mesh
  }

  private createPasses() {
    const { width, height } = this.host.sizes
    this.clearPass = this.createPass(fluidClear, {
      uTexture: { value: null },
      value: { value: PARAMS.pressureDissipation },
    })
    this.splatPass = this.createPass(fluidSplat, {
      uTarget: { value: null },
      aspectRatio: { value: width / height },
      color: { value: new Color() },
      point: { value: new Vec2() },
      radius: { value: PARAMS.radius / 100 },
    })
    this.advectionPass = this.createPass(fluidAdvection, {
      uVelocity: { value: null },
      uSource: { value: null },
      dt: { value: 0.016 },
      dissipation: { value: 1 },
    })
    this.divergencePass = this.createPass(fluidDivergence, { uVelocity: { value: null } })
    this.curlPass = this.createPass(fluidCurl, { uVelocity: { value: null } })
    this.vorticityPass = this.createPass(fluidVorticity, {
      uVelocity: { value: null },
      uCurl: { value: null },
      curl: { value: PARAMS.curlStrength },
      dt: { value: 0.016 },
    })
    this.pressurePass = this.createPass(fluidPressure, {
      uPressure: { value: null },
      uDivergence: { value: null },
    })
    this.gradientSubtractPass = this.createPass(fluidGradientSubtract, {
      uPressure: { value: null },
      uVelocity: { value: null },
    })
  }

  private u(mesh: Mesh) {
    return mesh.program.uniforms as Uniforms
  }

  private renderPass(mesh: Mesh, target: RenderTarget) {
    this.host.renderer.render({ scene: mesh, target, frustumCull: false, clear: false })
  }

  private splat({ x, y, dx, dy }: Splat) {
    const u = this.u(this.splatPass)
    u.uTarget.value = this.velocity.read.texture
    u.aspectRatio.value = this.host.sizes.width / this.host.sizes.height
    ;(u.point.value as Vec2).set(x, y)
    ;(u.color.value as Color).set(dx, dy, 1)
    this.renderPass(this.splatPass, this.velocity.write)
    this.velocity.swap()

    u.uTarget.value = this.density.read.texture
    ;(u.color.value as Color).copy(this.white)
    this.renderPass(this.splatPass, this.density.write)
    this.density.swap()
  }

  private simulate() {
    while (this.splats.length) this.splat(this.splats.pop()!)

    this.u(this.curlPass).uVelocity.value = this.velocity.read.texture
    this.renderPass(this.curlPass, this.curl)

    const vort = this.u(this.vorticityPass)
    vort.uVelocity.value = this.velocity.read.texture
    vort.uCurl.value = this.curl.texture
    this.renderPass(this.vorticityPass, this.velocity.write)
    this.velocity.swap()

    this.u(this.divergencePass).uVelocity.value = this.velocity.read.texture
    this.renderPass(this.divergencePass, this.divergence)

    const clear = this.u(this.clearPass)
    clear.uTexture.value = this.pressure.read.texture
    clear.value.value = PARAMS.pressureDissipation
    this.renderPass(this.clearPass, this.pressure.write)
    this.pressure.swap()

    const pressure = this.u(this.pressurePass)
    pressure.uDivergence.value = this.divergence.texture
    for (let i = 0; i < PARAMS.iterations; i++) {
      pressure.uPressure.value = this.pressure.read.texture
      this.renderPass(this.pressurePass, this.pressure.write)
      this.pressure.swap()
    }

    const grad = this.u(this.gradientSubtractPass)
    grad.uPressure.value = this.pressure.read.texture
    grad.uVelocity.value = this.velocity.read.texture
    this.renderPass(this.gradientSubtractPass, this.velocity.write)
    this.velocity.swap()

    const adv = this.u(this.advectionPass)
    adv.uVelocity.value = this.velocity.read.texture
    adv.uSource.value = this.velocity.read.texture
    adv.dissipation.value = PARAMS.velocityDissipation
    this.renderPass(this.advectionPass, this.velocity.write)
    this.velocity.swap()

    adv.uVelocity.value = this.velocity.read.texture
    adv.uSource.value = this.density.read.texture
    adv.dissipation.value = PARAMS.densityDissipation
    this.renderPass(this.advectionPass, this.density.write)
    this.density.swap()

    this.host.fluidTexture = this.density.read.texture
  }

  /** Jalankan satu langkah simulasi. Mengembalikan false bila diam (tidak perlu render ulang). */
  update() {
    if (this.host.time.elapsed - this.lastInput > this.idleMs && this.splats.length === 0) return false
    const dt = Math.min(this.host.time.delta * 0.001, 0.033)
    this.u(this.advectionPass).dt.value = dt
    this.u(this.vorticityPass).dt.value = dt
    this.simulate()
    return true
  }

  /** Paksa satu langkah (mis. saat warm-up). */
  kick() {
    this.lastInput = this.host.time.elapsed
    this.update()
  }

  onMouse(clientX: number, clientY: number) {
    const x = clientX / this.host.sizes.width
    const y = 1 - clientY / this.host.sizes.height
    if (this.lastMouse.x < 0) {
      this.lastMouse.set(x, y)
      return
    }
    const dx = (x - this.lastMouse.x) * PARAMS.splatForce
    const dy = (y - this.lastMouse.y) * PARAMS.splatForce
    this.lastMouse.set(x, y)
    if (dx !== 0 || dy !== 0) {
      this.splats.push({ x, y, dx, dy })
      this.lastInput = this.host.time.elapsed
    }
  }

  resize() {
    this.u(this.splatPass).aspectRatio.value = this.host.sizes.width / this.host.sizes.height
  }

  destroy() {
    const gl = this.host.gl
    for (const fbo of [this.density, this.velocity, this.pressure]) {
      for (const t of [fbo.read, fbo.write]) deleteTarget(gl, t)
    }
    deleteTarget(gl, this.curl)
    deleteTarget(gl, this.divergence)
    this.passes.forEach((p) => p.program.remove())
    this.geometry.remove()
    this.host.fluidTexture = null
  }
}

function deleteTarget(gl: WebGLRenderingContext, t: RenderTarget) {
  gl.deleteFramebuffer(t.buffer)
  t.textures.forEach((tex) => gl.deleteTexture(tex.texture))
}
