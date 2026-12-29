"use client"

import { useRef, type ReactNode } from "react"
import { gsap } from "@/lib/gsap"
import { reveals, useSectionAnim } from "./anim"
import { DIVISIONS, POINTS } from "./content"

const ICONS: Record<(typeof DIVISIONS)[number]["icon"], ReactNode> = {
  wallet: (
    <path d="M6 14h40a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4h32v8M36 30h6" />
  ),
  ledger: <path d="M10 4h26l8 8v36H10zM36 4v8h8M18 22h18M18 30h18M18 38h10" />,
  people: (
    <path d="M18 24a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM4 46c0-8 6-14 14-14s14 6 14 14M34 8a8 8 0 0 1 0 16M38 32c6 2 10 7 10 14" />
  ),
  percent: <path d="M40 8 10 44M14 18a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM36 44a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />,
}

/** Penerapan TiteCash: kartu per divisi yang jatuh masuk, lalu daftar poin dengan centang tergambar. */
export function AboutDivisions() {
  const ref = useRef<HTMLElement>(null)

  useSectionAnim(ref, (root) => {
    reveals(root)
    const cards = gsap.utils.toArray<HTMLElement>(".about-division", root)
    gsap.from(cards, {
      yPercent: -40,
      y: -80,
      rotate: (i) => [-6, 4, -3, 7][i % 4],
      autoAlpha: 0,
      duration: 1.2,
      ease: "back.out(1.2)",
      stagger: 0.12,
      scrollTrigger: { trigger: root.querySelector(".about-divisions_grid"), start: "top 80%", once: true },
    })
    root.querySelectorAll<HTMLElement>(".about-point").forEach((point, i) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: point, start: "top 88%", once: true }, delay: i * 0.08 })
      tl.from(point.querySelector(".about-point_line"), { scaleX: 0, duration: 1, ease: "expo.inOut" })
        .from(point.querySelector(".about-point_check"), { drawSVG: 0, duration: 0.6, ease: "power2.out" }, 0.3)
        .from(point.querySelector(".about-point_text"), { y: 20, autoAlpha: 0, duration: 0.9 }, 0.35)
    })
  })

  return (
    <section ref={ref} className="about-divisions relative z-2 px-cont py-section">
      <div className="grid main-grid gap-y-40">
        <p data-reveal="fade" className="col-span-3 text-note font-hand leading-1.5 l:col-span-12">
          Penerapan TiteCash
        </p>
        <div className="col-start-4 col-span-9 flex flex-col gap-30 l:col-start-1 l:col-span-12">
          <h2 data-reveal="lines" className="h2 max-w-900">
            Dipakai lintas divisi yang mengelola keuangan.
          </h2>
          <p data-reveal="lines" className="text-lg max-w-640 opacity-80">
            TiteCash diterapkan pada berbagai divisi perusahaan yang terlibat dalam pengelolaan keuangan, seperti
            Finance, Accounting, HRD, dan Tax Department.
          </p>
        </div>
      </div>

      <div className="about-divisions_grid mt-90 grid grid-cols-4 gap-16 l:mt-60 l:grid-cols-2 s:grid-cols-1">
        {DIVISIONS.map((d) => (
          <article key={d.name} className={`about-division flex aspect-[4/5] flex-col justify-between rounded-20 p-30 l:aspect-[4/4.4] s:aspect-auto s:min-h-280 s:gap-60 ${d.tone}`}>
            <svg viewBox="0 0 52 52" className="w-64 l:w-48" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {ICONS[d.icon]}
            </svg>
            <div className="flex flex-col gap-14">
              <h3 className="h4" style={{ fontVariationSettings: "'wght' 600" }}>
                {d.name}
              </h3>
              <p className="text-copy leading-1.4 opacity-85">{d.body}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-section grid main-grid gap-y-40 l:mt-100">
        <p data-reveal="lines" className="text-xl col-span-5 l:col-span-12">
          Sebagai sistem berbasis cloud, TiteCash dapat diakses lewat desktop maupun perangkat mobile, kapan saja. Semua
          data tersimpan di server yang aman, terenkripsi, dan didukung backup otomatis.
        </p>
        <ul className="col-start-7 col-span-6 flex flex-col l:col-start-1 l:col-span-12">
          {POINTS.map((p) => (
            <li key={p} className="about-point relative flex items-start gap-20 py-24">
              <span className="about-point_line absolute inset-x-0 bottom-0 h-px origin-left bg-black/20" />
              <svg viewBox="0 0 24 24" className="mt-2 w-28 shrink-0 text-brand" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.12" />
                <path className="about-point_check" d="M7 12.5l3.2 3.2L17 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="about-point_text text-lg">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
