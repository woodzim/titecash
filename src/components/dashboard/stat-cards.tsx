"use client"

import {
  IconArrowDownRight,
  IconArrowUpRight,
  IconReceipt2,
  IconWallet,
  type Icon,
} from "@tabler/icons-react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { formatIDR } from "@/lib/format"

type Summary = { income: number; expense: number; balance: number; count: number }

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}

const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25 } },
}

export function StatCards({ summary }: { summary: Summary | undefined }) {
  const stats: { label: string; value: string | undefined; icon: Icon }[] = [
    { label: "Saldo", value: summary && formatIDR(summary.balance), icon: IconWallet },
    { label: "Pemasukan", value: summary && formatIDR(summary.income), icon: IconArrowUpRight },
    { label: "Pengeluaran", value: summary && formatIDR(summary.expense), icon: IconArrowDownRight },
    { label: "Jumlah transaksi", value: summary && String(summary.count), icon: IconReceipt2 },
  ]

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {stats.map((s) => (
        <motion.div key={s.label} variants={item}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
              <s.icon className="size-5 text-muted-foreground" stroke={1.75} aria-hidden />
            </CardHeader>
            <CardContent>
              {s.value === undefined ? (
                <Skeleton className="h-8 w-32" />
              ) : (
                <p className="text-2xl font-semibold tabular-nums">{s.value}</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}
