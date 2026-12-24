/**
 * Pengganti foto latar bagian distraction.
 *
 * Situs acuan menggambar foto orang yang di-blur kuat (sigma ~35px @1920, shade 0.41) ke canvas.
 * Di sini foto diganti gambar prosedural netral: gradien gelap + siluet abstrak (kepala & bahu)
 * yang di-blur, sehingga kesan visualnya mirip tanpa memakai foto asli.
 */
const PARAMS = { blur: 35.5, shade: 0.41, dpr: 0.5 }

export class DistractionPhoto {
  private canvas: HTMLCanvasElement
  private observer: ResizeObserver | null = null
  private io: IntersectionObserver | null = null
  private destroyed = false
  private lastSize = ""

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        this.io?.disconnect()
        this.io = null
        this.start()
      },
      { rootMargin: "100% 0px" },
    )
    this.io.observe(canvas)
  }

  private start() {
    if (this.destroyed) return
    const parent = this.canvas.parentElement
    if (!parent) return
    this.observer = new ResizeObserver(() => this.draw())
    this.observer.observe(parent)
    this.draw()
  }

  draw() {
    const parent = this.canvas.parentElement
    if (this.destroyed || !parent) return
    const w = parent.offsetWidth
    const h = parent.offsetHeight
    if (!w || !h) return
    const cw = Math.max(1, Math.round(w * PARAMS.dpr))
    const ch = Math.max(1, Math.round(h * PARAMS.dpr))
    const key = `${cw}x${ch}`
    if (key === this.lastSize) return
    this.lastSize = key
    this.canvas.width = cw
    this.canvas.height = ch
    const ctx = this.canvas.getContext("2d")
    if (!ctx) return

    // Skala blur mengikuti lebar layar seperti aslinya (sigma relatif 1920px).
    // sigma_css = blur * lebar / 1920; canvas digambar pada dpr 0.5. Bentuk prosedural lebih
    // tegas dari foto, jadi blur dinaikkan sedikit.
    const blur = ((PARAMS.blur * cw) / 1920) * 1.7

    // Latar: biru navy TiteCash, sisi kiri & bawah lebih gelap, kanan atas sedikit lebih terang.
    const bg = ctx.createLinearGradient(0, 0, cw, ch * 0.4)
    bg.addColorStop(0, "#1d3f78")
    bg.addColorStop(0.55, "#5f86c6")
    bg.addColorStop(1, "#9db8e3")
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, cw, ch)

    ctx.save()
    ctx.filter = `blur(${blur.toFixed(1)}px)`

    // Bentuk siluet berada sedikit di kiri tengah, seperti komposisi foto aslinya.
    const cx = cw * 0.465
    const minSide = Math.min(cw, ch * 1.6)

    // Bahu / badan.
    ctx.fillStyle = "#001027"
    ctx.beginPath()
    ctx.ellipse(cx + cw * 0.02, ch * 1.06, cw * 0.31, ch * 0.42, 0, 0, Math.PI * 2)
    ctx.fill()

    // Leher.
    ctx.fillStyle = "#021733"
    ctx.beginPath()
    ctx.ellipse(cx, ch * 0.64, minSide * 0.08, ch * 0.13, 0, 0, Math.PI * 2)
    ctx.fill()

    // Kepala (rambut gelap).
    ctx.fillStyle = "#000a1c"
    ctx.beginPath()
    ctx.ellipse(cx, ch * 0.37, minSide * 0.115, ch * 0.22, 0, 0, Math.PI * 2)
    ctx.fill()

    // Wajah: cahaya biru samar di tengah kepala.
    const face = ctx.createRadialGradient(cx, ch * 0.55, 0, cx, ch * 0.55, minSide * 0.1)
    face.addColorStop(0, "rgba(92, 128, 190, 0.85)")
    face.addColorStop(1, "rgba(40, 70, 130, 0)")
    ctx.fillStyle = face
    ctx.beginPath()
    ctx.ellipse(cx, ch * 0.55, minSide * 0.09, ch * 0.15, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // Shade global (uShade di aslinya).
    ctx.fillStyle = `rgba(0,10,30,${1 - PARAMS.shade})`
    ctx.fillRect(0, 0, cw, ch)

    // Dither halus supaya gradien tidak banding.
    const img = ctx.getImageData(0, 0, cw, ch)
    const d = img.data
    for (let i = 0; i < d.length; i += 4) {
      const n = (Math.random() - 0.5) * 2
      d[i] += n
      d[i + 1] += n
      d[i + 2] += n
    }
    ctx.putImageData(img, 0, 0)

    this.canvas.classList.add("is-ready")
  }

  destroy() {
    this.destroyed = true
    this.io?.disconnect()
    this.observer?.disconnect()
  }
}
