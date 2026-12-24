import type { Metadata } from "next"
import { DashboardView } from "@/components/dashboard/dashboard-view"
import { PageHeader } from "@/components/layout/page-header"

export const metadata: Metadata = { title: "Dashboard" }

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Ringkasan arus kas Anda" />
      <DashboardView />
    </>
  )
}
