/**
 * Jam "Clock" di bagian waitlist: bentuk-bentuk warna-warni bertumpuk di dasar muka jam dan disapu
 * jarum detik yang berputar 11x lebih cepat, plus gaya "angin" dari gerak kursor.
 *
 * Situs acuan menjalankan simulasi ini di GPU (WebGPU/WebGL, satu fragment shader per langkah) dengan
 * simulasi fluida untuk kursor. Di sini logika shader yang sama ditulis ulang di CPU (84 partikel,
 * langkah tetap 1/240 detik) dan digambar dengan Canvas 2D. Fluida diganti grid kecepatan sederhana.
 */

const SHAPES = {
  square: "M0,0 H100 V100 H0 Z",
  scoopBr: "M0,0 H100 V50 C72.39,50 50,72.39 50,100 H0 Z",
  scoopBl: "M0,0 H100 V100 H50 C50,72.39 27.61,50 0,50 Z",
  scoopTr: "M0,0 H50 C50,27.61 72.39,50 100,50 V100 H0 Z",
  scoopTl: "M50,0 H100 V100 H0 V50 C27.61,50 50,27.61 50,0 Z",
  circle:
    "M50,0 C77.61,0 100,22.39 100,50 C100,77.61 77.61,100 50,100 C22.39,100 0,77.61 0,50 C0,22.39 22.39,0 50,0 Z",
  diamond: "M50,0 L100,50 L50,100 L0,50 Z",
  triTl: "M0,0 H100 L0,100 Z",
  triTr: "M0,0 H100 V100 Z",
  triBr: "M100,0 V100 H0 Z",
  triBl: "M0,0 V100 H100 Z",
  arch: "M0,100 V50 C0,22.39 22.39,0 50,0 C77.61,0 100,22.39 100,50 V100 Z",
  leaf: "M100,0 C44.77,0 0,44.77 0,100 C55.23,100 100,55.23 100,0 Z",
  quarter: "M0,0 H100 V44.7 C100,75.25 75.25,100 44.7,100 H0 Z",
} as const

type ShapeName = keyof typeof SHAPES
const SHAPE_NAMES = Object.keys(SHAPES) as ShapeName[]
const WEIGHTS: Partial<Record<ShapeName, number>> = { square: 8, circle: 2 }
const PALETTE = ["#d6e3f7", "#004aad", "#f3bd77", "#fdac58", "#a9c1ec", "#fec27f"]

const P = {
  timeScale: 11,
  count: 84,
  size: 0.07,
  sizeVariance: 0.1,
  drawScale: 1,
  gravity: 2000,
  wind: 0.3,
  sweep: 1.45,
  relax: 0.7,
  contactDamping: 6,
  contactFriction: 0.5,
  spin: 1.5,
  spinDrag: 3.2,
  spinContactDrag: 7,
  maxSpin: 11,
  sleep: 14,
  drag: 1.5,
  restitution: 0.24,
  friction: 0.23,
  maxSpeed: 1350,
  rim: 0.498,
  handWidth: 1,
  pushLimit: 150,
  fluidForce: 30,
  fluidFade: 0.95,
}

const HAND_LENGTH = { hour: 0.55, minute: 0.68, second: 0.86 }
type HandName = keyof typeof HAND_LENGTH
const STEP = 1 / 240
const MAX_STEPS = 8
const MAX_CANVAS = 1024
const FLUID_ACTIVE_MS = 2500
const GRID = 24

type Hand = { angle: number; omega: number; length: number }

