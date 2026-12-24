"use client"

import dynamic from "next/dynamic"
import { useTheme } from "next-themes"
import type { Props as ReactApexChartProps } from "react-apexcharts"
import type { ApexOptions } from "apexcharts"
import { Skeleton } from "@/components/ui/skeleton"

// ApexCharts butuh `window`, jadi hanya dirender di browser.
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => <Skeleton className="h-full min-h-[280px] w-full" />,
})

/**
 * Palet kategorikal tervalidasi (CVD-safe pada pasangan bersebelahan).
 * Urutan tetap: warna mengikuti entitas, jangan diputar ulang.
 */
export const SERIES_COLORS = {
  light: ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17"],
  dark: ["#338ced", "#e76624", "#00a888", "#d28e05", "#e24d8b", "#0aac23"],
} as const

export function useSeriesColors() {
  const { resolvedTheme } = useTheme()
  const mode: "light" | "dark" = resolvedTheme === "dark" ? "dark" : "light"
  const colors: string[] = [...SERIES_COLORS[mode]]
  return { mode, colors }
}

/** Opsi dasar yang mengikuti tema aplikasi. */
export function useBaseChartOptions(): ApexOptions {
  const { mode, colors } = useSeriesColors()
  const muted = mode === "dark" ? "#9c9c9c" : "#666666"
  const grid = mode === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"

  return {
    chart: {
      background: "transparent",
      fontFamily: "inherit",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    theme: { mode },
    colors,
    grid: { borderColor: grid, strokeDashArray: 0 },
    dataLabels: { enabled: false },
    legend: { labels: { colors: muted }, markers: { size: 6 } },
    xaxis: {
      labels: { style: { colors: muted } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: { labels: { style: { colors: muted } } },
    tooltip: { theme: mode },
  }
}

export function ApexChart(props: ReactApexChartProps) {
  return <ReactApexChart {...props} />
}
