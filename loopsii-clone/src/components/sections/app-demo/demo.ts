import { gsap } from "@/lib/gsap"

/**
 * Pengendali mockup aplikasi di bagian app-demo (data-module="AppDemoMount").
 *
 * Mockup aplikasi TiteCash. Tampilan tiap ruang (Beranda, Pengajuan, Tinjau cepat, Approval,
 * Kas Kecil, Payroll, Dokumen, …) disimpan sebagai snapshot markup statis (`snapshots.json`),
 * lalu perilakunya ditulis ulang di sini:
 *  - animasi masuk saat pertama kali terlihat (plates, frame, sidebar, kartu, kata judul, titik aktivitas)
 *  - notifikasi "Pengajuan baru masuk" yang meluncur masuk
 *  - tur terpandu 9 langkah (+ langkah akhir) dengan popover berpanah, Lanjut/Kembali/Tutup/Jelajahi;
 *    klik pada elemen target juga memajukan tur
 *  - navigasi sidebar/breadcrumb/tab pengajuan/panel tinjau antar snapshot
 *  - timer "Catat transaksi" (mulai/selesai) yang benar-benar berjalan
 *  - kemiringan 3D halus mengikuti kursor (saat kursor di luar kanvas)
 */

type Snapshots = { notice: string; snaps: Record<string, string> }
type Rect = { left: number; top: number; right: number; bottom: number }
type Side = "left" | "right" | "top" | "bottom"
type Point = "left" | "right" | "up" | "down"

/** Alias snapshot yang identik (dihapus dari data agar ukurannya kecil). */
const ALIAS: Record<string, string> = {
  t7: "room-tasks",
  t8: "room-projects",
  t10: "room-documents",
  "room-home": "t1",
  "meeting-summary": "t2",
}

interface Step {
  title: string
  text: string
  sides?: Side[]
  reach?: number
  final?: boolean
  finish?: string
  snap: string
  target?: (canvas: HTMLElement, root: HTMLElement) => HTMLElement | null
  rect?: (el: HTMLElement) => Rect
}

const q = (root: ParentNode, sel: string) => root.querySelector<HTMLElement>(sel)

/** Area panel "Tinjau cepat" selebar panel, setinggi elemen target. */
const askRect = (el: HTMLElement): Rect => {
  const group = (el.closest('[role="group"][aria-label="Tinjau cepat"]') ?? el).getBoundingClientRect()
  const r = el.getBoundingClientRect()
  return { left: group.left, right: group.right, top: r.top, bottom: r.bottom }
}

