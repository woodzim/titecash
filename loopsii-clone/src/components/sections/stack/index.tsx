"use client"

import { useEffect, useRef } from "react"
import { app } from "@/lib/app"
import { StackMarkup } from "./markup"
import { initStack } from "./animate"

export function Stack() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    let cleanup: (() => void) | null = null
    const off = app.when("loaded", () => {
      cleanup = initStack(root)
    })
    return () => {
      off()
      cleanup?.()
    }
  }, [])

  return <StackMarkup ref={ref} />
}
