"use client"

import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"
import type { RichTextEditorProps } from "@/components/editor/ckeditor-client"

// CKEditor bergantung pada DOM, jadi tidak dirender di server.
const CKEditorClient = dynamic(() => import("@/components/editor/ckeditor-client"), {
  ssr: false,
  loading: () => <Skeleton className="h-[290px] w-full" />,
})

export function RichTextEditor(props: RichTextEditorProps) {
  return <CKEditorClient {...props} />
}
