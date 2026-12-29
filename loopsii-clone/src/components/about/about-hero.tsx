"use client"

import { useRef } from "react"
import { gsap } from "@/lib/gsap"
import { Btn } from "@/components/ui/btn"
import { reveals, useSectionAnim } from "./anim"
import { CONSULT_URL } from "./content"

/** Petak bentuk geometris (gema dari grid bentuk di hero beranda). */
const TILES: { shape: string; color: string }[] = [
  { shape: "circle", color: "bg-main" },
  { shape: "quarter", color: "bg-brand" },
  { shape: "square", color: "bg-sky" },
  { shape: "half", color: "bg-apricot" },
  { shape: "diamond", color: "bg-brand" },
  { shape: "quarter-r", color: "bg-steel" },
  { shape: "mark", color: "bg-white" },
  { shape: "half-b", color: "bg-sage" },
  { shape: "circle", color: "bg-brand" },
  { shape: "square", color: "bg-main" },
  { shape: "quarter", color: "bg-sky" },
  { shape: "circle", color: "bg-apricot" },
]

const STATS = [
  { value: 1000, suffix: "+", label: "Perusahaan terdaftar" },
  { value: 5, suffix: "", label: "Modul terintegrasi" },
  { value: 99.9, suffix: "%", decimals: 1, label: "Jaminan ketersediaan" },
  { value: 24, suffix: "/7", label: "Layanan pelanggan" },
]

const fmt = (v: number, decimals = 0) =>
  v.toLocaleString("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

export function AboutHero() {
  const ref = useRef<HTMLElement>(null)

  useSectionAnim(ref, (root) => {
    reveals(root)

    // Petak bentuk: muncul dari tengah, lalu bergeser pelan mengikuti scroll.
    const tiles = gsap.utils.toArray<HTMLElement>(".about-tile_shape", root)
    gsap.from(tiles, {
      scale: 0,
      rotate: -90,
      duration: 1.1,
      ease: "back.out(1.6)",
      stagger: { each: 0.05, from: "center" },
      delay: 0.35,
    })
    gsap.utils.toArray<HTMLElement>(".about-tile", root).forEach((tile, i) => {
      gsap.to(tile, {
        yPercent: (i % 3 === 0 ? -1 : 1) * (12 + (i % 4) * 6),
        ease: "none",
        scrollTrigger: { trigger: root.querySelector(".about-tiles"), start: "top bottom", end: "bottom top", scrub: true },
      })
    })

    // Angka statistik menghitung naik saat terlihat.
    root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count)
      const decimals = Number(el.dataset.decimals) || 0
      const state = { v: 0 }
      gsap.to(state, {
        v: target,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
        onUpdate: () => (el.textContent = fmt(state.v, decimals)),
      })
    })

    // Garis bingkai statistik tergambar dari sudut.
    gsap.from(root.querySelectorAll(".about-frame_line-x"), {
      scaleX: 0,
      duration: 1.4,
      ease: "expo.inOut",
      scrollTrigger: { trigger: root.querySelector(".about-stats"), start: "top 90%", once: true },
    })
    gsap.from(root.querySelectorAll(".about-frame_line-y"), {
      scaleY: 0,
      duration: 1.4,
      ease: "expo.inOut",
      scrollTrigger: { trigger: root.querySelector(".about-stats"), start: "top 90%", once: true },
    })
  })

  return (
    <header ref={ref} className="about-hero relative z-2 px-cont pt-[calc(var(--nav-offset,0px)+var(--nav-height,0px)+var(--spacing)*150)] l:pt-[calc(var(--nav-offset,0px)+var(--nav-height,0px)+var(--spacing)*90)]">
      <div className="grid main-grid items-end gap-y-40">
        <p data-reveal="fade" className="col-span-3 text-note font-hand leading-1.5 l:col-span-12">
          Tentang kami
        </p>
        <h1 data-reveal="lines" className="about-title col-span-9 l:col-span-12">
          Tentang TiteCash
        </h1>
      </div>

      <div className="grid main-grid mt-80 gap-y-40 l:mt-50">
        <p data-reveal="lines" data-delay="0.15" className="text-xl col-start-4 col-span-6 l:col-start-1 l:col-span-12">
          Platform akuntansi berbasis cloud yang menyederhanakan pengelolaan keuangan perusahaan dalam satu sistem terpadu.
        </p>
        <div data-reveal="fade" data-delay="0.3" className="col-start-10 col-span-3 flex flex-col items-start gap-24 l:col-start-1 l:col-span-12">
          <Btn href={CONSULT_URL} external track="about-hero-consult">
            Mulai Konsultasi Gratis
          </Btn>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- muat ulang penuh: loader & runtime animasi tiap halaman perlu mulai dari awal */}
          <a href="/#features" data-module="WeightHover" data-track="about-hero-modules" className="go text-copy underline underline-offset-4">
            Lihat semua modul
          </a>
        </div>
      </div>

      <div className="about-tiles grid grid-cols-12 mt-110 l:mt-70 l:grid-cols-6" aria-hidden="true">
        {TILES.map((t, i) => (
          <div key={i} className={`about-tile aspect-square p-8 l:p-5 ${i >= 6 ? "l:hidden" : ""}`}>
            <div className={`about-tile_shape about-shape--${t.shape} ${t.shape === "mark" ? "" : t.color} size-full`}>
              {t.shape === "mark" && (
                <span className={`flex size-full items-center justify-center rounded-full ${t.color}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- ikon brand kecil */}
                  <img src="/brand/titecash-mark.svg" alt="" className="w-[56%]" />
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="about-stats relative mt-10 py-60 l:py-40" data-grid-band="">
        <div className="about-frame_line-x absolute inset-x-0 top-0 h-px origin-left bg-black/20" />
        <div className="about-frame_line-x absolute inset-x-0 bottom-0 h-px origin-right bg-black/20" />
        <dl className="grid grid-cols-4 l:grid-cols-2 l:gap-y-50">
          {STATS.map((s, i) => (
            <div key={s.label} className="relative flex flex-col gap-14 px-30 l:px-20">
              {i > 0 && <span className={`about-frame_line-y absolute left-0 inset-y-0 w-px origin-top bg-black/20 ${i === 2 ? "l:hidden" : ""}`} />}
              <dt className="order-2 text-copy opacity-70">{s.label}</dt>
              <dd className="about-stat order-1">
                <span data-count={s.value} data-decimals={s.decimals ?? 0}>
                  {fmt(s.value, s.decimals ?? 0)}
                </span>
                <span className="text-main">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  )
}
