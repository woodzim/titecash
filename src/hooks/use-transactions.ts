"use client"

import useSWR from "swr"
import { postJson } from "@/lib/fetcher"
import type { Transaction, TransactionInput } from "@/lib/schemas/transaction"

export const TRANSACTIONS_KEY = "/api/transactions"

export function useTransactions() {
  const { data, error, isLoading, mutate } = useSWR<Transaction[]>(TRANSACTIONS_KEY)

  async function addTransaction(input: TransactionInput) {
    const created = await postJson<Transaction>(TRANSACTIONS_KEY, input)
    await mutate()
    return created
  }

  return { transactions: data, error, isLoading, addTransaction }
}
