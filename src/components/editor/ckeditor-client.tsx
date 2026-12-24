"use client"

import { CKEditor } from "@ckeditor/ckeditor5-react"
import {
  Autoformat,
  BlockQuote,
  Bold,
  ClassicEditor,
  Essentials,
  Heading,
  Italic,
  Link,
  List,
  Paragraph,
  Underline,
  Undo,
  type EditorConfig,
} from "ckeditor5"
import "ckeditor5/ckeditor5.css"

const config: EditorConfig = {
  // Lisensi GPL gratis. Ganti dengan kunci komersial bila perlu.
  licenseKey: "GPL",
  plugins: [
    Essentials,
    Paragraph,
    Heading,
    Bold,
    Italic,
    Underline,
    Link,
    List,
    BlockQuote,
    Autoformat,
    Undo,
  ],
  toolbar: [
    "undo",
    "redo",
    "|",
    "heading",
    "|",
    "bold",
    "italic",
    "underline",
    "link",
    "|",
    "bulletedList",
    "numberedList",
    "blockQuote",
  ],
  heading: {
    options: [
      { model: "paragraph", title: "Paragraf", class: "ck-heading_paragraph" },
      { model: "heading2", view: "h2", title: "Judul", class: "ck-heading_heading2" },
      { model: "heading3", view: "h3", title: "Subjudul", class: "ck-heading_heading3" },
    ],
  },
}

export type RichTextEditorProps = {
  value: string
  onChange: (html: string) => void
  placeholder?: string
}

export default function CKEditorClient({ value, onChange, placeholder }: RichTextEditorProps) {
  return (
    <CKEditor
      editor={ClassicEditor}
      config={{ ...config, initialData: value, placeholder }}
      onChange={(_, editor) => onChange(editor.getData())}
    />
  )
}
