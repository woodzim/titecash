"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useTransactions } from "@/hooks/use-transactions"
import {
  CATEGORIES,
  transactionInputSchema,
  type TransactionInput,
} from "@/lib/schemas/transaction"

function today() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

type Props = {
  onSuccess?: () => void
}

export function TransactionForm({ onSuccess }: Props) {
  const { addTransaction } = useTransactions()

  const form = useForm<TransactionInput>({
    resolver: zodResolver(transactionInputSchema),
    defaultValues: {
      description: "",
      type: "expense",
      category: "Operasional",
      date: today(),
    },
  })

  const { errors, isSubmitting } = form.formState

  async function onSubmit(values: TransactionInput) {
    try {
      await addTransaction(values)
      toast.success("Transaksi tersimpan")
      form.reset()
      onSuccess?.()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal menyimpan transaksi")
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <FieldGroup>
        <Field data-invalid={!!errors.description}>
          <FieldLabel htmlFor="description">Keterangan</FieldLabel>
          <Input
            id="description"
            placeholder="Contoh: Penjualan produk A"
            aria-invalid={!!errors.description}
            {...form.register("description")}
          />
          <FieldError errors={[errors.description]} />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field data-invalid={!!errors.type}>
            <FieldLabel htmlFor="type">Jenis</FieldLabel>
            <Controller
              control={form.control}
              name="type"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="type" className="w-full" aria-invalid={!!errors.type}>
                    <SelectValue placeholder="Pilih jenis" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Pemasukan</SelectItem>
                    <SelectItem value="expense">Pengeluaran</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError errors={[errors.type]} />
          </Field>

          <Field data-invalid={!!errors.category}>
            <FieldLabel htmlFor="category">Kategori</FieldLabel>
            <Controller
              control={form.control}
              name="category"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="category" className="w-full" aria-invalid={!!errors.category}>
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError errors={[errors.category]} />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field data-invalid={!!errors.amount}>
            <FieldLabel htmlFor="amount">Nominal (Rp)</FieldLabel>
            <Input
              id="amount"
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="0"
              aria-invalid={!!errors.amount}
              {...form.register("amount", { valueAsNumber: true })}
            />
            <FieldError errors={[errors.amount]} />
          </Field>

          <Field data-invalid={!!errors.date}>
            <FieldLabel htmlFor="date">Tanggal</FieldLabel>
            <Input id="date" type="date" aria-invalid={!!errors.date} {...form.register("date")} />
            <FieldError errors={[errors.date]} />
          </Field>
        </div>
      </FieldGroup>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" />}
        Simpan transaksi
      </Button>
    </form>
  )
}
