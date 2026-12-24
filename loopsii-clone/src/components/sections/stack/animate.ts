"use client"

import { app } from "@/lib/app"
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap"

/**
 * Animasi bagian stack ("Kenapa TiteCash"), ditulis ulang dari modul `stack` situs acuan:
 * judul + catatan, garis grid yang tergambar mengikuti scroll, kartu alat + penghitung
 * total biaya (juta rupiah) / login (scrub), rotasi nama alat alternatif, panah saat hover,
 * lingkaran modul "Kas Kecil" yang berputar, lalu kartu "TiteCash / Semua di atas".
 */

const LINK_STAGGER = 0.08
const ROTATE_EVERY = 1.5
const ORBIT_STEP = 1.2
const ORBIT_PAUSE = 2.4
const CLIP_HIDDEN = "inset(-20% 100% -20% 0%)"
const CLIP_SHOWN = "inset(-20% 0% -20% 0%)"

type Brand = [string, number]
type NodeEl = HTMLElement & { bx: number; by: number }

const isTouch = () => window.matchMedia("(hover: none), (pointer: coarse)").matches

/** Angka juta rupiah gaya Indonesia: 14 / 5,4 / 2,99. */
const jt = (v: number, min: number, max = min) =>
  v.toLocaleString("id-ID", { minimumFractionDigits: min, maximumFractionDigits: max })

