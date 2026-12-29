"use client"

import { app } from "@/lib/app"
import { useEffect, useRef } from "react"
import { setGLWorld } from "./gl-store"
import { prepareGrid, wireSections } from "./gl/wiring"
import { GLWorld } from "./gl/world"
import { CanvasMarkup } from "./markup"

/** Canvas WebGL global (fixed, di belakang konten, tidak menangkap klik). */
export function Canvas() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const parent = ref.current
    if (!parent) return
    const canvas = document.createElement("canvas")
    canvas.className = "canvas w-full h-full block"
    canvas.style.pointerEvents = "none"
    parent.appendChild(canvas)

    let world: GLWorld | null = null
    try {
      world = new GLWorld(canvas, parent)
    } catch (err) {
      console.warn("[GL] WebGL tidak tersedia:", err)
    }
    if (!world) {
      canvas.remove()
      return
    }
    setGLWorld(world)
    prepareGrid(world)

    let unwire: (() => void) | null = null
    const offLoaded = app.when("loaded", () => {
      unwire = wireSections(world)
    })

    return () => {
      offLoaded()
      unwire?.()
      setGLWorld(null)
      world.destroy()
      canvas.remove()
    }
  }, [])

  return <CanvasMarkup ref={ref} />
}