export class ClockSim {
  private root: HTMLElement
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private handEls: Record<HandName, HTMLElement | null>
  private hands: Record<HandName, Hand>
  private paths = SHAPE_NAMES.map((name) => new Path2D(SHAPES[name]))
  private size = 0
  private dpr = 1
  private clockMs = Date.now()
  private simTime = 0
  private n = P.count
  // Status partikel (Float64Array: x, y, vx, vy, sudut, kecepatan sudut) + meta (bentuk, radius, warna).
  private x = new Float64Array(this.n)
  private y = new Float64Array(this.n)
  private vx = new Float64Array(this.n)
  private vy = new Float64Array(this.n)
  private ang = new Float64Array(this.n)
  private av = new Float64Array(this.n)
  private shape = new Uint8Array(this.n)
  private radius = new Float64Array(this.n)
  private color = new Uint8Array(this.n)
  // Grid kecepatan pengganti simulasi fluida (px/detik).
  private fu = new Float32Array(GRID * GRID)
  private fv = new Float32Array(GRID * GRID)
  private fluidInput = -Infinity
  private last: { x: number; y: number } | null = null

  constructor(root: HTMLElement) {
    this.root = root
    this.canvas = root.querySelector<HTMLCanvasElement>(".clock_canvas")!
    this.ctx = this.canvas.getContext("2d")!
    this.handEls = {
      hour: root.querySelector(".clock_hand--hour"),
      minute: root.querySelector(".clock_hand--minute"),
      second: root.querySelector(".clock_hand--second"),
    }
    this.hands = {
      hour: { angle: 0, omega: 0, length: HAND_LENGTH.hour },
      minute: { angle: 0, omega: 0, length: HAND_LENGTH.minute },
      second: { angle: 0, omega: 0, length: HAND_LENGTH.second },
    }
    this.updateHands()
    this.size = root.clientWidth || 460
    this.setCanvas()
    this.spawn()
    this.step(STEP)
    this.render()
  }

