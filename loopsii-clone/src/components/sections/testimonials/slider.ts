/** Lerp yang tidak bergantung frame rate. */
function damp(a: number, b: number, lambda: number, dt: number) {
  return a + (b - a) * (1 - Math.exp(-lambda * dt))
}

/** Sisa bagi yang dibungkus ke rentang (-len/2, len/2]. */
function wrap(v: number, len: number) {
  let n = v % len
  if (Math.abs(n) > len / 2) n = n > 0 ? n - len : n + len
  return n
}

type SliderOptions = {
  lerpFactor?: number
  onSlideChange?: (index: number, prev: number) => void
  onResize?: (slider: InfiniteSlider) => void
}

const CONFIG = {
  dragSensitivity: 0.005,
  lerpFactor: 0.3,
  snapStrength: 0.1,
  wheelMultiplier: 0.5,
  scrollSensitivity: 0.001,
}

/**
 * Slider horizontal tak berujung (port bagian "infinite + snap" dari slider situs acuan).
 * Posisi dalam satuan slide: `target` diubah oleh drag / wheel horizontal / tombol, `current`
 * mengejar `target` dengan lerp, lalu tiap slide digeser ke posisi terbungkusnya.
 * `parallaxValues[i]` = posisi slide i relatif ke tengah (0 = slide aktif).
 */
export class InfiniteSlider {
  config = { ...CONFIG }
  items: HTMLElement[]
  current = 0
  target = 0
  isDragging = false
  isVisible = false
  viewport = { itemWidth: 0, wrapperWidth: 0 }
  parallaxValues: number[] | null = null
  private dragStart = 0
  private dragStartTarget = 0
  private isTouching = false
  private touchStartX = 0
  private touchStartY = 0
  private scrollDirection: "horizontal" | "vertical" | undefined
  private running = true
  private last = 0
  private slide = 0
  private paused = false
  private observer: IntersectionObserver
  private resizeObserver: ResizeObserver
  private resizeTimeout: ReturnType<typeof setTimeout> | undefined
  private onSlideChange?: SliderOptions["onSlideChange"]
  private onResize?: SliderOptions["onResize"]
  private ac = new AbortController()

  constructor(
    private wrapper: HTMLElement,
    opts: SliderOptions = {},
  ) {
    if (opts.lerpFactor) this.config.lerpFactor = opts.lerpFactor
    this.onSlideChange = opts.onSlideChange
    this.onResize = opts.onResize
    this.items = [...wrapper.children] as HTMLElement[]
    this.measure()
    this.observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => (this.isVisible = e.isIntersecting)),
      { rootMargin: "50px", threshold: 0 },
    )
    this.observer.observe(wrapper)
    this.resizeObserver = new ResizeObserver(() => {
      clearTimeout(this.resizeTimeout)
      this.resizeTimeout = setTimeout(() => this.resize(), 10)
    })
    this.resizeObserver.observe(wrapper)
    this.bind()
    wrapper.style.cursor = "grab"
  }

  private measure() {
    const widths = this.items.map((el) => el.getBoundingClientRect().width)
    this.viewport = { itemWidth: widths[0] ?? 0, wrapperWidth: this.wrapper.clientWidth }
    queueMicrotask(() => this.onResize?.(this))
  }

  private bind() {
    const signal = this.ac.signal
    const w = this.wrapper
    w.addEventListener("mousedown", (e) => this.down(e.clientX), { signal })
    window.addEventListener("mousemove", (e) => this.move(e.clientX), { signal })
    window.addEventListener("mouseup", () => this.up(), { signal })
    w.addEventListener(
      "touchstart",
      (e) => {
        const t = e.touches[0]
        this.touchStartX = t.clientX
        this.touchStartY = t.clientY
        this.scrollDirection = undefined
        this.isTouching = true
        this.down(t.clientX)
      },
      { signal, passive: true },
    )
    window.addEventListener(
      "touchmove",
      (e) => {
        if (!this.isTouching || this.paused) return
        const t = e.touches[0]
        const dy = Math.abs(t.clientY - this.touchStartY)
        const dx = Math.abs(t.clientX - this.touchStartX)
        if (!this.scrollDirection && (dx > 5 || dy > 5)) this.scrollDirection = dx > dy ? "horizontal" : "vertical"
        if (this.scrollDirection === "horizontal") {
          e.preventDefault()
          this.move(t.clientX)
        } else if (this.scrollDirection === "vertical") this.isDragging = false
      },
      { signal, passive: false },
    )
    window.addEventListener(
      "touchend",
      () => {
        if (!this.isTouching) return
        this.isTouching = false
        this.scrollDirection = undefined
        this.up()
      },
      { signal },
    )
    // Wheel/trackpad horizontal menggeser slider (wheel vertikal tetap men-scroll halaman).
    w.addEventListener(
      "wheel",
      (e) => {
        if (this.isDragging || this.paused) return
        const dx = -e.deltaX * this.config.wheelMultiplier
        if (!dx) return
        this.target += dx * this.config.scrollSensitivity
      },
      { signal, passive: true },
    )
  }

  private down(x: number) {
    if (this.paused) return
    this.isDragging = true
    this.dragStart = x
    this.dragStartTarget = this.target
    this.wrapper.style.cursor = "grabbing"
  }

  private move(x: number) {
    if (!this.isDragging || this.paused) return
    this.target = this.dragStartTarget + (x - this.dragStart) * this.config.dragSensitivity
  }

  private up() {
    if (!this.isDragging) return
    this.isDragging = false
    this.wrapper.style.cursor = "grab"
    this.target = Math.round(this.target)
  }

  update() {
    if (!this.isVisible || !this.running) return
    const now = performance.now()
    const dt = (now - this.last) / 1000
    this.last = now
    if (!this.isDragging) this.target += (Math.round(this.target) - this.target) * this.config.snapStrength
    this.current = damp(this.current, this.target, 1 / this.config.lerpFactor, dt)
    const len = this.items.length
    const index = ((Math.round(-this.current) % len) + len) % len
    this.setSlide(index)
    this.layout()
  }

  private layout() {
    const len = this.items.length
    const w = this.viewport.itemWidth
    this.parallaxValues = this.items.map((el, i) => {
      const pos = wrap(this.current + i, len)
      el.style.transform = `translateX(${(pos - i) * w}px)`
      return pos
    })
  }

  private setSlide(i: number) {
    if (i === this.slide) return
    const prev = this.slide
    this.slide = i
    this.onSlideChange?.(i, prev)
  }

  get currentSlide() {
    return this.slide
  }

  goToNext() {
    this.target = Math.round(this.target - 1)
  }

  goToPrev() {
    this.target = Math.round(this.target + 1)
  }

  init() {
    this.running = true
    this.last = performance.now()
  }

  resize() {
    this.measure()
    const running = this.running
    const visible = this.isVisible
    this.running = true
    this.isVisible = true
    this.update()
    this.running = running
    this.isVisible = visible
  }

  destroy() {
    this.ac.abort()
    clearTimeout(this.resizeTimeout)
    this.observer.disconnect()
    this.resizeObserver.disconnect()
    this.items.forEach((el) => (el.style.transform = ""))
    this.wrapper.style.cursor = ""
  }
}
