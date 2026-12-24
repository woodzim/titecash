"use client"

import { useRef } from "react"
import { FooterMarkup } from "./markup"

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  return <FooterMarkup ref={ref} />
}