  private setCanvas() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 3, MAX_CANVAS / this.size)
    const px = Math.round(this.size * this.dpr)
    this.canvas.width = px
    this.canvas.height = px
  }

  private spawn() {
    const { n, size } = this
    const total = SHAPE_NAMES.reduce((sum, name) => sum + (WEIGHTS[name] ?? 1), 0)
    const pick = () => {
      let r = Math.random() * total
      for (let i = 0; i < SHAPE_NAMES.length; i++) {
        r -= WEIGHTS[SHAPE_NAMES[i]] ?? 1
        if (r < 0) return i
      }
      return SHAPE_NAMES.length - 1
    }
    const base = size * P.size * 0.5
    let maxR = 0
    for (let i = 0; i < n; i++) {
      this.shape[i] = pick()
      this.radius[i] = base * (1 + (Math.random() * 2 - 1) * P.sizeVariance)
      this.color[i] = i % PALETTE.length
      this.ang[i] = Math.random() * Math.PI * 2
      this.av[i] = 0
      this.vx[i] = 0
      this.vy[i] = 0
      maxR = Math.max(maxR, this.radius[i])
    }
    // Isi muka jam baris demi baris dari atas; gravitasi lalu menjatuhkan semuanya ke dasar.
    const c = size / 2
    const rim = size * P.rim
    const gap = maxR * 2.15
    let k = 0
    for (let row = rim * 0.1 + maxR; k < n && row < size; row += gap) {
      const shift = (Math.random() - 0.5) * gap * 0.5
      for (let col = maxR + shift; k < n && col < size; col += gap) {
        if (Math.hypot(col - c, row - c) > rim - this.radius[k]) continue
        this.x[k] = col + (Math.random() - 0.5) * gap * 0.2
        this.y[k] = row + (Math.random() - 0.5) * gap * 0.2
        k++
      }
    }
    for (; k < n; k++) {
      this.x[k] = c + (Math.random() - 0.5) * size * 0.5
      this.y[k] = size * 0.15 + Math.random() * size * 0.3
    }
  }

  private updateHands() {
    const t = new Date(this.clockMs)
    const s = t.getSeconds() + t.getMilliseconds() / 1000
    const m = t.getMinutes() + s / 60
    const h = (t.getHours() % 12) + m / 60
    const k = P.timeScale
    this.setHand("second", (s / 60) * Math.PI * 2, ((Math.PI * 2) / 60) * k)
    this.setHand("minute", (m / 60) * Math.PI * 2, ((Math.PI * 2) / 3600) * k)
    this.setHand("hour", (h / 12) * Math.PI * 2, ((Math.PI * 2) / 43200) * k)
  }

  private setHand(name: HandName, angle: number, omega: number) {
    const hand = this.hands[name]
    hand.angle = angle
    hand.omega = omega
    const el = this.handEls[name]
    if (el) el.style.transform = `translateX(-50%) rotate(${angle}rad)`
  }

  /** Masukan kursor (koordinat relatif terhadap jam, px). */
  pointer(px: number, py: number, now: number) {
    if (px < 0 || py < 0 || px > this.size || py > this.size) {
      this.last = null
      return
    }
    if (this.last) {
      // Splat gaussian ke grid kecepatan, kira-kira setara `fluidSplat` 2500 di situs acuan.
      const dx = (px - this.last.x) * 19.5
      const dy = (py - this.last.y) * 19.5
      const cell = this.size / GRID
      const sigma = this.size * 0.065
      const reach = Math.ceil((sigma * 2.5) / cell)
      const gx = Math.floor(px / cell)
      const gy = Math.floor(py / cell)
      for (let j = Math.max(0, gy - reach); j <= Math.min(GRID - 1, gy + reach); j++) {
        for (let i = Math.max(0, gx - reach); i <= Math.min(GRID - 1, gx + reach); i++) {
          const ox = (i + 0.5) * cell - px
          const oy = (j + 0.5) * cell - py
          const w = Math.exp(-(ox * ox + oy * oy) / (2 * sigma * sigma))
          this.fu[j * GRID + i] += dx * w
          this.fv[j * GRID + i] += dy * w
        }
      }
      this.fluidInput = now
    }
    this.last = { x: px, y: py }
  }

  private stepFluid(dt: number) {
    const fade = 1 / (1 + P.fluidFade * dt)
    // Difusi ringan supaya dorongan menyebar seperti fluida.
    const u = this.fu.slice()
    const v = this.fv.slice()
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const k = j * GRID + i
        const l = i > 0 ? k - 1 : k
        const r = i < GRID - 1 ? k + 1 : k
        const t = j > 0 ? k - GRID : k
        const b = j < GRID - 1 ? k + GRID : k
        this.fu[k] = (u[k] * 0.6 + (u[l] + u[r] + u[t] + u[b]) * 0.1) * fade
        this.fv[k] = (v[k] * 0.6 + (v[l] + v[r] + v[t] + v[b]) * 0.1) * fade
      }
    }
  }

  private sampleFluid(px: number, py: number): [number, number] {
    const cell = this.size / GRID
    const i = Math.min(GRID - 1, Math.max(0, Math.floor(px / cell)))
    const j = Math.min(GRID - 1, Math.max(0, Math.floor(py / cell)))
    return [this.fu[j * GRID + i], this.fv[j * GRID + i]]
  }

  /** Satu langkah simulasi; port langsung dari fragment shader situs acuan (gaya Jacobi). */
  private step(dt: number, fluid = false) {
    const { n, size } = this
    const c = size / 2
    const R = size * P.rim
    const second = this.hands.second
    const secLen = second.length * size * 0.5
    const ox = this.x.slice()
    const oy = this.y.slice()
    const ovx = this.vx.slice()
    const ovy = this.vy.slice()
    const dragV = Math.exp(-P.drag * dt)
    const dragA = Math.exp(-P.spinDrag * dt)
    const dh = [Math.sin(second.angle), -Math.cos(second.angle)]
    const th = [Math.cos(second.angle), Math.sin(second.angle)]

    for (let i = 0; i < n; i++) {
      const ri = Math.max(this.radius[i], 1e-3)
      let px = ox[i]
      let py = oy[i]
      let vx = ovx[i]
      let vy = ovy[i]
      let ang = this.ang[i]
      let av = this.av[i]

      const rx = px - c
      const ry = py - c
      const r = Math.max(Math.hypot(rx, ry), 1e-3)
      const phi = Math.atan2(rx, -ry)
      let ax = 0
      let ay = P.gravity

      // Angin searah jarum jam, paling kuat tepat di depan jarum detik.
      const wd = ((((phi - second.angle + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI
      const angular = 0.12 + 0.88 * Math.pow(1 - Math.abs(wd) / Math.PI, 3)
      const wind = 600 * P.wind * angular * Math.min(Math.max(r / R, 0.2), 1)
      ax += Math.cos(phi) * wind
      ay += Math.sin(phi) * wind

      if (fluid) {
        const [fx, fy] = this.sampleFluid(px, py)
        ax += fx * P.fluidForce
        ay += fy * P.fluidForce
      }

      vx = vx * dragV + ax * dt
      vy = vy * dragV + ay * dt
      av *= dragA

      // Jarum detik mendorong bentuk di depannya (handBand 0, jadi k = sweep).
      const w = P.handWidth + ri
      {
        const s = rx * dh[0] + ry * dh[1]
        if (s > 0 && s < secLen) {
          const qx = rx - s * dh[0]
          const qy = ry - s * dh[1]
          if (Math.hypot(qx, qy) < w) {
            const side = qx * th[0] + qy * th[1] >= 0 ? 1 : -1
            const u = second.omega * s
            const k = P.sweep
            if (side > 0) {
              const vt = vx * th[0] + vy * th[1]
              if (vt < u) {
                vx += th[0] * (u - vt) * k
                vy += th[1] * (u - vt) * k
                av += ((u - vt) * k * 0.5) / ri
              }
            }
            vx += th[0] * side * 7200 * dt * k
            vy += th[1] * side * 7200 * dt * k
          }
        }
      }

      const predX = px + vx * dt
      const predY = py + vy * dt
      let cx = 0
      let cy = 0
      let angAcc = 0
      let contacts = 0
      for (let j = 0; j < n; j++) {
        if (j === i) continue
        const dx = predX - ox[j]
        const dy = predY - oy[j]
        const rr = ri + this.radius[j]
        if (Math.abs(dx) >= rr || Math.abs(dy) >= rr) continue
        const d = Math.hypot(dx, dy)
        if (d >= rr || d <= 1e-4) continue
        const nx = dx / d
        const ny = dy / d
        cx += nx * (rr - d) * 0.5
        cy += ny * (rr - d) * 0.5
        const relx = vx - ovx[j]
        const rely = vy - ovy[j]
        const dot = relx * nx + rely * ny
        const tx = relx - nx * dot
        const ty = rely - ny * dot
        cx -= tx * dt * P.contactFriction * 0.5
        cy -= ty * dt * P.contactFriction * 0.5
        const slip = nx * ty - ny * tx
        angAcc += (-slip / ri) * P.spin
        contacts++
      }

      const inv = 1 / Math.max(dt, 1e-4)
      let pushX = cx * P.relax * inv
      let pushY = cy * P.relax * inv
      const pushSpeed = Math.hypot(pushX, pushY)
      if (pushSpeed > P.pushLimit) {
        pushX *= P.pushLimit / pushSpeed
        pushY *= P.pushLimit / pushSpeed
      }
      px = predX + cx * P.relax
      py = predY + cy * P.relax
      vx = (predX - ox[i]) * inv + pushX
      vy = (predY - oy[i]) * inv + pushY
      av += angAcc * dt
      if (contacts > 0) {
        const damp = Math.exp(-P.contactDamping * dt)
        vx *= damp
        vy *= damp
        av *= Math.exp(-P.spinContactDrag * dt)
        if (Math.hypot(vx, vy) < P.sleep) {
          vx = 0
          vy = 0
          av = 0
        }
      }
      ang += av * dt

      // Keluarkan bentuk dari badan jarum detik.
      {
        const qrx = px - c
        const qry = py - c
        const s = qrx * dh[0] + qry * dh[1]
        if (s > 0 && s < secLen) {
          const qx = qrx - s * dh[0]
          const qy = qry - s * dh[1]
          if (Math.hypot(qx, qy) < w) {
            const side = qx * th[0] + qy * th[1] >= 0 ? 1 : -1
            px = c + dh[0] * s + th[0] * side * w
            py = c + dh[1] * s + th[1] * side * w
          }
        }
      }

      // Pantulan di tepi muka jam.
      const lim = R - ri
      const ex = px - c
      const ey = py - c
      const r2 = Math.hypot(ex, ey)
      if (r2 > lim) {
        const hx = ex / Math.max(r2, 1e-5)
        const hy = ey / Math.max(r2, 1e-5)
        px = c + hx * lim
        py = c + hy * lim
        const vr = vx * hx + vy * hy
        if (vr > 0) {
          vx -= (1 + P.restitution) * vr * hx
          vy -= (1 + P.restitution) * vr * hy
        }
        const rad = vx * hx + vy * hy
        const radX = hx * rad
        const radY = hy * rad
        vx = radX + (vx - radX) * (1 - 0.5 * P.friction)
        vy = radY + (vy - radY) * (1 - 0.5 * P.friction)
        av = (vx * -hy + vy * hx) / ri
      }

      av = Math.min(Math.max(av, -P.maxSpin), P.maxSpin)
      const sp = Math.hypot(vx, vy)
      if (sp > P.maxSpeed) {
        vx = (vx / sp) * P.maxSpeed
        vy = (vy / sp) * P.maxSpeed
      }

      if (!Number.isFinite(px + py + vx + vy + ang + av)) {
        px = c + (Math.random() - 0.5) * size * 0.5
        py = size * 0.15 + Math.random() * size * 0.3
        vx = vy = av = ang = 0
      }

      this.x[i] = px
      this.y[i] = py
      this.vx[i] = vx
      this.vy[i] = vy
      this.ang[i] = ang
      this.av[i] = av
    }
  }

  /** Dipanggil tiap frame selama jam terlihat. `deltaMs` = selang frame. */
  update(deltaMs: number) {
    const dt = Math.min(deltaMs, 33) / 1000
    this.clockMs += dt * 1000 * P.timeScale
    this.updateHands()
    this.simTime = Math.min(this.simTime + dt, STEP * MAX_STEPS)
    const steps = Math.floor(this.simTime / STEP)
    this.simTime -= steps * STEP
    const fluid = performance.now() - this.fluidInput < FLUID_ACTIVE_MS
    if (fluid) this.stepFluid(dt)
    for (let s = 0; s < steps; s++) this.step(STEP, fluid)
    this.render()
  }

  private render() {
    const { ctx, dpr } = this
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    for (let i = 0; i < this.n; i++) {
      // Di atlas acuan bentuk mengisi 96% sel quad selebar 2 x radius.
      const scale = (this.radius[i] * P.drawScale * 1.92) / 100
      const cos = Math.cos(this.ang[i]) * scale * dpr
      const sin = Math.sin(this.ang[i]) * scale * dpr
      ctx.setTransform(cos, sin, -sin, cos, this.x[i] * dpr, this.y[i] * dpr)
      ctx.translate(-50, -50)
      ctx.fillStyle = PALETTE[this.color[i]]
      ctx.fill(this.paths[this.shape[i]])
    }
  }

  resize() {
    const next = this.root.clientWidth
    if (!next || Math.abs(next - this.size) < 2) return
    const k = next / this.size
    for (let i = 0; i < this.n; i++) {
      this.x[i] *= k
      this.y[i] *= k
      this.radius[i] *= k
    }
    this.size = next
    this.setCanvas()
    this.render()
  }
}
