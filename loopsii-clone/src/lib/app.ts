"use client"

import type Lenis from "lenis"

/**
 * Event bus kecil + state global situs, meniru objek `app` di situs acuan.
 *
 * Event:
 *  - "revealed": hero selesai muncul setelah loader (animasi lain boleh mulai)
 *  - "loaded":   loader selesai dan scroll aktif
 *  - "resize":   ukuran jendela berubah (sudah di-debounce)
 *  - "nav":      posisi nav berubah
 */
type Handler = (...args: unknown[]) => void

class App {
  lenis: Lenis | null = null
  loaded = false
  revealed = false
  reduceMotion = false
  private handlers = new Map<string, Set<Handler>>()

  on(event: string, fn: Handler) {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set())
    this.handlers.get(event)!.add(fn)
    return () => this.off(event, fn)
  }

  off(event: string, fn: Handler) {
    this.handlers.get(event)?.delete(fn)
  }

  trigger(event: string, ...args: unknown[]) {
    if (event === "loaded") this.loaded = true
    if (event === "revealed") this.revealed = true
    this.handlers.get(event)?.forEach((fn) => fn(...args))
  }

  /** Jalankan `fn` sekarang jika event sudah terjadi, atau tunggu sampai terjadi. */
  when(event: "loaded" | "revealed", fn: () => void) {
    if ((event === "loaded" && this.loaded) || (event === "revealed" && this.revealed)) {
      fn()
      return () => {}
    }
    const off = this.on(event, () => {
      off()
      fn()
    })
    return off
  }
}

export const app = new App()

/** Ukuran 1 unit spacing dalam px (sama seperti `spacing()` di situs acuan). */
export function spacingUnit() {
  return parseFloat(getComputedStyle(document.body).fontSize) / 16
}