const STEPS: Record<number, Step> = {
  1: {
    title: "Pengajuan baru siap ditinjau",
    text: "Nota dan rincian biaya sudah terkumpul. Buka dengan Tinjau.",
    sides: ["bottom", "left"],
    snap: "t1",
    target: (_c, root) => {
      const notice = q(root, ".mrc")
      return notice?.classList.contains("is-settled") ? q(notice, '[data-track="demo-mac-review"]') : null
    },
    rect: (el) => {
      const card = (el.closest(".mnc-card") ?? el).getBoundingClientRect()
      const r = el.getBoundingClientRect()
      const mid = (r.top + r.bottom) / 2
      return { left: card.left, right: card.right, top: 2 * mid - card.bottom, bottom: card.bottom }
    },
  },
  2: {
    title: "Semua rincian di satu tempat",
    text: "Ringkasan, catatan, dan rincian biaya langsung dari pengajuan.",
    sides: ["right"],
    snap: "t2",
    target: (c) => q(c, '[data-track="demo-meeting-tab-summary"]')?.parentElement ?? null,
    rect: (el) => {
      const r = el.getBoundingClientRect()
      const next = el.nextElementSibling
      const p = next?.querySelector("p")?.getBoundingClientRect()
      return { left: r.left, top: r.top, right: next?.getBoundingClientRect().right ?? r.right, bottom: p?.bottom ?? r.bottom }
    },
  },
  3: {
    title: "Tinjau cepat",
    text: "Periksa pengajuan tanpa pindah halaman. Buka panelnya di sini.",
    sides: ["left", "top"],
    reach: 132,
    snap: "t3",
    target: (c) => q(c, '[data-track="demo-ask-launcher"]'),
  },
  4: {
    title: "Cek kelengkapan nota",
    text: "Pilih Cek kelengkapan nota, dan TiteCash memilah item yang siap diajukan.",
    sides: ["left"],
    snap: "t4",
    rect: askRect,
    target: (c) =>
      q(
        c,
        '[data-track="demo-ask-chip-what-are-the-action-items"], [data-track="demo-ask-followup-what-are-the-action-items"]',
      ),
  },
  5: {
    title: "Teruskan ke approval",
    text: "Pilih item yang lengkap, lalu teruskan dalam satu klik.",
    sides: ["left"],
    snap: "t5",
    rect: askRect,
    target: (c) => q(c, '[data-track="demo-ask-add-tasks"]'),
  },
  6: {
    title: "Approval berjenjang",
    text: "Buka Approval. Item tadi sudah menunggu persetujuan atasan.",
    sides: ["right"],
    snap: "t6",
    target: (c) => q(c, '[data-track="demo-sidebar-tasks"]'),
  },
  7: {
    title: "Kas kecil per cabang",
    text: "Semua kas kecil cabang dalam satu daftar, lengkap dengan status dan saldo.",
    sides: ["right"],
    snap: "t7",
    target: (c) => q(c, '[data-track="demo-sidebar-projects"]'),
  },
  8: {
    title: "Buka Cabang Samarinda",
    text: "Pengajuan, approval, dan saldo kas cabang ada di satu tempat.",
    sides: ["bottom", "top"],
    snap: "t8",
    target: (c) => q(c, '[data-track="demo-projects-row"][aria-label="Buka Kas Cabang Samarinda"]'),
  },
  9: {
    title: "Invoice dan laporan",
    text: "Invoice, jurnal, dan laporan tersimpan di Dokumen, per cabang. Buka di sini.",
    sides: ["right"],
    snap: "t9",
    target: (c) => q(c, '[data-track="demo-sidebar-documents"]'),
  },
  10: {
    title: "Sekarang, jelajahi sendiri",
    text: "Semua di jendela ini bisa diklik. Lihat-lihat, lalu coba untuk keuangan Anda.",
    final: true,
    finish: "Jelajahi",
    snap: "t10",
  },
}
const TOTAL = 9

/** Navigasi bebas: data-track → snapshot. */
const NAV: Record<string, string> = {
  "demo-sidebar-logo": "t1",
  "demo-sidebar-home": "t1",
  "demo-sidebar-activity": "room-activity",
  "demo-sidebar-tasks": "room-tasks",
  "demo-sidebar-projects": "room-projects",
  "demo-sidebar-clients": "room-clients",
  "demo-sidebar-recordings": "room-recordings",
  "demo-sidebar-documents": "room-documents",
  "demo-topbar-breadcrumb-meetings": "room-recordings",
  "demo-topbar-breadcrumb-projects": "room-projects",
  "demo-home-recording-open": "t2",
  "demo-home-recording-cover": "t2",
  "demo-project-recording-open": "t2",
  "demo-project-recording-cover": "t2",
  "demo-mac-review": "t2",
  "demo-meeting-tab-summary": "t2",
  "demo-meeting-tab-transcript": "meeting-transcript",
  "demo-meeting-tab-chapters": "meeting-chapters",
  "demo-projects-row": "t9",
}
const MEETING_SNAPS = new Set(["t2", "t3", "t4", "t5", "t6", "meeting-transcript", "meeting-chapters"])

const SIDEBAR = ["logo", "search", "home", "activity", "tasks", "projects", "clients", "recordings", "documents", "collapse", "account"]
  .map((s) => `[data-track="demo-sidebar-${s}"]`)
  .join(", ")

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
const pad = (n: number) => String(n).padStart(2, "0")
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), Math.max(min, max))

