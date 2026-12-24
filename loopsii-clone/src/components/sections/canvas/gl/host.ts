import type { Camera, OGLRenderingContext, Renderer, Texture, Transform } from "ogl"

export interface Sizes {
  width: number
  height: number
  /** Perangkat sentuh tanpa hover (grid WebGL dimatikan, seperti situs acuan). */
  touch: boolean
  isMobile: boolean
}

export interface Clock {
  /** ms sejak GL dibuat */
  elapsed: number
  /** ms sejak frame sebelumnya (maks. 100) */
  delta: number
}

/** Data bersama yang dipakai semua lapisan di canvas global. */
export interface GLHost {
  renderer: Renderer
  gl: OGLRenderingContext
  scene: Transform
  camera: Camera
  sizes: Sizes
  time: Clock
  /** Tekstur kepadatan fluid (jejak mouse), atau null bila fluid tidak aktif. */
  fluidTexture: Texture | null
  /** Posisi scroll Lenis yang sedang dianimasikan (px). */
  scroll(): number
}
