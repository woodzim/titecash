import { LayoutDashboard, NotebookPen, ReceiptText, type LucideIcon } from "lucide-react"

export type NavItem = {
  title: string
  href: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Transaksi", href: "/transaksi", icon: ReceiptText },
  { title: "Catatan", href: "/catatan", icon: NotebookPen },
]
