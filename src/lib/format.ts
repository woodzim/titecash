const idr = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
})

const idrCompact = new Intl.NumberFormat("id-ID", {
  notation: "compact",
  maximumFractionDigits: 1,
})

const dateFmt = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

const monthFmt = new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: "UTC" })

export const formatIDR = (value: number) => idr.format(value)
export const formatCompact = (value: number) => `Rp ${idrCompact.format(value)}`
/** Menerima tanggal ISO "YYYY-MM-DD". */
export const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T00:00:00Z`))
/** Menerima "YYYY-MM". */
export const formatMonth = (ym: string) => monthFmt.format(new Date(`${ym}-01T00:00:00Z`))
