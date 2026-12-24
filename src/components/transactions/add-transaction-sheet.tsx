"use client"

import { Plus } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { TransactionForm } from "@/components/transactions/transaction-form"

export function AddTransactionSheet() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button>
          <Plus />
          Tambah transaksi
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Transaksi baru</SheetTitle>
          <SheetDescription>Catat pemasukan atau pengeluaran.</SheetDescription>
        </SheetHeader>
        {/* Form hanya dipasang saat sheet terbuka, jadi tanggal default selalu hari ini. */}
        <div className="px-4 pb-4">
          <TransactionForm onSuccess={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
