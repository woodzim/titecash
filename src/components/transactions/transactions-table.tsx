"use client"

import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  tableFeatures,
  useTable,
} from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatDate, formatIDR } from "@/lib/format"
import type { Transaction } from "@/lib/schemas/transaction"
import { cn } from "@/lib/utils"

// Semua input tabel di level modul supaya stabil (aturan TanStack Table v9).
const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, datetime: sortFn_datetime },
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
})

const helper = createColumnHelper<typeof features, Transaction>()

const columns = helper.columns([
  helper.accessor("date", {
    header: "Tanggal",
    cell: (info) => <span className="whitespace-nowrap">{formatDate(info.getValue())}</span>,
  }),
  helper.accessor("description", {
    header: "Keterangan",
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  helper.accessor("category", { header: "Kategori" }),
  helper.accessor("type", {
    header: "Jenis",
    cell: (info) =>
      info.getValue() === "income" ? (
        <Badge variant="secondary">Pemasukan</Badge>
      ) : (
        <Badge variant="outline">Pengeluaran</Badge>
      ),
  }),
  helper.accessor("amount", {
    header: "Nominal",
    enableGlobalFilter: false,
    cell: (info) => {
      const isIncome = info.row.original.type === "income"
      return (
        <span className="block text-right tabular-nums">
          {isIncome ? "+" : "−"} {formatIDR(info.getValue())}
        </span>
      )
    },
  }),
])

const EMPTY: Transaction[] = []

type Props = {
  data: Transaction[] | undefined
  isLoading?: boolean
  pageSize?: number
  searchable?: boolean
}

export function TransactionsTable({ data, isLoading, pageSize = 10, searchable = true }: Props) {
  const table = useTable({
    features,
    columns,
    data: data ?? EMPTY,
    globalFilterFn: "includesString",
    initialState: {
      sorting: [{ id: "date", desc: true }],
      pagination: { pageIndex: 0, pageSize },
    },
  })

  const { pagination, globalFilter } = table.state
  const filteredCount = table.getFilteredRowModel().rows.length

  return (
    <div className="flex flex-col gap-3">
      {searchable && (
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Cari transaksi"
            placeholder="Cari keterangan atau kategori…"
            className="pl-8"
            value={(globalFilter as string | undefined) ?? ""}
            onChange={(e) => table.setGlobalFilter(e.target.value)}
          />
        </div>
      )}

      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  const SortIcon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown
                  return (
                    <TableHead
                      key={header.id}
                      className={cn(header.column.id === "amount" && "text-right")}
                      aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined}
                    >
                      {header.isPlaceholder ? null : (
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className={cn(
                            "inline-flex items-center gap-1 hover:text-foreground",
                            header.column.id === "amount" && "ml-auto flex",
                          )}
                        >
                          <table.FlexRender header={header} />
                          <SortIcon className="size-3.5 opacity-60" />
                        </button>
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={columns.length}>
                    <Skeleton className="h-5 w-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                  Tidak ada transaksi.
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getAllCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>
          {filteredCount} transaksi · Halaman {pagination.pageIndex + 1} dari{" "}
          {Math.max(table.getPageCount(), 1)}
        </span>
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Halaman sebelumnya"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Halaman berikutnya"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  )
}
