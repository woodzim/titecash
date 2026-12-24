import type { Transaction } from "@/lib/schemas/transaction"

export function summarize(transactions: Transaction[]) {
  let income = 0
  let expense = 0
  for (const t of transactions) {
    if (t.type === "income") income += t.amount
    else expense += t.amount
  }
  return { income, expense, balance: income - expense, count: transactions.length }
}

/** Total pemasukan & pengeluaran per bulan ("YYYY-MM"), urut naik. */
export function monthlyTotals(transactions: Transaction[]) {
  const map = new Map<string, { income: number; expense: number }>()
  for (const t of transactions) {
    const month = t.date.slice(0, 7)
    const row = map.get(month) ?? { income: 0, expense: 0 }
    row[t.type] += t.amount
    map.set(month, row)
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, v]) => ({ month, ...v }))
}

/** Total pengeluaran per kategori, terbesar dulu. */
export function expenseByCategory(transactions: Transaction[]) {
  const map = new Map<string, number>()
  for (const t of transactions) {
    if (t.type !== "expense") continue
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount)
  }
  return [...map.entries()]
    .sort(([, a], [, b]) => b - a)
    .map(([category, total]) => ({ category, total }))
}
