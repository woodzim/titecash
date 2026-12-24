/**
 * Sumber gambar prosedural pengganti video footer situs acuan (video asli berisi orang dan tidak dipakai).
 *
 * Menggambar dua figur abstrak yang duduk di kursi kantor dan bergerak (memutar kursi, mengetik,
 * meregangkan tangan) ke canvas 2D dengan tata letak yang sama seperti video "dual" acuan:
 * 4 panel berjajar [warna A | kedalaman A | warna B | kedalaman B]. Shader footer membaca warna
 * (luma -> glyph hijau / warna kulit) dan kedalaman (siluet), sehingga hasilnya tetap berupa figur piksel.
 */

const PANE_W = 160
const PANE_H = 256

type Pt = { x: number; y: number }

interface Palette {
  shirt: string
  pants: string
  skin: string
  hair: string
  shoes: string
  chair: string
}

interface FigureSpec {
  facing: 1 | -1
  phase: number
  palette: Palette
}

const FIGURES: FigureSpec[] = [
  {
    facing: 1,
    phase: 0,
    palette: {
      shirt: "#3b4a5c",
      pants: "#23262f",
      skin: "#f3c6a5",
      hair: "#2a1d17",
      shoes: "#efe4da",
      chair: "#2c2c2e",
    },
  },
  {
    facing: -1,
    phase: 2.7,
    palette: {
      shirt: "#f4d4be",
      pants: "#2f3440",
      skin: "#f1c4a2",
      hair: "#3b2a20",
      shoes: "#2a2a2a",
      chair: "#303033",
    },
  },
]

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(Math.max((x - e0) / (e1 - e0), 0), 1)
  return t * t * (3 - 2 * t)
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const polar = (o: Pt, len: number, ang: number): Pt => ({
  x: o.x + Math.cos(ang) * len,
  y: o.y + Math.sin(ang) * len,
})

/** Tampilan satu bagian: warna untuk panel warna, nilai 0..1 untuk panel kedalaman. */
type Paint = (color: string, depth: number) => void

export class FigureSource {
  readonly canvas: HTMLCanvasElement
  readonly width = PANE_W * 4
  readonly height = PANE_H
  private ctx: CanvasRenderingContext2D
  private lastDraw = -1
  private blurSupported: boolean

  constructor() {
    this.canvas = document.createElement("canvas")
    this.canvas.width = this.width
    this.canvas.height = this.height
    this.ctx = this.canvas.getContext("2d")!
    this.blurSupported = "filter" in this.ctx
    this.draw(0)
  }

  /** Gambar ulang bila sudah lewat ~1/24 detik. Mengembalikan true bila gambar berubah. */
  update(seconds: number) {
    if (this.lastDraw >= 0 && seconds - this.lastDraw < 1 / 24) return false
    this.draw(seconds)
    return true
  }

  private draw(t: number) {
    this.lastDraw = t
    const ctx = this.ctx
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.filter = "none"
    ctx.fillStyle = "#000"
    ctx.fillRect(0, 0, this.width, this.height)

    FIGURES.forEach((fig, i) => {
      const colorX = i * PANE_W * 2
      const depthX = colorX + PANE_W
      // Panel warna: latar gelap (di luar siluet kedalamannya 0, jadi tidak terpakai).
      ctx.save()
      ctx.beginPath()
      ctx.rect(colorX, 0, PANE_W, PANE_H)
      ctx.clip()
      ctx.fillStyle = "#111111"
      ctx.fillRect(colorX, 0, PANE_W, PANE_H)
      this.figure(ctx, colorX, fig, t, (color) => {
        ctx.fillStyle = color
        ctx.strokeStyle = color
      })
      ctx.restore()

      // Panel kedalaman: siluet abu-abu (lebih terang = lebih dekat), tepi dihaluskan.
      ctx.save()
      ctx.beginPath()
      ctx.rect(depthX, 0, PANE_W, PANE_H)
      ctx.clip()
      if (this.blurSupported) ctx.filter = "blur(1.6px)"
      this.figure(ctx, depthX, fig, t, (_color, depth) => {
        const v = Math.round(Math.min(Math.max(depth, 0), 1) * 255)
        const c = `rgb(${v},${v},${v})`
        ctx.fillStyle = c
        ctx.strokeStyle = c
      })
      ctx.restore()
    })
  }

