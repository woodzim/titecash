import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib"
import { formatDate, formatIDR } from "@/lib/format"
import type { Transaction } from "@/lib/schemas/transaction"
import { summarize } from "@/lib/summary"

const A4: [number, number] = [595.28, 841.89]
const MARGIN = 48
const INK = rgb(0.1, 0.1, 0.1)
const MUTED = rgb(0.4, 0.4, 0.4)
const RULE = rgb(0.85, 0.85, 0.85)

/** Font standar PDF hanya mendukung WinAnsi; buang karakter di luar itu. */
function safe(text: string) {
  return text
    .replace(/\u00a0/g, " ")
    .replace(/[\u2212\u2013\u2014]/g, "-")
    .replace(/[^\x20-\x7e\u00a0-\u00ff]/g, "")
}

function wrap(text: string, font: PDFFont, size: number, maxWidth: number) {
  const lines: string[] = []
  for (const paragraph of safe(text).split("\n")) {
    let line = ""
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word
      if (font.widthOfTextAtSize(next, size) > maxWidth && line) {
        lines.push(line)
        line = word
      } else {
        line = next
      }
    }
    lines.push(line)
  }
  return lines
}

function toBlob(bytes: Uint8Array) {
  return new Blob([bytes as BlobPart], { type: "application/pdf" })
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

/** Laporan transaksi dalam bentuk tabel sederhana. */
export async function createTransactionsReport(transactions: Transaction[]) {
  const doc = await PDFDocument.create()
  doc.setTitle("Laporan Transaksi TiteCash")
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)

  const cols = [
    { label: "Tanggal", x: MARGIN },
    { label: "Keterangan", x: MARGIN + 80 },
    { label: "Kategori", x: MARGIN + 290 },
    { label: "Nominal", x: A4[0] - MARGIN, right: true },
  ]

  let page: PDFPage = doc.addPage(A4)
  let y = A4[1] - MARGIN

  const text = (s: string, x: number, opts: { font?: PDFFont; size?: number; color?: typeof INK; right?: boolean } = {}) => {
    const f = opts.font ?? font
    const size = opts.size ?? 10
    const value = safe(s)
    const dx = opts.right ? f.widthOfTextAtSize(value, size) : 0
    page.drawText(value, { x: x - dx, y, size, font: f, color: opts.color ?? INK })
  }

  const header = () => {
    for (const c of cols) text(c.label, c.x, { font: bold, size: 9, color: MUTED, right: c.right })
    y -= 8
    page.drawLine({ start: { x: MARGIN, y }, end: { x: A4[0] - MARGIN, y }, thickness: 0.5, color: RULE })
    y -= 16
  }

  text("Laporan Transaksi", MARGIN, { font: bold, size: 18 })
  y -= 22
  const s = summarize(transactions)
  text(`Pemasukan ${formatIDR(s.income)}  ·  Pengeluaran ${formatIDR(s.expense)}  ·  Saldo ${formatIDR(s.balance)}`, MARGIN, { size: 10, color: MUTED })
  y -= 28
  header()

  for (const t of transactions) {
    if (y < MARGIN + 20) {
      page = doc.addPage(A4)
      y = A4[1] - MARGIN
      header()
    }
    const description = wrap(t.description, font, 10, 200)[0] ?? ""
    text(formatDate(t.date), cols[0].x)
    text(description, cols[1].x)
    text(t.category, cols[2].x)
    text(`${t.type === "income" ? "+" : "-"} ${formatIDR(t.amount)}`, cols[3].x, { right: true })
    y -= 18
  }

  return toBlob(await doc.save())
}

/** Dokumen teks dari isi editor (HTML diubah jadi teks polos). */
export async function createNotePdf(title: string, html: string) {
  const doc = await PDFDocument.create()
  doc.setTitle(title)
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)

  const container = document.createElement("div")
  container.innerHTML = html.replace(/<\/(p|h[1-6]|li|blockquote)>/gi, "</$1>\n")
  const body = container.textContent ?? ""

  const width = A4[0] - MARGIN * 2
  let page = doc.addPage(A4)
  let y = A4[1] - MARGIN

  for (const line of wrap(title, bold, 18, width)) {
    page.drawText(line, { x: MARGIN, y, size: 18, font: bold, color: INK })
    y -= 24
  }
  y -= 8

  for (const line of wrap(body, font, 11, width)) {
    if (y < MARGIN) {
      page = doc.addPage(A4)
      y = A4[1] - MARGIN
    }
    page.drawText(line, { x: MARGIN, y, size: 11, font, color: INK })
    y -= 16
  }

  return toBlob(await doc.save())
}
