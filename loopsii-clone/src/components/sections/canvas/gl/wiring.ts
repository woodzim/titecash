import { gsap, ScrollTrigger } from "@/lib/gsap"
import type { GLWorld } from "./world"

/**
 * Halaman tanpa hero beranda: grid tidak ditampilkan penuh layar, hanya sebagai pita di elemen
 * `[data-grid-band]`. Dipanggil segera setelah canvas dibuat, sebelum halaman tampil.
 */
export function prepareGrid(world: GLWorld) {
  if (document.querySelector(".hero_bottom")) return
  world.grid.autoClip = false
  world.grid.mesh.visible = false
}

/**
 * Perilaku canvas yang dipicu dari bagian lain (hero/intro/distraction/app demo/folders/roadmap,
 * dan `[data-grid-band]` di halaman lain). Dipasang terpusat dengan membaca DOM, supaya grid &
 * latar sel tetap muncul di tempat yang sama tanpa mengubah komponen bagian lain.
 * Semua trigger memakai refreshPriority rendah agar dihitung setelah pin milik bagian lain.
 */
export function wireSections(world: GLWorld) {
  const triggers: ScrollTrigger[] = []
  const tweens: gsap.core.Tween[] = []
  const timers: ReturnType<typeof setTimeout>[] = []
  const { grid, reveal } = world
  const q = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)

  // Intro: grid berhenti ikut scroll begitu intro menyentuh atas layar.
  const intro = q(".intro")
  if (intro) {
    triggers.push(
      ScrollTrigger.create({
        trigger: intro,
        start: "top top",
        refreshPriority: -1,
        onEnter: () => (grid.scrollUpdateAllow = false),
        onLeaveBack: () => (grid.scrollUpdateAllow = true),
      }),
    )
  }

  // Distraction: grid diganti latar sel hijau.
  const distraction = q(".distraction")
  if (distraction) {
    triggers.push(
      ScrollTrigger.create({
        trigger: distraction,
        start: "top top",
        refreshPriority: -1,
        onEnter: () => {
          grid.mesh.visible = false
          reveal.mesh.visible = true
        },
        onLeaveBack: () => {
          grid.resetReveal()
          grid.mesh.visible = true
          reveal.mesh.visible = false
        },
      }),
    )
  }

  // App demo: sel hijau menghilang saat panggung app demo naik.
  const stage = q(".app-demo--pinned .app-demo_stage") ?? q(".app-demo_stage")
  if (stage) {
    const tween = gsap.fromTo(reveal.progress, { value: 0.15 }, { value: 0.8, ease: "none", paused: true })
    tweens.push(tween)
    const st = ScrollTrigger.create({
      trigger: stage,
      start: "top bottom",
      end: "top top",
      scrub: true,
      animation: tween,
      refreshPriority: -1,
      onEnterBack: () => (reveal.mesh.visible = true),
      onLeave: () => (reveal.mesh.visible = false),
    })
    triggers.push(st)
    const settle = () => {
      if (st.progress >= 1) reveal.mesh.visible = false
    }
    settle()
    timers.push(setTimeout(settle, 120))
  }

  // Pita grid: folders, dan pricing -> waitlist (diam selama roadmap di-pin).
  const active = new Set<ScrollTrigger>()
  const band = (from: Element, to: Element = from, hold: () => number = () => 0) => {
    const apply = (self: ScrollTrigger) => {
      if (self.isActive) {
        active.add(self)
        grid.band(from.getBoundingClientRect().top, to.getBoundingClientRect().bottom, hold())
      } else if (active.delete(self) && !active.size) {
        grid.unband()
      }
    }
    triggers.push(
      ScrollTrigger.create({
        trigger: from,
        start: "top bottom",
        endTrigger: to,
        end: "bottom top",
        refreshPriority: -1,
        onUpdate: apply,
        onToggle: apply,
        onRefresh: apply,
      }),
    )
  }
  const folders = q(".folders")
  if (folders) band(folders)
  document.querySelectorAll("[data-grid-band]").forEach((el) => band(el))
  const roadmap = q(".roadmap")
  if (roadmap) {
    const pinned = () => {
      const st = ScrollTrigger.getAll().find((t) => t.pin && roadmap.contains(t.pin))
      if (!st) return 0
      return gsap.utils.clamp(0, st.end - st.start, world.scroll() - st.start)
    }
    band(q(".pricing") ?? roadmap, q(".waitlist") ?? roadmap, pinned)
  }

  return () => {
    timers.forEach(clearTimeout)
    triggers.forEach((t) => t.kill())
    tweens.forEach((t) => t.kill())
    if (active.size) grid.unband()
  }
}