  private figure(ctx: CanvasRenderingContext2D, x0: number, fig: FigureSpec, time: number, paint: Paint) {
    const p = fig.palette
    const t = time + fig.phase

    // Putaran kursi: lebar dipipihkan seperti berputar, sesekali berbalik arah.
    const swivel = Math.sin(t * 0.33) * 0.95 + Math.sin(t * 0.13) * 0.35
    const squash = Math.max(Math.abs(Math.cos(swivel)), 0.42)
    const facing = fig.facing * (Math.cos(swivel * 0.5 + Math.sin(t * 0.07) * 1.9) < -0.2 ? -1 : 1)

    // Siklus gerak tangan: mengetik -> tangan ke dagu -> meregang ke atas.
    const cycle = (t * 0.11) % 1
    const chin = smooth(0.42, 0.5, cycle) * (1 - smooth(0.62, 0.7, cycle))
    const stretch = smooth(0.72, 0.8, cycle) * (1 - smooth(0.92, 0.99, cycle))
    const typing = 1 - Math.max(chin, stretch)

    const lean = Math.sin(t * 0.7) * 0.05 - stretch * 0.08 + chin * 0.06
    const bob = Math.sin(t * 1.3) * 1.2

    // Figur mengisi hampir seluruh tinggi panel (diskalakan dari dasar roda).
    const FIT = 1.18
    const BASE_Y = 248
    ctx.save()
    ctx.translate(x0 + PANE_W / 2, BASE_Y)
    ctx.scale(facing * squash * FIT, FIT)
    ctx.translate(-PANE_W / 2, -BASE_Y)
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    const limb = (a: Pt, b: Pt, w: number) => {
      ctx.lineWidth = w
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
    }
    const chain = (pts: Pt[], w: number) => {
      ctx.lineWidth = w
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
      ctx.stroke()
    }
    const disc = (c: Pt, rx: number, ry = rx) => {
      ctx.beginPath()
      ctx.ellipse(c.x, c.y, rx, ry, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    const rrect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath()
      ctx.roundRect(x, y, w, h, r)
      ctx.fill()
    }

    // --- Kursi (bagian belakang dulu) ---
    paint(p.chair, 0.36)
    // Kaki bintang belakang
    const hub: Pt = { x: 80, y: 226 }
    for (const [dx, dy] of [
      [-30, 8],
      [34, 7],
    ]) {
      limb(hub, { x: hub.x + dx, y: hub.y + dy }, 5)
      disc({ x: hub.x + dx, y: hub.y + dy + 4 }, 3.5)
    }

    const hip: Pt = { x: 62, y: 150 + bob * 0.3 }
    const shoulder = polar(hip, 66, -Math.PI / 2 + lean)

    paint(p.chair, 0.5)
    // Sandaran (di belakang punggung)
    ctx.save()
    ctx.translate(hip.x - 22, hip.y - 6)
    ctx.rotate(-0.1 + lean * 0.5)
    rrect(-8, -80, 22, 84, 9)
    ctx.restore()

    // Lengan & kaki jauh (lebih redup di kedalaman)
    const farKnee: Pt = { x: 108, y: 144 + Math.sin(t * 0.9) * 2 }
    const farAnkle: Pt = { x: 100 + Math.sin(t * 0.9) * 4, y: 212 }
    paint(p.pants, 0.62)
    chain([hip, farKnee, farAnkle], 18)
    paint(p.shoes, 0.6)
    disc({ x: farAnkle.x + 7, y: farAnkle.y + 6 }, 10, 5)

    const farElbow: Pt = { x: shoulder.x + 14, y: shoulder.y + 34 }
    const farHand: Pt = { x: shoulder.x + 40 + Math.sin(t * 9) * 1.5 * typing, y: shoulder.y + 34 }
    paint(p.shirt, 0.6)
    limb({ x: shoulder.x + 2, y: shoulder.y + 6 }, farElbow, 10)
    paint(p.skin, 0.6)
    limb(farElbow, farHand, 8)
    disc(farHand, 5)

    // Dudukan, tiang dan kaki bintang depan
    paint(p.chair, 0.6)
    rrect(36, hip.y + 4, 84, 16, 6)
    ctx.fillRect(76, hip.y + 18, 8, hub.y - hip.y - 18)
    for (const [dx, dy] of [
      [-52, 12],
      [0, 16],
      [50, 13],
    ]) {
      limb(hub, { x: hub.x + dx, y: hub.y + dy }, 5)
      disc({ x: hub.x + dx, y: hub.y + dy + 4 }, 4)
    }

    // --- Tubuh ---
    // Kaki dekat
    const kneeLift = Math.sin(t * 1.9) * 2.5
    const knee: Pt = { x: 114, y: 146 + kneeLift }
    const ankle: Pt = { x: 112 + Math.sin(t * 0.6) * 6, y: 216 }
    paint(p.pants, 0.86)
    chain([hip, knee, ankle], 21)
    paint(p.shoes, 0.84)
    disc({ x: ankle.x + 8, y: ankle.y + 7 }, 11, 5.5)

    // Torso
    paint(p.shirt, 0.88)
    ctx.save()
    ctx.translate(hip.x, hip.y)
    ctx.rotate(lean)
    rrect(-19, -70, 38, 76, 16)
    ctx.restore()

    // Kepala
    const neck = polar(shoulder, 10, -Math.PI / 2 + lean * 1.5)
    const nod = Math.sin(t * 0.9) * 0.08 + chin * 0.12
    const head = polar(neck, 14, -Math.PI / 2 + lean + nod)
    paint(p.skin, 0.9)
    limb(shoulder, neck, 11)
    disc({ x: head.x + 3, y: head.y }, 13, 15)
    paint(p.hair, 0.9)
    ctx.beginPath()
    ctx.ellipse(head.x - 1, head.y - 5, 13, 11, -0.3, Math.PI * 0.85, Math.PI * 2.05)
    ctx.fill()

    // Lengan dekat: gabungan pose mengetik / ke dagu / meregang
    const sh: Pt = { x: shoulder.x + 2, y: shoulder.y + 8 }
    const typeElbow: Pt = { x: sh.x + 12, y: sh.y + 36 }
    const typeHand: Pt = {
      x: sh.x + 42 + Math.sin(t * 11) * 2 * typing,
      y: sh.y + 32 + Math.abs(Math.sin(t * 7)) * 2 * typing,
    }
    const chinElbow: Pt = { x: sh.x + 26, y: sh.y + 28 }
    const chinHand: Pt = { x: head.x + 12, y: head.y + 12 }
    const upElbow: Pt = { x: sh.x + 10, y: sh.y - 30 }
    const upHand: Pt = { x: sh.x + 6 + Math.sin(t * 2) * 3, y: sh.y - 62 }
    const blend = (a: Pt, b: Pt, c: Pt): Pt => ({
      x: mix(mix(a.x, b.x, chin), c.x, stretch),
      y: mix(mix(a.y, b.y, chin), c.y, stretch),
    })
    const elbow = blend(typeElbow, chinElbow, upElbow)
    const hand = blend(typeHand, chinHand, upHand)
    paint(p.shirt, 0.92)
    limb(sh, elbow, 12)
    paint(p.skin, 0.94)
    limb(elbow, hand, 9)
    disc(hand, 5.5)

    ctx.restore()
  }
}
