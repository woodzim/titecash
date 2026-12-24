"use client"

import type { ApexOptions } from "apexcharts"
import { ApexChart, useBaseChartOptions, useSeriesColors } from "@/components/charts/apex-chart"
import { formatIDR } from "@/lib/format"

type Props = {
  data: { category: string; total: number }[]
}

export function CategoryDonut({ data }: Props) {
  const base = useBaseChartOptions()
  const { mode } = useSeriesColors()

  const options: ApexOptions = {
    ...base,
    chart: { ...base.chart, type: "donut" },
    labels: data.map((d) => d.category),
    // Cincin 2px warna permukaan sebagai pemisah antar irisan.
    stroke: { width: 2, colors: [mode === "dark" ? "#171717" : "#ffffff"] },
    legend: { ...base.legend, position: "bottom" },
    plotOptions: {
      pie: {
        donut: {
          size: "68%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Total",
              formatter: (w) =>
                formatIDR(w.globals.seriesTotals.reduce((a: number, b: number) => a + b, 0)),
            },
            value: { formatter: (v) => formatIDR(Number(v)) },
          },
        },
      },
    },
    tooltip: { ...base.tooltip, y: { formatter: (v) => formatIDR(v ?? 0) } },
  }

  return (
    <ApexChart type="donut" options={options} series={data.map((d) => d.total)} height={300} />
  )
}
