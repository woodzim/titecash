import type { Metadata } from "next"
import { AboutCta } from "@/components/about/about-cta"
import { AboutDivisions } from "@/components/about/about-divisions"
import { AboutHero } from "@/components/about/about-hero"
import { AboutOnboarding } from "@/components/about/about-onboarding"
import { AboutBelief, AboutStory } from "@/components/about/about-story"
import { ABOUT_FAQS } from "@/components/about/content"
import { Buttons } from "@/components/runtime/buttons"
import { PageBoot } from "@/components/runtime/page-boot"
import { SiteRuntime } from "@/components/runtime/site-runtime"
import { WeightHovers } from "@/components/runtime/weight-hover"
import { Canvas } from "@/components/sections/canvas"
import { Cookies } from "@/components/sections/cookies"
import { Faq } from "@/components/sections/faq"
import { Footer } from "@/components/sections/footer"
import { Nav } from "@/components/sections/nav"
import { Outro } from "@/components/sections/outro"
import { PageScrollbar } from "@/components/sections/scrollbar"

export const metadata: Metadata = {
  title: "Tentang Kami | TiteCash",
  description:
    "TiteCash adalah platform akuntansi berbasis cloud yang menyederhanakan pengelolaan keuangan perusahaan dalam satu sistem terpadu.",
}

export default function TentangPage() {
  return (
    <>
      <SiteRuntime />
      <PageBoot />
      <Nav />
      <main data-transition="container" data-transition-page="tentang" className="relative z-2">
        <AboutHero />
        <AboutStory />
        <AboutBelief />
        <AboutDivisions />
        <AboutOnboarding />
        <Faq id="faq" note="FAQ" heading="Seputar TiteCash." items={ABOUT_FAQS} />
        <AboutCta />
        <Outro />
        <Footer />
      </main>
      <Canvas />
      <Cookies />
      <PageScrollbar />
      <Buttons />
      <WeightHovers />
    </>
  )
}
