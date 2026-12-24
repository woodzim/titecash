import { Color, Mesh, Plane, Program, Vec2 } from "ogl"
import type { GLHost } from "./host"
import { planeVertex, revealFragment } from "./shaders"

const PARAMS = {
  cellSize: 160,
  progress: 0,
  edge: 0.5,
  jitter: 0.4,
  color: "#004aad",
  alpha: 1,
  directionX: -1,
  directionY: 1,
}

/**
 * Latar sel besar hijau (dipakai di bagian distraction -> app demo).
 * `uProgress` 0 = penuh, 1 = hilang. Default tersembunyi.
 */
export class Reveal {
  mesh: Mesh
  program: Program
  private geometry: Plane

  constructor(private host: GLHost) {
    const gl = host.gl
    this.program = new Program(gl, {
      vertex: planeVertex,
      fragment: revealFragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      cullFace: false,
      uniforms: {
        uResolution: { value: new Vec2(host.sizes.width, host.sizes.height) },
        uCellSize: { value: PARAMS.cellSize },
        uProgress: { value: PARAMS.progress },
        uEdge: { value: PARAMS.edge },
        uJitter: { value: PARAMS.jitter },
        uDirection: { value: new Vec2(PARAMS.directionX, PARAMS.directionY) },
        uColor: { value: new Color(PARAMS.color) },
        uAlpha: { value: PARAMS.alpha },
      },
    })
    this.geometry = new Plane(gl, { width: 1, height: 1 })
    this.mesh = new Mesh(gl, {
      geometry: this.geometry,
      program: this.program,
      frustumCulled: false,
      renderOrder: 10,
    })
    this.mesh.scale.set(host.sizes.width, host.sizes.height, 1)
    this.mesh.setParent(host.scene)
    this.mesh.visible = false
  }

  /** Objek uniform progres (bisa di-tween GSAP: `{ value }`). */
  get progress() {
    return this.program.uniforms.uProgress as { value: number }
  }

  setProgress(v: number) {
    this.progress.value = v
  }

  signature() {
    return `${this.mesh.visible},${this.progress.value}`
  }

  resize() {
    const { width, height } = this.host.sizes
    this.mesh.scale.set(width, height, 1)
    ;(this.program.uniforms.uResolution.value as Vec2).set(width, height)
  }

  destroy() {
    this.mesh.setParent(null)
    this.geometry.remove()
    this.program.remove()
  }
}
