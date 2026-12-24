import { connection } from "next/server"
import { createTransaction, listTransactions } from "@/lib/data/transactions"
import { transactionInputSchema } from "@/lib/schemas/transaction"

export async function GET() {
  // Data bisa berubah lewat POST, jadi jangan di-prerender saat build.
  await connection()
  return Response.json(listTransactions())
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = transactionInputSchema.safeParse(body)

  if (!parsed.success) {
    return Response.json(
      { message: "Data tidak valid", issues: parsed.error.issues },
      { status: 422 },
    )
  }

  return Response.json(createTransaction(parsed.data), { status: 201 })
}