export class AppDemoController {
  private root: HTMLElement
  private zoom: HTMLElement
  private canvas: HTMLElement
  private host: HTMLElement
  private tourLayer: HTMLElement
  private noticeHost: HTMLElement
  private again: HTMLButtonElement
  private data: Snapshots | null = null
  private snap = ""
  private destroyed = false
  private entered = false
  private inView = false
  private visibleEnough = false
  private card: "hidden" | "shown" | "done" = "hidden"
  private notice: HTMLElement | null = null
  private tour = { running: false, step: 1, done: false, dismissed: false }
  private popover: HTMLElement | null = null
  private popKey = ""
  private trackUntil = 0
  private trackRaf = 0
  private settleId = 0
  private timer = { running: false, start: 0 }
  private timerId = 0
  private stopButton = ""
  private entryTl: gsap.core.Timeline | null = null
  private io: IntersectionObserver | null = null
  private mountIo: IntersectionObserver | null = null
  private ro: ResizeObserver | null = null
  private cleanups: (() => void)[] = []

  constructor(root: HTMLElement) {
    this.root = root
    this.zoom = root.querySelector<HTMLElement>(".adm-zoom")!
    this.canvas = root.querySelector<HTMLElement>(".adm-canvas")!
    this.host = root.querySelector<HTMLElement>(".adm-host")!
    this.tourLayer = root.querySelector<HTMLElement>(".tour")!
    this.noticeHost = root.querySelector<HTMLElement>(".adm-notice-host")!
    this.again = root.querySelector<HTMLButtonElement>(".tour-again")!

    // Muat data saat mendekati layar (rootMargin sama seperti aslinya: 1600px).
    this.mountIo = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        this.mountIo?.disconnect()
        this.mountIo = null
        void this.load()
      },
      { rootMargin: "1600px 0px" },
    )
    this.mountIo.observe(root)
  }

  private async load() {
    const mod = await import("./snapshots.json")
    if (this.destroyed) return
    this.data = ((mod as { default?: Snapshots }).default ?? mod) as Snapshots
    const m = this.html("home-timer").match(/<button[^>]*data-track="demo-topbar-timer-stop"[\s\S]*?<\/button>/)
    this.stopButton = m ? m[0] : ""
    this.mount()
  }

  private html(key: string) {
    const snaps = this.data!.snaps
    return snaps[key] ?? snaps[ALIAS[key]] ?? ""
  }

  private mount() {
    this.noticeHost.innerHTML = this.data!.notice
    this.notice = this.noticeHost.querySelector<HTMLElement>(".mrc")
    this.render("t1", false)

    if (reduced()) this.root.classList.remove("is-armed")
    else if (this.root.classList.contains("is-armed")) {
      const r = this.root.getBoundingClientRect()
      // Sudah terlihat saat dimuat: tidak perlu animasi masuk.
      if (!(r.bottom <= 0 || r.top >= window.innerHeight)) this.root.classList.remove("is-armed")
    }
    if (!this.root.classList.contains("is-armed")) this.onEntered()

    this.io = new IntersectionObserver(
      ([e]) => {
        this.visibleEnough = e.intersectionRatio >= 0.6
        this.inView = e.intersectionRatio >= 0.25
        this.root.classList.toggle("is-offscreen", !this.inView)
        if (this.root.classList.contains("is-armed") && e.isIntersecting) this.playEntry()
        this.maybeShowCard()
      },
      { threshold: [0, 0.25, 0.6, 1] },
    )
    this.io.observe(this.root)

    const onScroll = () => this.maybeShowCard()
    window.addEventListener("scroll", onScroll, { passive: true })
    this.cleanups.push(() => window.removeEventListener("scroll", onScroll))

    const onClick = (e: MouseEvent) => this.onClick(e)
    this.root.addEventListener("click", onClick)
    this.cleanups.push(() => this.root.removeEventListener("click", onClick))

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && this.popover) this.closeTour()
    }
    this.root.addEventListener("keydown", onKey)
    this.cleanups.push(() => this.root.removeEventListener("keydown", onKey))

    this.ro = new ResizeObserver(() => this.track(200))
    this.ro.observe(this.canvas)

    this.cleanups.push(this.setupTilt())
  }

  // ---------------------------------------------------------------- render

  private render(key: string, animate = true) {
    this.snap = key
    let html = this.html(key)
    if (this.timer.running) {
      if (key === "t1") html = this.html("home-timer")
      else if (this.stopButton)
        html = html.replace(/<button[^>]*data-track="demo-topbar-timer-start"[\s\S]*?<\/button>/, this.stopButton)
    }
    this.host.innerHTML = html
    // Posisi scroll tidak ikut tersimpan di snapshot: isi panel tinjau selalu digulir ke bawah
    // (hasil terbaru terlihat).
    this.host.querySelectorAll<HTMLElement>('[aria-label="Tinjau cepat"] *').forEach((el) => {
      if (el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY))
        el.scrollTop = el.scrollHeight
    })
    // Kalender aktivitas dibuka di jam kerja (sekitar 09:00), bukan tengah malam.
    if (key === "room-activity") {
      const label = [...this.host.querySelectorAll<HTMLElement>("span[style*='top']")].find((el) => el.textContent === "09:00")
      let box = label?.parentElement ?? null
      while (box && box !== this.host && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement
      if (label && box && box !== this.host) box.scrollTop = Math.max(0, label.offsetTop - 8)
    }
    this.tickTimer()
    if (animate && !reduced()) {
      const route = this.host.querySelector("[data-route]")
      const items = route ? [...route.children] : []
      if (items.length)
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out", stagger: 0.04, clearProps: "opacity,visibility,transform" },
        )
    }
    this.track()
  }

  // ---------------------------------------------------------------- entry

  private playEntry() {
    this.entryTl?.kill()
    const $ = (sel: string) => [...this.root.querySelectorAll<HTMLElement>(sel)]
    const tl = gsap.timeline()
    const add = (els: Element[], from: gsap.TweenVars, to: gsap.TweenVars, at: number) => {
      if (els.length) tl.fromTo(els, from, { clearProps: "opacity,visibility,transform", ...to }, at)
    }
    this.root.classList.remove("is-armed")
    this.canvas.style.pointerEvents = "none"
    add($(".adm-plate"), { autoAlpha: 0, scale: 0.92, y: 24 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.06 }, 0)
    add($(".adm-frame"), { autoAlpha: 0, y: 32, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }, 0.05)
    add($(SIDEBAR), { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, duration: 0.4, ease: "power2.out", stagger: 0.035 }, 0.3)
    add($('[data-adm-enter="bar"]'), { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.06 }, 0.35)
    add($('[data-adm-enter="word"]'), { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "power4.out", stagger: 0.04, clearProps: "transform" }, 0.4)
    add(
      $('[data-adm-enter="card"]').sort((a, b) => a.offsetTop - b.offsetTop || a.offsetLeft - b.offsetLeft),
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.08 },
      0.45,
    )
    add($('[data-adm-enter="recording"]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.06 }, 0.6)
    add($('[data-adm-enter="day"]').slice(0, 60), { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(1.7)", stagger: 0.006 }, 0.7)
    tl.call(
      () => {
        this.canvas.style.removeProperty("pointer-events")
        this.onEntered()
      },
      undefined,
      Math.max(0, tl.duration() - 0.6),
    )
    this.entryTl = tl
  }

  private onEntered() {
    if (this.entered) return
    this.entered = true
    this.maybeShowCard()
  }

  // ---------------------------------------------------------------- notice

  private maybeShowCard() {
    if (!this.entered || !this.visibleEnough || this.card !== "hidden" || this.snap !== "t1") return
    if (window.matchMedia("(max-width: 479px)").matches) return
    this.showCard()
    if (!this.tour.done && !this.tour.dismissed && !this.tour.running) this.startTour(1)
  }

  private showCard() {
    if (!this.notice) return
    this.card = "shown"
    this.notice.classList.add("is-shown")
    this.notice.classList.remove("is-settled")
    window.clearTimeout(this.settleId)
    this.settleId = window.setTimeout(() => {
      if (this.card === "shown") this.notice?.classList.add("is-settled")
      this.track(300)
    }, reduced() ? 0 : 520)
    this.track(900)
  }

  private hideCard() {
    if (!this.notice || this.card !== "shown") return
    this.card = "done"
    this.notice.classList.remove("is-shown", "is-settled")
    this.track()
  }

  // ---------------------------------------------------------------- tour

  private startTour(step: number) {
    this.tour.running = true
    this.tour.dismissed = false
    this.again.hidden = true
    this.goStep(step)
  }

  private goStep(step: number) {
    const def = STEPS[step]
    if (!def) return
    this.tour.step = step
    if (step === 1) {
      if (this.snap !== "t1") this.render("t1")
      if (this.card !== "shown") {
        this.card = "hidden"
        this.showCard()
      }
    } else {
      this.hideCard()
      if (this.snap !== def.snap) this.render(def.snap)
    }
    this.removePopover(false)
    this.track(700)
  }

  private closeTour() {
    this.tour.running = false
    this.tour.dismissed = true
    this.removePopover(true)
    this.showAgain("demo-tour-resume")
  }

  private finishTour() {
    this.tour.running = false
    this.tour.done = true
    this.removePopover(true)
    this.showAgain("demo-tour-again")
  }

  private showAgain(track: string) {
    this.again.dataset.track = track
    this.again.hidden = false
  }

  /** Hitung ulang posisi popover selama `ms` (target bisa sedang beranimasi). */
  private track(ms = 600) {
    this.trackUntil = Math.max(this.trackUntil, performance.now() + ms)
    if (this.trackRaf) return
    const loop = () => {
      this.trackRaf = 0
      this.updatePopover()
      if (performance.now() < this.trackUntil && !this.destroyed) this.trackRaf = requestAnimationFrame(loop)
    }
    this.trackRaf = requestAnimationFrame(loop)
  }

  private zoomFactor() {
    const w = this.canvas.offsetWidth
    return w ? this.canvas.getBoundingClientRect().width / w : 1
  }

  private updatePopover() {
    if (!this.tour.running || !this.data) return this.removePopover(true)
    const def = STEPS[this.tour.step]
    const W = this.canvas.offsetWidth
    const H = this.canvas.offsetHeight
    let el: HTMLElement | null = null
    let rect: Rect | null = null
    if (!def.final) {
      el = def.target?.(this.canvas, this.root) ?? null
      rect = el ? this.canvasRect(el, def) : null
      // Target belum siap (mis. notifikasi masih meluncur): sembunyikan popover dulu.
      if (!rect) return this.removePopover(false)
    }
    const tc = this.ensurePopover(this.tour.step)
    const h = tc.querySelector<HTMLElement>(".tc-card")!.offsetHeight || 168
    const pos = def.final
      ? { x: (W - 332) / 2, y: H - 24 - 12 - h, point: "down" as Point, caret: 166 }
      : this.place(rect!, def.sides ?? ["bottom"], h, W, H)

    if (pos.point) tc.dataset.point = pos.point
    tc.style.left = `${pos.x}px`
    tc.style.top = `${pos.y}px`
    const key = [pos.point, Math.round(pos.caret * 2), tc.clientWidth, tc.clientHeight].join()
    if (key === this.popKey) return
    this.popKey = key
    tc.querySelector<HTMLElement>(".tc-bg")!.style.clipPath = this.bgPath(pos.point, tc.clientWidth, tc.clientHeight, pos.caret)
  }

  private canvasRect(el: HTMLElement, def: Step): Rect | null {
    const r = def.rect ? def.rect(el) : el.getBoundingClientRect()
    const c = this.canvas.getBoundingClientRect()
    const z = this.zoomFactor()
    const o = {
      left: Math.max(0, (r.left - c.left) / z),
      top: Math.max(0, (r.top - c.top) / z),
      right: Math.min(this.canvas.offsetWidth, (r.right - c.left) / z),
      bottom: Math.min(this.canvas.offsetHeight, (r.bottom - c.top) / z),
    }
    if (def.reach) o.left = Math.min(o.left, o.right - def.reach)
    return o.right > o.left && o.bottom > o.top ? o : null
  }

  /** Pilih sisi pertama yang muat di dalam kanvas. */
  private place(e: Rect, sides: Side[], h: number, W: number, H: number) {
    const flip: Record<Side, Point> = { left: "right", right: "left", top: "down", bottom: "up" }
    const cx = (e.left + e.right) / 2
    const cy = (e.top + e.bottom) / 2
    const calc = (side: Side) => {
      const horiz = side === "left" || side === "right"
      const w = 332 + (horiz ? 12 : 0)
      const hh = h + (horiz ? 0 : 12)
      const x = side === "left" ? e.left - 6 - w : side === "right" ? e.right + 6 : cx - w / 2
      const y = side === "top" ? e.top - 6 - hh : side === "bottom" ? e.bottom + 6 : cy - hh / 2
      const room = horiz ? x >= 12 && x + w <= W - 12 : y >= 12 && y + hh <= H - 12
      const px = clamp(x, 12, W - 12 - w)
      const py = clamp(y, 12, H - 12 - hh)
      return {
        room,
        x: px,
        y: py,
        caret: horiz ? clamp(cy - py, 23, hh - 23) : clamp(cx - px, 23, w - 23),
        point: flip[side],
      }
    }
    for (const s of sides) {
      const r = calc(s)
      if (r.room) return r
    }
    return calc(sides[0])
  }

  /** Latar popover berbentuk balon dengan panah (clip-path). */
  private bgPath(point: Point | null, w: number, h: number, caret: number) {
    if (!w || !h) return "inset(50%)"
    const p = (x: number, y: number) => `${x} ${y}`
    const arc = "A14 14 0 0 1 "
    const o = point === "left" ? 12 : 0
    const s = point === "right" ? w - 12 : w
    const c = point === "up" ? 12 : 0
    const l = point === "down" ? h - 12 : h
    const d = [`M${p(o + 14, c)}`]
    if (point === "up") d.push(`L${p(caret - 9, c)}L${p(caret, c - 9)}L${p(caret + 9, c)}`)
    d.push(`L${p(s - 14, c)}${arc}${p(s, c + 14)}`)
    if (point === "right") d.push(`L${p(s, caret - 9)}L${p(s + 9, caret)}L${p(s, caret + 9)}`)
    d.push(`L${p(s, l - 14)}${arc}${p(s - 14, l)}`)
    if (point === "down") d.push(`L${p(caret + 9, l)}L${p(caret, l + 9)}L${p(caret - 9, l)}`)
    d.push(`L${p(o + 14, l)}${arc}${p(o, l - 14)}`)
    if (point === "left") d.push(`L${p(o, caret + 9)}L${p(o - 9, caret)}L${p(o, caret - 9)}`)
    d.push(`L${p(o, c + 14)}${arc}${p(o + 14, c)}Z`)
    return `path('${d.join("")}')`
  }

  private ensurePopover(step: number) {
    if (this.popover && this.popover.dataset.tourStep === String(step)) return this.popover
    this.removePopover(true)
    const def = STEPS[step]
    const tc = document.createElement("div")
    tc.className = "tc svelte-x21o2o"
    tc.dataset.tourStep = String(step)
    const label = def.final ? "" : `${step} dari ${TOTAL}`
    const back =
      step > 1
        ? `<button type="button" class="tc-btn tc-back svelte-x21o2o" data-track="demo-tour-back-${step}"><span>Kembali</span></button>`
        : "<span></span>"
    const nextTrack = def.final ? `demo-tour-finish-${step}` : `demo-tour-next-${step}`
    tc.innerHTML =
      `<span class="tc-bg svelte-x21o2o" aria-hidden="true"></span>` +
      `<div class="tc-card svelte-x21o2o" role="group" aria-label="Tur terpandu${label ? `, ${label}` : ""}">` +
      `<button type="button" class="tc-btn tc-close svelte-x21o2o" aria-label="Tutup tur" data-track="demo-tour-close-${step}">` +
      `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" class="svelte-x21o2o"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>` +
      `<div class="tc-text svelte-x21o2o">${label ? `<p class="tc-count svelte-x21o2o">${label}</p>` : ""}` +
      `<div class="tc-copy svelte-x21o2o"><p class="tc-title svelte-x21o2o">${def.title}</p><p class="tc-desc svelte-x21o2o">${def.text}</p></div></div>` +
      `<div class="tc-row svelte-x21o2o">${back}<div class="tc-actions svelte-x21o2o">` +
      `<button type="button" class="tc-btn tc-next svelte-x21o2o" data-track="${nextTrack}"><span>${def.final ? def.finish : "Lanjut"}</span></button>` +
      `</div></div></div>`
    this.tourLayer.appendChild(tc)
    this.popover = tc
    this.popKey = ""
    if (!reduced()) {
      gsap.fromTo([...tc.children], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power3.out" })
      gsap.fromTo(tc, { y: 4 }, { y: 0, duration: 0.3, ease: "power3.out", clearProps: "transform" })
    }
    return tc
  }

  private removePopover(fade: boolean) {
    const tc = this.popover
    if (!tc) return
    this.popover = null
    this.popKey = ""
    if (fade && !reduced()) gsap.to([...tc.children], { opacity: 0, duration: 0.15, ease: "none", onComplete: () => tc.remove() })
    else tc.remove()
  }

  // ---------------------------------------------------------------- clicks

  private onClick(e: MouseEvent) {
    const t = e.target as HTMLElement
    if (t.closest(".tour-again")) {
      this.tour.done = false
      this.startTour(1)
      return
    }
    const el = t.closest<HTMLElement>("[data-track]")
    if (!el || !this.root.contains(el)) return
    const track = el.dataset.track ?? ""

    // Kontrol popover tur.
    let m = track.match(/^demo-tour-(next|back|close|finish)-(\d+)$/)
    if (m) {
      const step = +m[2]
      if (m[1] === "next") this.goStep(step + 1)
      else if (m[1] === "back") this.goStep(Math.max(1, step - 1))
      else if (m[1] === "close") this.closeTour()
      else this.finishTour()
      return
    }

    // Klik pada target langkah tur yang aktif = maju satu langkah.
    if (this.tour.running) {
      const target = STEPS[this.tour.step].target?.(this.canvas, this.root)
      if (target && (target === el || target.contains(el))) {
        this.goStep(this.tour.step + 1)
        return
      }
    }

    if (track === "demo-mac-dismiss") {
      this.hideCard()
      if (this.tour.running && this.tour.step === 1) this.closeTour()
      return
    }

    m = track.match(/^demo-(topbar|home)-timer-(start|stop)$/)
    if (m) {
      this.setTimer(m[2] === "start")
      return
    }

    // Panel "Tinjau cepat" (di ruang pengajuan).
    if (MEETING_SNAPS.has(this.snap)) {
      if (track === "demo-ask-launcher") return this.navigate(this.snap === "t4" ? "t3" : "t4")
      if (track === "demo-ask-hide") return this.navigate("t3")
      if (track.startsWith("demo-ask-chip-") || track.startsWith("demo-ask-followup-")) return this.navigate("t5")
      if (track === "demo-ask-add-tasks") return this.navigate("t6")
      if (track === "demo-ask-dismiss-tasks") return this.navigate("t4")
    }

    if (track === "demo-projects-row" && !/Samarinda/.test(el.getAttribute("aria-label") ?? "")) return
    const next = NAV[track]
    if (next) this.navigate(next)
  }

  private navigate(key: string) {
    if (this.tour.running) this.closeTour()
    this.hideCard()
    if (key !== this.snap) this.render(key)
  }

  // ---------------------------------------------------------------- timer

  private setTimer(run: boolean) {
    if (run === this.timer.running) return
    this.timer.running = run
    this.timer.start = Date.now()
    window.clearInterval(this.timerId)
    if (run) this.timerId = window.setInterval(() => this.tickTimer(), 1000)
    this.render(this.snap, false)
  }

  private tickTimer() {
    if (!this.timer.running) return
    const s = Math.floor((Date.now() - this.timer.start) / 1000)
    const text = `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`
    this.host.querySelectorAll<HTMLElement>(".app\\:tabular-nums").forEach((el) => {
      if (/^\d\d:\d\d:\d\d$/.test(el.textContent ?? "")) el.textContent = text
    })
  }

  // ---------------------------------------------------------------- tilt

  private setupTilt() {
    if (reduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {}
    const rx = gsap.quickTo(this.zoom, "rotationX", { duration: 1.2, ease: "power3.out" })
    const ry = gsap.quickTo(this.zoom, "rotationY", { duration: 1.2, ease: "power3.out" })
    const small = window.matchMedia("(max-width: 479px)")
    const readTilt = () => parseFloat(getComputedStyle(this.root).getPropertyValue("--adm-tilt")) || 0
    let tilt = readTilt()
    let inside = false
    let focused = false
    const reset = () => {
      rx(0)
      ry(0)
    }
    const move = (e: MouseEvent) => {
      if (inside || focused || e.buttons || !this.entered || !this.inView || small.matches) return
      const r = this.root.getBoundingClientRect()
      const x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1)
      const y = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1)
      rx(y * -tilt)
      ry(x * tilt)
    }
    const enter = () => {
      inside = true
      reset()
    }
    const leave = () => (inside = false)
    const focusIn = (e: FocusEvent) => {
      if ((e.target as HTMLElement).matches?.(":focus-visible")) {
        focused = true
        reset()
      }
    }
    const focusOut = (e: FocusEvent) => {
      if (!this.canvas.contains(e.relatedTarget as Node)) focused = false
    }
    const tune = () => (tilt = readTilt())
    this.canvas.addEventListener("pointerenter", enter)
    this.canvas.addEventListener("pointerleave", leave)
    this.canvas.addEventListener("focusin", focusIn)
    this.canvas.addEventListener("focusout", focusOut)
    window.addEventListener("mousemove", move, { passive: true })
    window.addEventListener("resize", tune)
    return () => {
      this.canvas.removeEventListener("pointerenter", enter)
      this.canvas.removeEventListener("pointerleave", leave)
      this.canvas.removeEventListener("focusin", focusIn)
      this.canvas.removeEventListener("focusout", focusOut)
      window.removeEventListener("mousemove", move)
      window.removeEventListener("resize", tune)
      gsap.killTweensOf(this.zoom)
      gsap.set(this.zoom, { clearProps: "transform" })
    }
  }

  destroy() {
    this.destroyed = true
    this.mountIo?.disconnect()
    this.io?.disconnect()
    this.ro?.disconnect()
    this.entryTl?.kill()
    cancelAnimationFrame(this.trackRaf)
    window.clearTimeout(this.settleId)
    window.clearInterval(this.timerId)
    this.cleanups.forEach((fn) => fn())
    this.cleanups = []
    this.removePopover(false)
    this.host.innerHTML = ""
    this.noticeHost.innerHTML = ""
    this.again.hidden = true
    this.root.classList.add("is-armed")
  }
}
