"use client"

import { useRef } from "react"
import { gsap, SplitText } from "@/lib/gsap"
import { reveals, useSectionAnim } from "./anim"

/**
 * Cerita TiteCash: paragraf besar yang "menyala" kata demi kata selama bagian di-scroll
 * (konten menempel/sticky), dengan ikon TiteCash yang berputar di sisi kiri.
 */
export function AboutStory() {
  const ref = useRef<HTMLElement>(null)

  useSectionAnim(ref, (root) => {
    const text = root.querySelector<HTMLElement>(".about-story_text")!
    // Desktop: bagian sticky setinggi 2,4 layar. Tablet/ponsel: tidak sticky, jadi teks menyala
    // selama paragraf melintasi tengah layar.
    const desktop = window.matchMedia("(min-width: 1024px)").matches
    const scrub = desktop
      ? { trigger: root, start: "top top", end: "bottom bottom", scrub: true }
      : { trigger: text, start: "top 80%", end: "bottom 45%", scrub: true }
    SplitText.create(text, {
      type: "words",
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(self.words, { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: scrub }),
    })
    gsap.fromTo(root.querySelector(".about-story_mark"), { rotate: -120 }, { rotate: 120, ease: "none", scrollTrigger: scrub })
    gsap.fromTo(
      root.querySelector(".about-story_progress"),
      { scaleY: 0 },
      { scaleY: 1, ease: "none", scrollTrigger: scrub },
    )
  })

  return (
    <section ref={ref} className="about-story relative z-2 h-[calc(var(--screen-h)*2.4)] px-cont l:h-auto">
      <div className="sticky top-0 grid main-grid min-h-(--screen-h) items-center py-120 l:static l:min-h-0 l:py-100">
        <div className="col-span-3 flex h-full flex-col justify-between gap-40 py-20 l:col-span-12 l:flex-row l:items-center l:h-auto">
          <p className="text-note font-hand leading-1.5 whitespace-nowrap">Cerita kami</p>
          <div className="relative flex items-end gap-24">
            <span className="relative block h-160 w-px bg-black/15 l:hidden" aria-hidden="true">
              <span className="about-story_progress absolute inset-0 origin-top bg-brand" />
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element -- ikon brand dekoratif */}
            <img src="/brand/titecash-mark.svg" alt="" className="about-story_mark w-140 l:w-90 s:w-64" />
          </div>
        </div>
        <div className="col-start-4 col-span-9 l:col-start-1 l:col-span-12">
          <p className="about-story_text h3" style={{ fontVariationSettings: "'wght' 500" }}>
            Pesatnya perkembangan digitalisasi di Indonesia mendorong kebutuhan perusahaan akan sistem keuangan yang
            cepat, akurat, dan terintegrasi. Dari kebutuhan inilah Accounting Pedia, yang kini dikenal sebagai TiteCash,
            lahir.
          </p>
        </div>
      </div>
    </section>
  )
}

/** Pernyataan nilai: kata kunci disorot dengan pil berwarna yang terbentang saat terlihat. */
export function AboutBelief() {
  const ref = useRef<HTMLElement>(null)

  useSectionAnim(ref, (root) => {
    reveals(root)
    gsap.from(root.querySelectorAll(".about-mark_bg"), {
      scaleX: 0,
      duration: 1.1,
      ease: "expo.inOut",
      stagger: 0.25,
      scrollTrigger: { trigger: root.querySelector(".about-belief_title"), start: "top 75%", once: true },
    })
  })

  return (
    <section ref={ref} className="about-belief relative z-2 px-cont py-section">
      <div className="grid main-grid gap-y-50">
        <p data-reveal="fade" className="col-span-3 text-note font-hand leading-1.5 l:col-span-12">
          Yang kami percaya
        </p>
        <h2 className="about-belief_title h2 col-start-4 col-span-9 l:col-start-1 l:col-span-12">
          Teknologi bukan sekadar alat pencatatan, tetapi{" "}
          <span className="about-mark">
            <span className="about-mark_bg bg-main" />
            fondasi penting
          </span>{" "}
          untuk tata kelola keuangan yang modern dan{" "}
          <span className="about-mark text-white">
            <span className="about-mark_bg bg-brand" />
            dapat dipercaya.
          </span>
        </h2>
        <p data-reveal="lines" className="text-lg col-start-4 col-span-5 opacity-80 l:col-start-1 l:col-span-12">
          TiteCash adalah platform akuntansi berbasis cloud yang menyederhanakan pengelolaan keuangan dalam satu sistem
          terpadu. Mulai dari transaksi harian hingga laporan keuangan, semua proses menjadi lebih praktis, jelas, dan
          mudah dikontrol.
        </p>
      </div>
    </section>
  )
}
