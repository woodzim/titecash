"use client"

import { FileDown } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { RichTextEditor } from "@/components/editor/rich-text-editor"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { createNotePdf, downloadBlob } from "@/lib/pdf"

const INITIAL_CONTENT =
  "<h2>Rencana keuangan</h2><p>Tulis catatan di sini. Gunakan <strong>toolbar</strong> untuk format teks.</p><ul><li>Target pemasukan bulan depan</li><li>Pengeluaran yang bisa dipangkas</li></ul>"

export function NoteEditor() {
  const [title, setTitle] = useState("Catatan keuangan")
  const [content, setContent] = useState(INITIAL_CONTENT)

  async function handleDownload() {
    try {
      const blob = await createNotePdf(title || "Catatan", content)
      downloadBlob(blob, `${(title || "catatan").toLowerCase().replace(/\s+/g, "-")}.pdf`)
    } catch {
      toast.error("Gagal membuat PDF")
    }
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <Field>
          <FieldLabel htmlFor="note-title">Judul</FieldLabel>
          <Input id="note-title" value={title} onChange={(e) => setTitle(e.target.value)} />
        </Field>
        <RichTextEditor value={content} onChange={setContent} placeholder="Mulai menulis…" />
      </CardContent>
      <CardFooter className="justify-end">
        <Button onClick={handleDownload}>
          <FileDown />
          Unduh PDF
        </Button>
      </CardFooter>
    </Card>
  )
}
