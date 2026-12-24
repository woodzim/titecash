"use client"

import Link from "next/link"
import { CashflowChart } from "@/components/charts/cashflow-chart"
import { CategoryDonut } from "@/components/charts/category-donut"
import { StatCards } from "@/components/dashboard/stat-cards"
import { TransactionsTable } from "@/components/transactions/transactions-table"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useTransactions } from "@/hooks/use-transactions"
import { expenseByCategory, monthlyTotals, summarize } from "@/lib/summary"

export function DashboardView() {
  const { transactions, isLoading, error } = useTransactions()

  if (error) {
    return <p className="text-destructive">Gagal memuat data: {error.message}</p>
  }

  return (
    <div className="flex flex-col gap-6">
      <StatCards summary={transactions && summarize(transactions)} />

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Arus kas bulanan</CardTitle>
            <CardDescription>Pemasukan dan pengeluaran per bulan</CardDescription>
          </CardHeader>
          <CardContent>
            {transactions ? (
              <CashflowChart data={monthlyTotals(transactions)} />
            ) : (
              <Skeleton className="h-[300px] w-full" />
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pengeluaran per kategori</CardTitle>
            <CardDescription>Seluruh periode</CardDescription>
          </CardHeader>
          <CardContent>
            {transactions ? (
              <CategoryDonut data={expenseByCategory(transactions)} />
            ) : (
              <Skeleton className="h-[300px] w-full" />
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle>Transaksi terbaru</CardTitle>
            <CardDescription>5 transaksi terakhir</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/transaksi">Lihat semua</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <TransactionsTable
            data={transactions?.slice(0, 5)}
            isLoading={isLoading}
            pageSize={5}
            searchable={false}
          />
        </CardContent>
      </Card>
    </div>
  )
}
