import type { Transaction, TransactionInput } from "@/lib/schemas/transaction"

/**
 * Penyimpanan sementara di memori untuk contoh.
 * Data akan kembali ke awal setiap server di-restart. Ganti dengan database.
 */
const store: Transaction[] = [
  { id: "t01", date: "2026-07-03", description: "Penjualan produk A", category: "Penjualan", type: "income", amount: 12_500_000 },
  { id: "t02", date: "2026-07-10", description: "Sewa kantor Juli", category: "Operasional", type: "expense", amount: 4_000_000 },
  { id: "t03", date: "2026-07-25", description: "Gaji karyawan Juli", category: "Gaji", type: "expense", amount: 6_500_000 },
  { id: "t04", date: "2026-08-05", description: "Penjualan produk B", category: "Penjualan", type: "income", amount: 15_200_000 },
  { id: "t05", date: "2026-08-14", description: "Bensin & tol", category: "Transportasi", type: "expense", amount: 850_000 },
  { id: "t06", date: "2026-08-25", description: "Gaji karyawan Agustus", category: "Gaji", type: "expense", amount: 6_500_000 },
  { id: "t07", date: "2026-09-02", description: "Penjualan grosir", category: "Penjualan", type: "income", amount: 18_750_000 },
  { id: "t08", date: "2026-09-12", description: "Belanja bahan baku", category: "Belanja", type: "expense", amount: 5_300_000 },
  { id: "t09", date: "2026-09-25", description: "Gaji karyawan September", category: "Gaji", type: "expense", amount: 6_800_000 },
  { id: "t10", date: "2026-10-04", description: "Penjualan produk A", category: "Penjualan", type: "income", amount: 14_100_000 },
  { id: "t11", date: "2026-10-16", description: "Listrik & internet", category: "Operasional", type: "expense", amount: 1_250_000 },
  { id: "t12", date: "2026-10-25", description: "Gaji karyawan Oktober", category: "Gaji", type: "expense", amount: 6_800_000 },
  { id: "t13", date: "2026-11-06", description: "Penjualan online", category: "Penjualan", type: "income", amount: 21_400_000 },
  { id: "t14", date: "2026-11-18", description: "Belanja kemasan", category: "Belanja", type: "expense", amount: 2_100_000 },
  { id: "t15", date: "2026-11-25", description: "Gaji karyawan November", category: "Gaji", type: "expense", amount: 7_000_000 },
  { id: "t16", date: "2026-12-03", description: "Penjualan akhir tahun", category: "Penjualan", type: "income", amount: 26_900_000 },
  { id: "t17", date: "2026-12-11", description: "Servis kendaraan", category: "Transportasi", type: "expense", amount: 1_600_000 },
  { id: "t18", date: "2026-12-15", description: "Bunga deposito", category: "Lainnya", type: "income", amount: 450_000 },
  { id: "t19", date: "2026-12-20", description: "Sewa kantor Desember", category: "Operasional", type: "expense", amount: 4_000_000 },
]

export function listTransactions(): Transaction[] {
  return [...store].sort((a, b) => b.date.localeCompare(a.date))
}

export function createTransaction(input: TransactionInput): Transaction {
  const trx: Transaction = { id: crypto.randomUUID(), ...input }
  store.push(trx)
  return trx
}
