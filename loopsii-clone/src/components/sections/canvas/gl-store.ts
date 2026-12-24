"use client"

import { app } from "@/lib/app"
import type { GLWorld } from "./gl/world"

/**
 * Akses bersama ke canvas WebGL global, meniru `app.gl.world` di situs acuan.
 *
 * Bagian lain bisa memakai:
 *   onGLWorld((world) => { world.grid.band(top, bottom); world.reveal.progress ... })
 * atau `getGLWorld()`. Objek yang sama juga dipasang di `app.gl.world` (runtime) dan event
 * `"gl-ready"` dipicu di `app` saat world siap.
 */
type Listener = (world: GLWorld) => void

let current: GLWorld | null = null
const listeners = new Set<Listener>()

export function getGLWorld() {
  return current
}

/** Panggil `fn` saat world siap (langsung bila sudah ada). Mengembalikan fungsi unsubscribe. */
export function onGLWorld(fn: Listener) {
  if (current) fn(current)
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

export function setGLWorld(world: GLWorld | null) {
  current = world
  ;(app as unknown as { gl?: { world: GLWorld | null } }).gl = { world }
  if (world) {
    listeners.forEach((fn) => fn(world))
    app.trigger("gl-ready", world)
  }
}
