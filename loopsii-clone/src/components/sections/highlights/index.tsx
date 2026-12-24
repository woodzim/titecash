"use client"

import { useEffect, useRef } from "react"
import { app } from "@/lib/app"
import { HighlightsMarkup } from "./markup"
import { initHighlightsStack } from "./stack-cards"
import { initAgent } from "./visuals/agent"
import { initChapters } from "./visuals/chapters"
import { initDictate } from "./visuals/dictate"
import { initIncomeGauge } from "./visuals/income-gauge"
import { initRequests } from "./visuals/requests"
import { initTimeline } from "./visuals/timeline"

const VISUALS: [string, (el: HTMLElement) => () => void][] = [
  [".income-gauge", initIncomeGauge],
  [".chapters", initChapters],
  [".timeline", initTimeline],
  [".requests", initRequests],
  [".agent", initAgent],
  [".dictate", initDictate],
]

export function Highlights() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const cleanups: (() => void)[] = []
    const off = app.when("loaded", () => {
      // Visual diukur sebelum kartu diberi transform tumpukan (scale/rotateX).
      for (const [sel, init] of VISUALS) {
        const el = root.querySelector<HTMLElement>(`.feature-visual${sel}`)
        if (el) cleanups.push(init(el))
      }
      cleanups.push(initHighlightsStack(root))
    })
    return () => {
      off()
      cleanups.reverse().forEach((fn) => fn())
    }
  }, [])

  return <HighlightsMarkup ref={ref} />
}
