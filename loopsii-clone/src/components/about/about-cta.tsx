"use client"

import { useRef } from "react"
import { gsap } from "@/lib/gsap"
import { Btn } from "@/components/ui/btn"
import { reveals, useSectionAnim } from "./anim"
import { CONSULT_URL } from "./content"

/** Ajakan konsultasi dalam bingkai bertitik sudut (gaya kartu nav), dengan pita grid di belakangnya. */
export function AboutCta() {
  const ref = useRef<HTMLElement>(null)

  useSectionAnim(ref, (root) => {
    reveals(root)
    const trigger = { trigger: root.querySelector(".about-cta_frame"), start: "top 80%", once: true }
    gsap.from(root.querySelectorAll(".about-cta_line-x"), { scaleX: 0, duration: 1.4, ease: "expo.inOut", scrollTrigger: trigger })
    gsap.from(root.querySelectorAll(".about-cta_line-y"), { scaleY: 0, duration: 1.4, ease: "expo.inOut", scrollTrigger: trigger })
    gsap.from(root.querySelectorAll(".about-cta_dot"), { scale: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.08, delay: 0.9, scrollTrigger: trigger })
  })

  return (
    <section ref={ref} className="about-cta relative z-2 px-cont py-section" data-grid-band="">
      <div className="about-cta_frame relative flex min-h-[calc(var(--spacing)*620)] flex-col items-center justify-center gap-20 rounded-20 bg-white px-60 py-100 text-center l:px-40 s:px-24 s:py-70">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="about-cta_line-y absolute inset-y-0 left-40 w-px origin-top bg-black/20 s:left-20" />
          <div className="about-cta_line-y absolute inset-y-0 right-40 w-px origin-bottom bg-black/20 s:right-20" />
          <div className="about-cta_line-x absolute inset-x-0 top-40 h-px origin-left bg-black/20 s:top-20" />
          <div className="about-cta_line-x absolute inset-x-0 bottom-40 h-px origin-right bg-black/20 s:bottom-20" />
          <div className="about-cta_dot absolute left-36 top-36 size-8 bg-black s:left-17 s:top-17 s:size-6" />
          <div className="about-cta_dot absolute right-36 top-36 size-8 bg-black s:right-17 s:top-17 s:size-6" />
          <div className="about-cta_dot absolute bottom-36 left-36 size-8 bg-black s:bottom-17 s:left-17 s:size-6" />
          <div className="about-cta_dot absolute bottom-36 right-36 size-8 bg-black s:bottom-17 s:right-17 s:size-6" />
        </div>
        <h2 data-reveal="lines" className="h2 max-w-1000">
          Mari berkolaborasi mengelola keuangan dan mendorong bisnis Anda maju lebih cepat.
        </h2>
        <p data-reveal="fade" className="text-note font-hand max-w-640">
          Konsultasikan kebutuhan sistem keuangan perusahaan Anda bersama tim ahli kami
        </p>
        <div data-reveal="fade" data-delay="0.15" className="mt-30">
          <Btn href={CONSULT_URL} external track="about-cta-consult">
            Mulai Konsultasi Gratis
          </Btn>
        </div>
        <ul data-reveal="fade" data-delay="0.25" className="mt-40 flex flex-wrap justify-center gap-x-40 gap-y-10 text-copy opacity-70">
          <li>Samarinda, Kalimantan Timur</li>
          <li>
            <a href="tel:+6282255387757" data-module="WeightHover">
              +62 822-5538-7757
            </a>
          </li>
          <li>
            <a href="mailto:marketing@titecash.id" data-module="WeightHover">
              marketing@titecash.id
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
