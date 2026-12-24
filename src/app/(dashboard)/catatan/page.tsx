import type { Metadata } from "next"
import { PageHeader } from "@/components/layout/page-header"
import { NoteEditor } from "@/components/notes/note-editor"

export const metadata: Metadata = { title: "Catatan" }

export default function NotesPage() {
  return (
    <>
      <PageHeader title="Catatan" description="Editor teks dengan ekspor PDF" />
      <NoteEditor />
    </>
  )
}
