import { z } from "zod"

export const TRANSACTION_TYPES = ["income", "expense"] as const

export const CATEGORIES = [
  "Penjualan",
  "Gaji",
  "Operasional",
  "Belanja",
  "Transportasi",
  "Lainnya",
] as const

export const transactionInputSchema = z.object({
  description: z
    .string()
    .trim()
    .min(3, "Minimal 3 karakter")
    .max(100, "Maksimal 100 karakter"),
  category: z.enum(CATEGORIES, { error: "Pilih kategori" }),
  type: z.enum(TRANSACTION_TYPES, { error: "Pilih jenis transaksi" }),
  amount: z
    .number({ error: "Nominal wajib diisi" })
    .positive("Nominal harus lebih dari 0"),
  date: z.iso.date({ error: "Tanggal tidak valid" }),
})

export const transactionSchema = transactionInputSchema.extend({
  id: z.string(),
})

export type TransactionInput = z.infer<typeof transactionInputSchema>
export type Transaction = z.infer<typeof transactionSchema>
export type TransactionType = (typeof TRANSACTION_TYPES)[number]
export type Category = (typeof CATEGORIES)[number]
