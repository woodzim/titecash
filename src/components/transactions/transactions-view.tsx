"use client"

import { FileDown } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { PageHeader } from "@/components/layout/page-header"
import { AddTransactionSheet } from "@/components/transactions/add-transaction-sheet"
import { TransactionsTable } from "@/components/transactions/transactions-table"
import { Button } from "@/components/ui/button"
import { useTransactions } from "@/hooks/use-transactions"
import { createTransactionsReport, downloadBlob } from "@/lib/pdf"

export function TransactionsView() {
  const { transactions, isLoading, error } = useTransactions()
  const [exporting, setExporting] = useState(false)

  async function handleExport() {
    if (!transactions) return
    setExporting(true)
    try {
      downloadBlob(await createTransactionsReport(transactions), "laporan-transaksi.pdf")
    } catch {
      toast.error("Gagal membuat PDF")
    } finally {
      setExporting(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Transaksi"
        description="Semua pemasukan dan pengeluaran"
        actions={
          <>
            <Button variant="outline" onClick={handleExport} disabled={!transactions || exporting}>
              <FileDown />
              Ekspor PDF
            </Button>
            <AddTransactionSheet />
          </>
        }
      />
      {error ? (
        <p className="text-destructive">Gagal memuat data: {error.message}</p>
      ) : (
        <TransactionsTable data={transactions} isLoading={isLoading} />
      )}
    </>
  )
}