export function initStack(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel)
  const qa = <T extends Element = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)]

  const cells = q(".stack_cells")
  if (!cells) return () => {}
  const cards = qa(".stack_app[data-app]")
  const touch = isTouch()
  const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches
  const wide = window.matchMedia("(min-width: 480px)")
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  let destroyed = false
  const cleanups: (() => void)[] = []

  // Simpan isi asli elemen teks yang ditukar, supaya node milik React bisa dikembalikan.
  const swapRoots = qa(".stack_swap").map((el) => [el, [...el.childNodes]] as const)
  cleanups.push(() => swapRoots.forEach(([el, nodes]) => el.replaceChildren(...nodes)))

  // ---------- links (panah "copy-paste" saat hover kartu) ----------
  let active: string | null = null
  const linkEls: Element[] = []
  const linksTl = gsap.timeline({
    paused: true,
    onReverseComplete: () => {
      gsap.set(linkEls, { autoAlpha: 0 })
    },
  })
  qa<SVGGElement>(".stack_link").forEach((link, i) => {
    const note = q(`.stack_link-note[data-link="${link.dataset.link}"]`)
    const [line, head] = link.querySelectorAll("path")
    const at = i * LINK_STAGGER
    linkEls.push(link)
    if (note) linkEls.push(note)
    linksTl.fromTo(line, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.6, ease: "power2.inOut" }, at)
    linksTl.fromTo(
      head,
      { autoAlpha: 0, drawSVG: "0%" },
      { autoAlpha: 1, drawSVG: "100%", duration: 0.2, ease: "power1.out" },
      at + 0.6,
    )
    if (note) {
      linksTl.fromTo(note, { clipPath: CLIP_HIDDEN }, { clipPath: CLIP_SHOWN, duration: 0.55, ease: "power2.inOut" }, at + 0.2)
    }
  })

  let hideCall: gsap.core.Tween | null = null
  const show = (id: string | undefined) => {
    hideCall?.kill()
    if (!wide.matches || !id) return
    cards.forEach((c) => c.classList.toggle("is-active", c.dataset.app === id))
    const was = !!active
    active = id
    if (!was) {
      gsap.set(linkEls, { autoAlpha: 1 })
      linksTl.timeScale(1).play()
    }
  }
  const hide = () => {
    if (!active) return
    active = null
    linksTl.timeScale(2.5).reverse()
    cards.forEach((c) => c.classList.remove("is-active"))
  }
  const onEnter = (e: Event) => show((e.currentTarget as HTMLElement).dataset.app)
  const onLeave = () => {
    hideCall?.kill()
    hideCall = gsap.delayedCall(0.12, hide)
  }
  const onTap = (e: Event) => (active ? hide() : show((e.currentTarget as HTMLElement).dataset.app))
  for (const card of cards) {
    if (hover) {
      card.addEventListener("mouseenter", onEnter)
      card.addEventListener("mouseleave", onLeave)
    } else card.addEventListener("click", onTap)
  }
  cleanups.push(() => {
    hideCall?.kill()
    linksTl.kill()
    for (const card of cards) {
      card.removeEventListener("mouseenter", onEnter)
      card.removeEventListener("mouseleave", onLeave)
      card.removeEventListener("click", onTap)
      card.classList.remove("is-active")
    }
    gsap.set(linkEls, { clearProps: "visibility,opacity" })
  })

  if (reduce) {
    gsap.set(qa("[data-plus]"), { autoAlpha: 1 })
    return () => {
      destroyed = true
      cleanups.forEach((fn) => fn())
    }
  }

  // ---------- head ----------
  const title = q(".stack_title")
  const note = q(".stack_note")
  let split: SplitText | null = null
  let headTl: gsap.core.Timeline | null = null
  let headScroll: ScrollTrigger | null = null
  const initHead = () => {
    if (!title || !note) return
    split = new SplitText(title, { type: "lines, words" })
    headTl = gsap
      .timeline({ paused: true })
      .fromTo(note, { clipPath: CLIP_HIDDEN }, { clipPath: CLIP_SHOWN, duration: 0.7, ease: "power2.inOut" }, 0)
    if (split.isSplit) {
      gsap.set(split.lines, { overflow: "hidden", paddingBottom: "0.1em", marginBottom: "-0.1em" })
      headTl.fromTo(split.words, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "power4", stagger: 0.04 }, 0.2)
    }
    const tl = headTl
    headScroll = ScrollTrigger.create({ trigger: title, start: "top 85%", once: true, onEnter: () => void tl.play() })
  }
  const killHead = () => {
    headScroll?.kill()
    headTl?.kill()
    split?.revert()
    if (note) gsap.set(note, { clearProps: "clipPath" })
    headScroll = headTl = split = null
  }

  // ---------- grid lines (scrub, satuan = px) ----------
  let linesTl: gsap.core.Timeline | null = null
  let linesScroll: ScrollTrigger | null = null
  const killLines = () => {
    linesScroll?.kill()
    linesTl?.kill()
    linesScroll = linesTl = null
  }
  const initLines = () => {
    killLines()
    if (touch) return
    const w = cells.offsetWidth
    const cell = w / (parseFloat(getComputedStyle(cells).getPropertyValue("--cols")) || 8)
    const mid = w / 2
    const lines = qa(".stack_vline, .stack_tail, .stack_hline").filter((el) => el.offsetParent)
    if (!lines.length) return
    const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } })
    lines.forEach((el) => {
      if (el.classList.contains("stack_hline")) {
        tl.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: cell }, el.offsetTop)
      } else {
        tl.fromTo(
          el,
          { scaleY: 0 },
          { scaleY: 1, duration: el.offsetHeight },
          el.offsetTop + (Math.abs(el.offsetLeft - mid) / mid) * cell,
        )
      }
    })
    linesTl = tl
    linesScroll = ScrollTrigger.create({
      trigger: cells,
      start: "top 90%",
      end: "+=" + tl.duration(),
      scrub: true,
      animation: tl,
    })
  }

  // ---------- kartu + penghitung ----------
  const totalEl = q("[data-total]")
  const loginsEl = q("[data-logins]")
  const loginForms = qa("[data-logins-label] [data-form]")
  const live = cards.map((c) => ({ value: "upNext" in c.dataset ? 0 : Number(c.dataset.price) }))
  const count = { cards: 0 }
  const shown: { total: number | null; logins: number | null } = { total: null, logins: null }
  let cardsTl: gsap.core.Timeline | null = null
  let cardsReady = 0
  const cardsShown = () => !cardsTl || cardsTl.time() >= cardsReady

  const renderCount = () => {
    const t = count.cards
    const total = Math.round(live.reduce((sum, item, i) => sum + item.value * gsap.utils.clamp(0, 1, t - i), 0) * 10) / 10
    const logins = Math.round(t)
    if (total !== shown.total && totalEl) {
      totalEl.textContent = jt(total, 0, 1)
      shown.total = total
    }
    if (logins !== shown.logins && loginsEl) {
      loginsEl.textContent = String(logins)
      loginForms.forEach((el) => (el.hidden = (el.dataset.form === "one") !== (logins === 1)))
      shown.logins = logins
    }
    if (active && !cardsShown()) hide()
  }

  let cardsScroll: ScrollTrigger | null = null
  const initCards = () => {
    const stats = qa(".stack_stat")
    const syncText = q(".stack_sync-text")
    const dots = qa(".stack_dot")
    const plus = qa("[data-plus]")
    const tl = gsap.timeline({ paused: true, onUpdate: renderCount })
    tl.fromTo(stats, { autoAlpha: 0, yPercent: 25 }, { autoAlpha: 1, yPercent: 0, duration: 0.5, ease: "power2.out" }, 0)
    cards.forEach((card, i) => {
      const at = 0.15 + i * 0.35
      tl.fromTo(
        card,
        { autoAlpha: 0, scale: 0.55, rotate: i % 2 ? 6 : -6 },
        { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.6, ease: "back.out(1.6)" },
        at,
      )
      tl.fromTo(
        count,
        { cards: i },
        { cards: i + 1, duration: 0.3, ease: "power1.out", immediateRender: false },
        at + 0.15,
      )
    })
    cardsReady = tl.duration()
    tl.fromTo(syncText, { autoAlpha: 0, yPercent: 25 }, { autoAlpha: 1, yPercent: 0, duration: 0.5, ease: "power2.out" }, ">-0.2")
    tl.fromTo(dots, { scale: 0 }, { scale: 1, duration: 0.3, stagger: 0.08, ease: "back.out(2)" }, "<0.1")
    tl.fromTo(plus, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, cardsReady)
    cardsTl = tl
    cardsScroll = ScrollTrigger.create(
      touch
        ? { trigger: cells, start: "top 75%", onEnter: () => void tl.play() }
        : { trigger: cells, start: "top 85%", end: "top 25%", scrub: true, animation: tl },
    )
    renderCount()
  }

  // ---------- rotasi brand ----------
  const pools: Brand[][] = cards.map((c) => {
    try {
      return JSON.parse(c.dataset.brands || "[]") as Brand[]
    } catch {
      return []
    }
  })
  const brandIndex = cards.map(() => 0)
  let rotateAt = 0
  let rotating = false
  let rotateCall: gsap.core.Tween | null = null
  const scheduleRotate = (delay: number) => {
    rotateCall?.kill()
    if (rotating) rotateCall = gsap.delayedCall(delay, rotate)
  }
  const swapText = (el: Element | null, text: string) => {
    const first = el?.firstElementChild as HTMLElement | null
    if (!el || !first || el.children.length > 1) return
    const next = first.cloneNode() as HTMLElement
    next.textContent = text
    el.append(next)
    gsap.set(next, { position: "absolute", left: 0, top: 0, yPercent: 110 })
    gsap
      .timeline({
        onComplete: () => {
          first.remove()
          gsap.set(next, { clearProps: "position,left,top,transform" })
        },
      })
      .to(first, { yPercent: -110, autoAlpha: 0, duration: 0.25, ease: "power2.in" }, 0)
      .to(next, { yPercent: 0, duration: 0.4, ease: "power3.out" }, 0.08)
  }
  function rotate() {
    if (!cardsShown()) {
      scheduleRotate(0.6)
      return
    }
    let i = rotateAt % cards.length
    if (cards[i].dataset.app === active) i = (i + 1) % cards.length
    rotateAt = i + 1
    const pool = pools[i]
    if (pool.length < 2) return scheduleRotate(ROTATE_EVERY)
    const next = (brandIndex[i] + 1) % pool.length
    const [name, price] = pool[next]
    const card = cards[i]
    brandIndex[i] = next
    swapText(card.querySelector(".stack_app-name"), name)
    swapText(card.querySelector(".stack_app-price"), `Rp${jt(price, 1)} jt/thn`)
    gsap.to(live[i], {
      value: "upNext" in card.dataset ? 0 : price,
      duration: 0.45,
      ease: "power2.inOut",
      onUpdate: renderCount,
    })
    scheduleRotate(ROTATE_EVERY)
  }
  const rotateObserver = new IntersectionObserver(
    ([entry]) => {
      rotating = entry.isIntersecting
      if (rotating) scheduleRotate(ROTATE_EVERY)
      else rotateCall?.kill()
    },
    { rootMargin: "10%" },
  )
  rotateObserver.observe(cells)

  // ---------- loop modul "Kas Kecil" ----------
  const loop = q(".stack_loop")
  const ring = loop?.querySelector<SVGElement>(".stack_ring") ?? null
  const nodes = loop ? ([...loop.querySelectorAll(".stack_node")] as NodeEl[]) : []
  const pills = nodes.map((n) => n.firstElementChild as HTMLElement)
  let loopTl: gsap.core.Timeline | null = null
  let loopScroll: ScrollTrigger | null = null
  let orbit: gsap.core.Timeline | null = null
  let orbitObserver: IntersectionObserver | null = null
  const angle = { value: 0 }
  let setRing: ((v: number) => void) | null = null
  let setters: [(v: number) => void, (v: number) => void][] = []

  const measureNodes = () => {
    for (const n of nodes) {
      const cs = getComputedStyle(n)
      n.bx = parseFloat(cs.left)
      n.by = parseFloat(cs.top)
    }
  }
  const renderOrbit = () => {
    const rad = (angle.value * Math.PI) / 180
    const c = Math.cos(rad)
    const s = Math.sin(rad)
    setRing?.(angle.value)
    nodes.forEach((n, i) => {
      const [sx, sy] = setters[i]
      sx(n.bx * c - n.by * s - n.bx)
      sy(n.bx * s + n.by * c - n.by)
    })
  }
  const startOrbit = () => {
    loopScroll?.kill()
    if (orbit || !ring) return
    setRing = gsap.quickSetter(ring, "rotate", "deg") as (v: number) => void
    setters = pills.map((p) => [
      gsap.quickSetter(p, "x", "px") as (v: number) => void,
      gsap.quickSetter(p, "y", "px") as (v: number) => void,
    ])
    orbit = gsap.timeline({ repeat: -1 })
    for (let i = 1; i <= 6; i++) {
      orbit.to(angle, { value: i * 60, duration: ORBIT_STEP, ease: "power3.inOut", onUpdate: renderOrbit }, `+=${ORBIT_PAUSE}`)
    }
    const o = orbit
    orbitObserver = new IntersectionObserver(([e]) => (e.isIntersecting ? o.resume() : o.pause()), { rootMargin: "10%" })
    orbitObserver.observe(ring)
  }
  const initLoop = () => {
    if (!loop || !ring) return
    const loopMark = loop.querySelector<SVGSVGElement>(".stack_mark")
    const hub = loop.querySelector(".stack_hub .stack_pill")
    measureNodes()
    const tl = gsap.timeline({ paused: true, onComplete: startOrbit })
    tl.fromTo(ring, { autoAlpha: 0, scale: 0.15, rotate: -120 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.6, ease: "expo.out" }, 0)
    for (const side of qa(".stack_side")) {
      const [a, b] = side.querySelectorAll(".stack_line-in")
      tl.fromTo(a, { yPercent: 115 }, { yPercent: 0, duration: 1.2, ease: "expo.out" }, 0.1)
      tl.fromTo(b, { yPercent: -115 }, { yPercent: 0, duration: 1.2, ease: "expo.out" }, 0.1)
    }
    // Ikon TiteCash muncul memutar di tengah (pengganti Lottie logo acuan).
    if (loopMark) {
      tl.fromTo(
        loopMark,
        { autoAlpha: 0, scale: 0.35, rotate: -60, transformOrigin: "50% 50%" },
        { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.2, ease: "back.out(1.5)" },
        0.25,
      )
    }
    if (hub) tl.fromTo(hub, { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.5)
    nodes.forEach((n, i) => {
      tl.fromTo(
        pills[i],
        { autoAlpha: 0, scale: 0.4, x: -n.bx, y: -n.by },
        { autoAlpha: 1, scale: 1, x: 0, y: 0, duration: 0.7, ease: "back.out(1.4)" },
        0.75 + i * 0.09,
      )
    })
    loopTl = tl
    const play = () => void tl.play()
    loopScroll = ScrollTrigger.create({ trigger: loop, start: "top 75%", onEnter: play, onLeave: play })
  }

  // ---------- kartu TiteCash (penawaran) ----------
  let offerScroll: ScrollTrigger | null = null
  let offerTl: gsap.core.Timeline | null = null
  const initOffer = () => {
    const badge = q(".stack_badge")
    const stem = q(".stack_stem")
    const stemDot = q(".stack_stem-dot")
    const card = q(".stack_app--offer")
    const priceEl = card?.querySelector<HTMLElement>("[data-offer-price]")
    if (!badge || !stem || !stemDot || !card || !priceEl) return
    const target = parseFloat(priceEl.dataset.offerPrice || "") || 0
    const initialText = priceEl.textContent
    gsap.set([badge, card], { autoAlpha: 0 })
    gsap.set(stem, { scaleY: 0 })
    gsap.set(stemDot, { scale: 0 })
    offerScroll = ScrollTrigger.create({
      trigger: card,
      start: "top 90%",
      once: true,
      onEnter: () => {
        const sum = { value: live.reduce((s, item) => s + item.value, 0) }
        offerTl = gsap
          .timeline()
          .fromTo(badge, { autoAlpha: 0, scale: 0.4, rotate: -30 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.7, ease: "back.out(1.7)" }, 0)
          .fromTo(stem, { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "power2.out" }, 0.4)
          .fromTo(stemDot, { scale: 0 }, { scale: 1, duration: 0.35, ease: "back.out(2.5)" }, 0.7)
          .fromTo(card, { autoAlpha: 0, scale: 0.55, rotate: 4 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.7, ease: "back.out(1.6)" }, 0.8)
          .to(
            sum,
            {
              value: target,
              duration: 1.1,
              ease: "power2.inOut",
              onUpdate: () => {
                priceEl.textContent = jt(sum.value, 2)
              },
            },
            1.1,
          )
      },
    })
    cleanups.push(() => {
      priceEl.textContent = initialText
    })
  }

  initHead()
  initLines()
  initCards()
  initLoop()
  initOffer()

  const offResize = app.on("resize", () => {
    if (destroyed) return
    measureNodes()
    if (orbit) renderOrbit()
    if (linesTl) initLines()
    if (headTl) {
      const done = headTl.progress() === 1
      killHead()
      initHead()
      if (done) {
        headScroll?.kill()
        headTl?.progress(1)
      }
    }
  })

  return () => {
    destroyed = true
    offResize()
    rotateCall?.kill()
    rotateObserver.disconnect()
    orbitObserver?.disconnect()
    gsap.killTweensOf(live)
    killHead()
    killLines()
    cardsScroll?.kill()
    cardsTl?.revert()
    loopScroll?.kill()
    loopTl?.revert()
    orbit?.kill()
    offerScroll?.kill()
    offerTl?.revert()
    gsap.set(
      [
        ...cards,
        ...pills,
        ...qa(".stack_ring, .stack_mark, .stack_hub .stack_pill, .stack_line-in, .stack_badge, .stack_stem, .stack_stem-dot, .stack_app--offer, .stack_stat, .stack_sync-text, .stack_dot, [data-plus], .stack_vline, .stack_hline, .stack_tail"),
      ],
      { clearProps: "transform,opacity,visibility" },
    )
    cleanups.forEach((fn) => fn())
  }
}
