// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function DistractionMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="distraction relative z-3 flex flex-col overflow-clip h-[calc(var(--screen-h)*3)] -mt-(--screen-h) z-2 l:mt-0 s:h-[calc(var(--screen-h)*2.3)]">
      <div className="container max-w-none distraction_wrapper sticky top-0 h-(--screen-h) h2 flex justify-center items-center bg-black text-grey px-cont" data-scrollbar-dark="true">
        <canvas className="distraction_photo pointer-events-none absolute inset-0 size-full" data-src="procedural:blurred-silhouette" aria-hidden="true" />
        <div className="title_wrapper flex flex-col justify-between relative p-40 min-w-1220 l:p-20 l:min-w-600 s:min-w-0">
          <p className="h2 max-w-620 self-start l:max-w-510 s:max-w-260">
            Terlalu banyak hal yang menyita perhatian
          </p>
          <p className="h2 max-w-620 self-end text-right l:max-w-563 -mt-[1em] l:mt-120 s:mt-40 s:max-w-290">
            dari pekerjaan yang benar‑benar penting
          </p>
          <div className="pointer-events-none absolute inset-0">
            <div className="-right-1/2 -left-1/2 top-0 absolute h-px bg-current/20" />
            <div className="-right-1/2 -left-1/2 bottom-0 absolute h-px bg-current/20" />
            <div className="-top-[100vh] -bottom-[100vh] left-0 absolute w-px bg-current/20" />
            <div className="-top-[100vh] -bottom-[100vh] right-0 absolute w-px bg-current/20" />
            <div className="absolute left-0 top-0 -ml-4 -mt-4 size-8 bg-current s:-ml-3 s:-mt-3 s:size-6" />
            <div className="absolute right-0 top-0 -mr-4 -mt-4 size-8 bg-current s:-mr-3 s:-mt-3 s:size-6" />
            <div className="absolute right-0 bottom-0 -mr-4 -mb-4 size-8 bg-current s:-mr-3 s:-mb-3 s:size-6" />
            <div className="absolute left-0 bottom-0 -ml-4 -mb-4 size-8 bg-current s:-ml-3 s:-mb-3 s:size-6" />
          </div>
        </div>
        <div className="flex items-stretch justify-center gap-10 self-center absolute left-1/2 top-1/2 -translate-1/2 l:w-600 s:w-286">
          <div className="parenthesis_parent absolute left-1/2 top-1/2 -translate-1/2 flex gap-20 s:gap-8">
            <div className="parenthesis_wrapper">
              <span className="block parenthesis">
                (
              </span>
            </div>
            <div className="parenthesis_wrapper">
              <span className="block parenthesis">
                )
              </span>
            </div>
          </div>
          <div className="distraction_tags flex max-w-818 flex-wrap justify-center gap-10 l:max-w-600 s:max-w-286 s:gap-4">
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Nota reimbursement hilang
            </span>
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Saldo kas tidak cocok
            </span>
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Siapa yang belum approve?
            </span>
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Rekap gaji manual lagi
            </span>
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Invoice sudah dikirim?
            </span>
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Jurnal belum diposting
            </span>
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              PPh 21 jatuh tempo?
            </span>
            <span data-tag-origin className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Laporan bulan lalu di mana?
            </span>
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Masuk ke akun apa?
            </span>
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Kejar tanda tangan lagi
            </span>
            <span className="inner-tag flex h-60 items-center justify-center whitespace-nowrap rounded-full border border-black bg-grey px-30 text-tag font-semibold text-black l:h-50 l:px-25 s:h-32 s:px-14">
              Lembur sudah dihitung?
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
