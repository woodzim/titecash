"use client"

import type { ApexOptions, ApexYAxis } from "apexcharts"
import { ApexChart, useBaseChartOptions } from "@/components/charts/apex-chart"
import { formatCompact, formatIDR, formatMonth } from "@/lib/format"

type Props = {
  data: { month: string; income: number; expense: number }[]
}

export function CashflowChart({ data }: Props) {
  const base = useBaseChartOptions()

  const options: ApexOptions = {
    ...base,
    chart: { ...base.chart, type: "bar" },
    plotOptions: {
      bar: {
        columnWidth: "55%",
        borderRadius: 4,
        borderRadiusApplication: "end",
      },
    },
    // Celah 2px di antara batang yang bersebelahan.
    stroke: { show: true, width: 2, colors: ["transparent"] },
    xaxis: { ...base.xaxis, categories: data.map((d) => formatMonth(d.month)) },
    yaxis: {
      ...base.yaxis,
      labels: { ...(base.yaxis as ApexYAxis).labels, formatter: (v) => formatCompact(v) },
    },
    legend: { ...base.legend, position: "top", horizontalAlign: "left" },
    tooltip: { ...base.tooltip, shared: true, intersect: false, y: { formatter: (v) => formatIDR(v ?? 0) } },
  }

  const series = [
    { name: "Pemasukan", data: data.map((d) => d.income) },
    { name: "Pengeluaran", data: data.map((d) => d.expense) },
  ]

  return <ApexChart type="bar" options={options} series={series} height={300} />
}
