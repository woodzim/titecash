import { AppDemo } from "@/components/sections/app-demo"
import { Canvas } from "@/components/sections/canvas"
import { Cookies } from "@/components/sections/cookies"
import { Dashboard } from "@/components/sections/dashboard"
import { Distraction } from "@/components/sections/distraction"
import { Faq } from "@/components/sections/faq"
import { Features } from "@/components/sections/features"
import { Folders } from "@/components/sections/folders"
import { Footer } from "@/components/sections/footer"
import { Hero } from "@/components/sections/hero"
import { Highlights } from "@/components/sections/highlights"
import { Intro } from "@/components/sections/intro"
import { Loader } from "@/components/sections/loader"
import { Nav } from "@/components/sections/nav"
import { Outro } from "@/components/sections/outro"
import { Pricing } from "@/components/sections/pricing"
import { Roadmap } from "@/components/sections/roadmap"
import { PageScrollbar } from "@/components/sections/scrollbar"
import { Stack } from "@/components/sections/stack"
import { Testimonials } from "@/components/sections/testimonials"
import { Waitlist } from "@/components/sections/waitlist"
import { Buttons } from "@/components/runtime/buttons"
import { SiteRuntime } from "@/components/runtime/site-runtime"
import { WeightHovers } from "@/components/runtime/weight-hover"

export default function Home() {
  return (
    <>
      <SiteRuntime />
      <Loader />
      <Nav />
      <main data-transition="container" data-transition-page="home" className="relative z-2">
        <Hero />
        <Intro />
        <Distraction />
        <AppDemo />
        <Dashboard />
        <Stack />
        <Highlights />
        <Folders />
        <Features />
        <Testimonials />
        <Pricing />
        <Roadmap />
        <Waitlist />
        <Faq />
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
