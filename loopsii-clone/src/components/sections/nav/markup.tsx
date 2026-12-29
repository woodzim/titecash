// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function NavMarkup({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className="nav fixed left-42 right-42 top-20 z-10 flex justify-center pointer-events-none l:left-40 l:right-40 s:left-20 s:right-20">
      <div className="nav_slide flex w-full justify-center">
        <div className="nav_body pointer-events-auto" data-module="NavMorph">
          <div className="nav_bar w-full shrink-0 overflow-hidden">
            <div className="flex items-center justify-between py-13 pr-13 pl-25 l:py-5 l:pr-5 s:py-4 s:pr-4 s:pl-20">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- klik ditangani Lenis */}
              <a href="/" data-track="nav-logo" className="nav_logo w-113 relative z-2 shrink-0 s:w-[calc(var(--spacing)*83.33)]" aria-label="TiteCash">
                <span className="nav_logo-art relative block w-full" style={{ aspectRatio: "1080/234.18" }} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element -- wordmark kecil, dua versi warna ditumpuk */}
                  <img src="/brand/titecash-logo.svg" alt="" width={1080} height={234} decoding="async" fetchPriority="high" className="absolute inset-0 size-full" style={{ opacity: "calc(1 - var(--nav-inverse, 0))" }} />
                  {/* eslint-disable-next-line @next/next/no-img-element -- versi putih untuk latar gelap (--nav-inverse) */}
                  <img src="/brand/titecash-logo-white.svg" alt="" width={1080} height={234} decoding="async" className="absolute inset-0 size-full" style={{ opacity: "var(--nav-inverse, 0)" }} />
                </span>
              </a>
              <nav className="nav_links absolute top-1/2 left-1/2 z-2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-60 l:hidden" aria-label="Menu utama">
                <a className="nav_link" data-module="WeightHover" href="/tentang" data-nav-link="tentang" data-track="nav-tentang">
                  Tentang
                </a>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- muat ulang penuh: loader & runtime animasi tiap halaman perlu mulai dari awal */}
                <a className="nav_link" data-module="WeightHover" href="/#features" data-nav-link="features" data-track="nav-features">
                  Modul
                </a>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- muat ulang penuh: loader & runtime animasi tiap halaman perlu mulai dari awal */}
                <a className="nav_link" data-module="WeightHover" href="/#pricing" data-nav-link="pricing" data-track="nav-pricing">
                  Paket
                </a>
              </nav>
              <div className="relative z-2">
                <a data-module="Button" data-track="nav-signup" href="#" className="btn flex flex-row">
                  <div className="btn_arrow-parent flex justify-center items-center text-white relative">
                    <div className="btn_arrow-icon aspect-square relative z-2 w-12">
                      <svg width="100%" height="100%" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                      </svg>
                      <svg width="100%" height="100%" className="absolute inset-0 text-black" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                      </svg>
                    </div>
                    <div className="btn_arrow-bg absolute inset-0 z-0">
                      <div className="btn_bg-solid absolute inset-0 bg-black" />
                      <div className="btn_bg-item absolute inset-0 bg-sage" />
                      <div className="btn_bg-item absolute inset-0 bg-sky" />
                      <div className="btn_bg-item absolute inset-0 bg-apricot" />
                      <div className="btn_bg-item absolute inset-0 bg-main" />
                    </div>
                  </div>
                  <div className="btn_text-wrapper px-30 py-18 text-white rounded-full relative">
                    <div className="btn_text relative z-2">
                      Mulai Gratis
                    </div>
                    <div className="btn_text-bg absolute inset-0 z-0">
                      <div className="btn_bg-solid absolute rounded-full inset-0 bg-black" />
                      <div className="btn_bg-item absolute rounded-full bg-sage" />
                      <div className="btn_bg-item absolute rounded-full bg-sky" />
                      <div className="btn_bg-item absolute rounded-full bg-apricot" />
                      <div className="btn_bg-item absolute rounded-full bg-main" />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className="nav_panel w-full" aria-hidden="true">
            <div className="nav_outro relative flex min-h-[calc(100svh-var(--spacing)*250)] flex-col items-center justify-center gap-16 px-30 py-80 text-center l:min-h-[calc(100svh-var(--spacing)*124)] l:gap-20 s:min-h-[calc(var(--spacing)*378)] s:py-60" hidden>
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="nav_line nav_line-y absolute inset-y-0 left-40 w-px origin-top bg-black/20 s:left-24" />
                <div className="nav_line nav_line-y absolute inset-y-0 right-40 w-px origin-top bg-black/20 s:right-24" />
                <div className="nav_line nav_line-x absolute inset-x-0 top-40 h-px bg-black/20 s:top-24" />
                <div className="nav_line nav_line-x absolute inset-x-0 bottom-40 h-px bg-black/20 s:bottom-24" />
                <div className="nav_dot absolute left-36 top-36 size-8 bg-black s:left-21 s:top-21 s:size-6" />
                <div className="nav_dot absolute right-36 top-36 size-8 bg-black s:right-21 s:top-21 s:size-6" />
                <div className="nav_dot absolute bottom-36 left-36 size-8 bg-black s:bottom-21 s:left-21 s:size-6" />
                <div className="nav_dot absolute bottom-36 right-36 size-8 bg-black s:bottom-21 s:right-21 s:size-6" />
              </div>
              <div data-overlay-reveal="">
                <p className="h2 nav_outro-title l:max-w-337 s:max-w-190">
                  Mulai kelola keuangan
                </p>
              </div>
              <p data-overlay-reveal="" className="nav_outro-note text-note font-hand l:max-w-337 s:max-w-243">
                Satu akun, semua modul keuangan, satu alur sederhana
              </p>
              <div data-overlay-reveal="" className="mt-44 l:mt-20">
                <a data-module="Button" data-track="nav-panel-signup" href="#" className="btn flex flex-row">
                  <div className="btn_arrow-parent flex justify-center items-center text-white relative">
                    <div className="btn_arrow-icon aspect-square relative z-2 w-12">
                      <svg width="100%" height="100%" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                      </svg>
                      <svg width="100%" height="100%" className="absolute inset-0 text-black" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                      </svg>
                    </div>
                    <div className="btn_arrow-bg absolute inset-0 z-0">
                      <div className="btn_bg-solid absolute inset-0 bg-black" />
                      <div className="btn_bg-item absolute inset-0 bg-sage" />
                      <div className="btn_bg-item absolute inset-0 bg-sky" />
                      <div className="btn_bg-item absolute inset-0 bg-apricot" />
                      <div className="btn_bg-item absolute inset-0 bg-main" />
                    </div>
                  </div>
                  <div className="btn_text-wrapper px-30 py-18 text-white rounded-full relative">
                    <div className="btn_text relative z-2">
                      Mulai Gratis
                    </div>
                    <div className="btn_text-bg absolute inset-0 z-0">
                      <div className="btn_bg-solid absolute rounded-full inset-0 bg-black" />
                      <div className="btn_bg-item absolute rounded-full bg-sage" />
                      <div className="btn_bg-item absolute rounded-full bg-sky" />
                      <div className="btn_bg-item absolute rounded-full bg-apricot" />
                      <div className="btn_bg-item absolute rounded-full bg-main" />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="nav_legal pointer-events-auto absolute top-0 left-1/2 flex min-h-126 w-910 max-w-[calc(100vw-var(--spacing)*32)] l:min-h-82 l:w-570 -translate-x-1/2 items-center justify-between gap-20 rounded-20 bg-white px-30 py-30 text-copy leading-1.4 s:min-h-0 s:w-336 s:flex-col s:items-stretch s:gap-21.5 s:p-20 s:pt-21.5">
        <div className="flex flex-col items-start gap-[0.625em] s:items-stretch s:gap-21.5">
          <div className="nav_legal-socials flex gap-30 s:justify-between s:border-b s:border-black/20 s:pb-20">
            <a href="https://wa.me/6282255387757" target="_blank" rel="noopener" data-track="nav-whatsapp" data-module="WeightHover">
              WhatsApp
            </a>
            <a href="mailto:marketing@titecash.id" data-track="nav-email" data-module="WeightHover">
              Email
            </a>
            <a href="#" target="_blank" rel="noopener" data-track="nav-instagram" data-module="WeightHover">
              Instagram
            </a>
          </div>
          <p>
            © TiteCash 2026
          </p>
        </div>
        <div className="flex flex-col items-end gap-[0.625em] s:order-first s:flex-row s:justify-between">
          <a href="/tentang" data-track="nav-about" data-module="WeightHover" className="go">
            Tentang Kami
          </a>
          <a href="#" data-track="nav-privacy" data-module="WeightHover" className="go">
            Kebijakan Privasi
          </a>
          <a href="#" data-track="nav-terms" data-module="WeightHover" className="go">
            Syarat Layanan
          </a>
        </div>
      </div>
    </div>
  )
}
