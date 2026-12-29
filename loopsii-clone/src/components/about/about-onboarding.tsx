"use client"

import { useRef } from "react"
import { gsap } from "@/lib/gsap"
import { reveals, useSectionAnim } from "./anim"
import { STEPS } from "./content"

const TONES = ["bg-white", "bg-sky", "bg-white", "bg-main", "bg-white", "bg-brand text-white"]

/**
 * Proses onboarding 6 langkah. Desktop: bagian di-pin dan kartu bergeser horizontal mengikuti
 * scroll, dengan garis progres dan titik langkah yang menyala. Tablet/ponsel: daftar vertikal.
 */
export function AboutOnboarding() {
  const ref = useRef<HTMLElement>(null)

  useSectionAnim(ref, (root) => {
    reveals(root)
    const mm = gsap.matchMedia()
    mm.add("(min-width: 1024px)", () => {
      const track = root.querySelector<HTMLElement>(".about-steps_track")!
      const viewport = root.querySelector<HTMLElement>(".about-steps_viewport")!
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)
      const dots = gsap.utils.toArray<HTMLElement>(".about-steps_dot", root)
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.querySelector(".about-steps_pin"),
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (st) => {
            const active = Math.min(dots.length - 1, Math.floor(st.progress * dots.length))
            dots.forEach((d, i) => d.classList.toggle("is-on", i <= active))
          },
        },
      })
      tl.to(track, { x: () => -distance() }, 0).fromTo(root.querySelector(".about-steps_bar"), { scaleX: 0 }, { scaleX: 1 }, 0)
      gsap.utils.toArray<HTMLElement>(".about-step_num", root).forEach((num) => {
        tl.fromTo(num, { xPercent: 30 }, { xPercent: -30 }, 0)
      })
    })
    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>(".about-step", root).forEach((step) => {
        gsap.from(step, { y: 60, autoAlpha: 0, duration: 1.1, scrollTrigger: { trigger: step, start: "top 90%", once: true } })
      })
    })
  })

  return (
    <section ref={ref} className="about-onboarding relative z-2">
      <div className="about-steps_pin flex min-h-(--screen-h) flex-col justify-center gap-70 py-100 l:min-h-0 l:gap-50 l:py-section">
        <div className="grid main-grid gap-y-30 px-cont">
          <p data-reveal="fade" className="col-span-3 text-note font-hand leading-1.5 l:col-span-12">
            Mulai bersama kami
          </p>
          <div className="col-start-4 col-span-9 flex items-end justify-between gap-40 l:col-start-1 l:col-span-12 l:flex-col l:items-start">
            <h2 data-reveal="lines" className="h2 max-w-700">
              Enam langkah onboarding.
            </h2>
            <div className="flex items-center gap-10 pb-12 l:hidden" aria-hidden="true">
              {STEPS.map((s, i) => (
                <span key={s.title} className="about-steps_dot label-sm flex size-34 items-center justify-center rounded-full border border-black/20">
                  {i + 1}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative px-cont">
          <div className="relative mb-30 h-px bg-black/15 l:hidden" aria-hidden="true">
            <div className="about-steps_bar absolute inset-0 origin-left bg-brand" />
          </div>
          <div className="about-steps_viewport overflow-hidden l:overflow-visible">
            <ol className="about-steps_track flex w-max gap-16 l:w-auto l:flex-col">
              {STEPS.map((s, i) => (
                <li key={s.title} className={`about-step relative flex h-440 w-480 shrink-0 flex-col justify-between overflow-hidden rounded-20 border border-black/10 p-34 l:h-auto l:w-auto l:min-h-260 l:gap-50 ${TONES[i]}`}>
                  <span className="about-step_num pointer-events-none absolute -right-20 -top-30 select-none opacity-15" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="label relative">Langkah {String(i + 1).padStart(2, "0")}</span>
                  <div className="relative flex flex-col gap-16">
                    <h3 className="h4" style={{ fontVariationSettings: "'wght' 600" }}>
                      {s.title}
                    </h3>
                    <p className="text-copy leading-1.4 opacity-80 max-w-340">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
