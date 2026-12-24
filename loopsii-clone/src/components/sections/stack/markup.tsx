// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function StackMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} id="kenapa-titecash" className="stack relative z-2 pt-120 pb-70 l:pt-100 s:pt-80">
      <div className="container max-w-none px-cont">
        <div className="flex flex-col items-center gap-45 text-center l:gap-24 s:gap-16">
          <p className="stack_note text-note font-hand">
            biaya rekap manual
          </p>
          <h2 className="h2 stack_title max-w-820 l:max-w-560 s:max-w-335">
            Alur keuangan Anda tidak seharusnya semahal ini
          </h2>
        </div>
      </div>
      <div className="stack_grid relative mx-auto mt-64 l:mt-60 s:mt-40">
        <div className="stack_cells absolute inset-0 grid">
          <div className="stack_lines absolute inset-0" aria-hidden="true">
            <div>
              <span className="stack_vline" style={{ "--i": "1" }} />
              <span className="stack_vline" style={{ "--i": "2" }} />
              <span className="stack_vline" style={{ "--i": "3" }} />
              <span className="stack_vline" style={{ "--i": "4" }} />
              <span className="stack_vline" style={{ "--i": "5" }} />
              <span className="stack_vline" style={{ "--i": "6" }} />
              <span className="stack_vline" style={{ "--i": "7" }} />
            </div>
            <div>
              <span className="stack_hline" style={{ "--i": "0" }} />
              <span className="stack_hline" style={{ "--i": "1" }} />
              <span className="stack_hline" style={{ "--i": "2" }} />
              <span className="stack_hline" style={{ "--i": "3" }} />
              <span className="stack_hline" style={{ "--i": "4" }} />
              <span className="stack_hline" style={{ "--i": "5" }} />
              <span className="stack_hline" style={{ "--i": "6" }} />
              <span className="stack_hline" style={{ "--i": "7" }} />
              <span className="stack_hline" style={{ "--i": "8" }} />
              <span className="stack_hline" style={{ "--i": "9" }} />
              <span className="stack_hline" style={{ "--i": "10" }} />
              <span className="stack_hline" style={{ "--i": "11" }} />
              <span className="stack_hline" style={{ "--i": "12" }} />
            </div>
            <span className="stack_tail" />
          </div>
          <div className="stack_app relative flex size-230 flex-col justify-between place-self-center rounded-20 bg-white py-16 pr-24 pl-20 col-start-1 row-start-1" data-app="chat" data-price="0.8" data-brands={"[[\"Chat & email\", 0.8], [\"Grup chat\", 0.9], [\"Email kantor\", 1.0]]"}>
            <div className="flex flex-col gap-16">
              <span className="flex size-40 items-center justify-center rounded-12 bg-sage text-[#001e48]">
                <svg className="size-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5h-7l-4.5 3v-3H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5z" /><path d="M8 10h8M8 13h5" />
                </svg>
              </span>
              <div className="flex flex-col gap-2 whitespace-nowrap">
                <p className="stack_app-name stack_swap" translate="no">
                  <span className="stack_swap-in">
                    Chat &amp; email
                  </span>
                </p>
                <p className="stack_app-role">
                  Approval manual
                </p>
              </div>
            </div>
            <p className="stack_figure stack_app-price stack_swap whitespace-nowrap" translate="no">
              <span className="stack_swap-in">
                Rp0,8 jt/thn
              </span>
            </p>
          </div>
          <div className="stack_app relative flex size-230 flex-col justify-between place-self-center rounded-20 bg-white py-16 pr-24 pl-20 col-start-3 row-start-1 s:col-start-2" data-app="invoice" data-price="1.8" data-brands={"[[\"Tools invoice\", 1.8], [\"Template invoice\", 2.0], [\"Aplikasi tagihan\", 2.4]]"}>
            <div className="flex flex-col gap-16">
              <span className="flex size-40 items-center justify-center rounded-12 bg-steel text-[#001e48]">
                <svg className="size-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 3.5h7l4 4v13H7a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 7 3.5z" /><path d="M14 3.5v4h4M9 12h6M9 15.5h6" />
                </svg>
              </span>
              <div className="flex flex-col gap-2 whitespace-nowrap">
                <p className="stack_app-name stack_swap" translate="no">
                  <span className="stack_swap-in">
                    Tools invoice
                  </span>
                </p>
                <p className="stack_app-role">
                  Tagihan &amp; piutang
                </p>
              </div>
            </div>
            <p className="stack_figure stack_app-price stack_swap whitespace-nowrap" translate="no">
              <span className="stack_swap-in">
                Rp1,8 jt/thn
              </span>
            </p>
          </div>
          <div className="stack_app relative flex size-230 flex-col justify-between place-self-center rounded-20 bg-white py-16 pr-24 pl-20 col-start-2 row-start-2 s:col-start-1" data-app="akuntansi" data-price="4.2" data-brands={"[[\"Software akuntansi\", 4.2], [\"Akuntansi desktop\", 4.5], [\"Akuntansi online\", 4.8]]"}>
            <div className="flex flex-col gap-16">
              <span className="flex size-40 items-center justify-center rounded-12 bg-main text-[#001e48]">
                <svg className="size-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="5" y="3.5" width="14" height="17" rx="2" /><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" />
                </svg>
              </span>
              <div className="flex flex-col gap-2 whitespace-nowrap">
                <p className="stack_app-name stack_swap" translate="no">
                  <span className="stack_swap-in">
                    Software akuntansi
                  </span>
                </p>
                <p className="stack_app-role">
                  Jurnal &amp; laporan
                </p>
              </div>
            </div>
            <p className="stack_figure stack_app-price stack_swap whitespace-nowrap" translate="no">
              <span className="stack_swap-in">
                Rp4,2 jt/thn
              </span>
            </p>
          </div>
          <div className="stack_app relative flex size-230 flex-col justify-between place-self-center rounded-20 bg-white py-16 pr-24 pl-20 col-start-4 row-start-2 s:col-start-2" data-app="spreadsheet" data-price="1.2" data-brands={"[[\"Spreadsheet\", 1.2], [\"Spreadsheet online\", 1.3], [\"Spreadsheet cloud\", 1.5]]"}>
            <div className="flex flex-col gap-16">
              <span className="flex size-40 items-center justify-center rounded-12 bg-coral text-[#001e48]">
                <svg className="size-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 9.5h16M4 14.5h16M9.5 4v16" />
                </svg>
              </span>
              <div className="flex flex-col gap-2 whitespace-nowrap">
                <p className="stack_app-name stack_swap" translate="no">
                  <span className="stack_swap-in">
                    Spreadsheet
                  </span>
                </p>
                <p className="stack_app-role">
                  Rekap kas &amp; nota
                </p>
              </div>
            </div>
            <p className="stack_figure stack_app-price stack_swap whitespace-nowrap" translate="no">
              <span className="stack_swap-in">
                Rp1,2 jt/thn
              </span>
            </p>
          </div>
          <div className="stack_app relative flex size-230 flex-col justify-between place-self-center rounded-20 bg-white py-16 pr-24 pl-20 col-start-3 row-start-3 s:col-start-1" data-app="payroll" data-price="3.6" data-brands={"[[\"Aplikasi payroll\", 3.6], [\"Aplikasi HR\", 4.2], [\"Software gaji\", 3.9]]"}>
            <div className="flex flex-col gap-16">
              <span className="flex size-40 items-center justify-center rounded-12 bg-apricot text-[#001e48]">
                <svg className="size-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="9" cy="8.5" r="3" /><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 6M17.5 14.5a5.5 5.5 0 0 1 3 5" />
                </svg>
              </span>
              <div className="flex flex-col gap-2 whitespace-nowrap">
                <p className="stack_app-name stack_swap" translate="no">
                  <span className="stack_swap-in">
                    Aplikasi payroll
                  </span>
                </p>
                <p className="stack_app-role">
                  Gaji &amp; tunjangan
                </p>
              </div>
            </div>
            <p className="stack_figure stack_app-price stack_swap whitespace-nowrap" translate="no">
              <span className="stack_swap-in">
                Rp3,6 jt/thn
              </span>
            </p>
          </div>
          <div className="stack_app relative flex size-230 flex-col justify-between place-self-center rounded-20 bg-white py-16 pr-24 pl-20 col-start-1 row-start-3 s:col-start-2" data-app="pajak" data-price="2.4" data-brands={"[[\"Aplikasi pajak\", 2.4], [\"Software PPh\", 2.6], [\"Pelaporan pajak\", 2.8]]"}>
            <div className="flex flex-col gap-16">
              <span className="flex size-40 items-center justify-center rounded-12 bg-sky text-[#001e48]">
                <svg className="size-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 3.5h12v17l-2.5-1.6-2.5 1.6-2.5-1.6-2.5 1.6L6 20.5z" /><path d="M9.5 14.5l5-5M9.75 9.75h.01M14.25 14.25h.01" />
                </svg>
              </span>
              <div className="flex flex-col gap-2 whitespace-nowrap">
                <p className="stack_app-name stack_swap" translate="no">
                  <span className="stack_swap-in">
                    Aplikasi pajak
                  </span>
                </p>
                <p className="stack_app-role">
                  PPh &amp; pelaporan
                </p>
              </div>
            </div>
            <p className="stack_figure stack_app-price stack_swap whitespace-nowrap" translate="no">
              <span className="stack_swap-in">
                Rp2,4 jt/thn
              </span>
            </p>
          </div>
          <svg className="stack_links pointer-events-none absolute top-0 left-0" viewBox="0 0 400 300" fill="none" aria-hidden="true">
            <g className="stack_link" data-link="invoice-spreadsheet">
              <path d="M299 62C327 62 350 79 350 100" />
              <path d="M348.1 96.5L350 100L351.9 96.5" />
            </g>
            <g className="stack_link" data-link="chat-akuntansi">
              <path d="M99 62C127 62 150 79 150 100" />
              <path d="M148.1 96.5L150 100L151.9 96.5" />
            </g>
            <g className="stack_link" data-link="payroll-spreadsheet">
              <path d="M299 238C327 238 350 221 350 200" />
              <path d="M348.1 203.5L350 200L351.9 203.5" />
            </g>
            <g className="stack_link" data-link="spreadsheet-akuntansi">
              <path d="M301 155C272 192 228 192 199 155" />
              <path d="M199.7 158.9L199 155L202.7 156.6" />
            </g>
          </svg>
          <p className="stack_link-note pointer-events-none font-hand col-start-4 row-start-1 self-start mt-16 ml-18" data-link="invoice-spreadsheet" aria-hidden="true">
            salin nota
            <br />
            ke spreadsheet lagi
          </p>
          <p className="stack_link-note pointer-events-none font-hand col-start-2 row-start-1 self-start mt-16 ml-18" data-link="chat-akuntansi" aria-hidden="true">
            minta approval
            <br />
            lewat chat
          </p>
          <p className="stack_link-note pointer-events-none font-hand col-start-4 row-start-3 self-end mb-16 ml-18" data-link="payroll-spreadsheet" aria-hidden="true">
            rekap gaji
            <br />
            dari aplikasi payroll
          </p>
          <p className="stack_link-note pointer-events-none font-hand col-start-3 row-start-2 self-start justify-self-center mt-22 text-center" data-link="spreadsheet-akuntansi" aria-hidden="true">
            ketik ulang jurnal
            <br />
            di software akuntansi
          </p>
          <p className="stack_stat col-start-6 row-start-2 flex flex-col justify-end pb-8 pl-20 l:col-start-2 l:row-start-4 s:col-start-1">
            <span className="stack_stat-num" translate="no">
              <span className="stack_figure">
                {"Rp "}
              </span>
              <span data-total="">
                14
              </span>
              <span className="stack_figure">
                {" jt"}
              </span>
              <span className="stack_stat-plus" data-plus="">
                +
              </span>
            </span>
            <span className="stack_figure stack_stat-label">
              setahun
            </span>
          </p>
          <p className="stack_stat col-start-8 row-start-2 flex flex-col justify-end pb-8 pl-20 l:col-start-4 l:row-start-4 s:col-start-2">
            <span className="stack_stat-num" translate="no">
              <span data-logins="">
                6
              </span>
              <span className="stack_stat-plus" data-plus="">
                +
              </span>
            </span>
            <span className="stack_figure stack_stat-label" data-logins-label="">
              <span data-form="one" hidden>
                login
              </span>
              <span data-form="many">
                login
              </span>
            </span>
          </p>
          <div className="stack_sync relative col-start-7 row-start-3 flex items-end pb-7 pl-20 l:col-start-3 l:row-start-5 s:col-start-1">
            <p className="stack_figure stack_sync-text">
              yang harus
              <br />
              Anda
              <br />
              sinkronkan
            </p>
            <span className="stack_dot stack_dot--tl" aria-hidden="true" />
            <span className="stack_dot stack_dot--bl" aria-hidden="true" />
            <span className="stack_dot stack_dot--tr" aria-hidden="true" />
          </div>
          <div className="stack_side col-span-2 col-start-1 row-span-4 row-start-5 mr-24 justify-self-end text-right l:row-span-1 l:row-start-6 l:self-center s:col-span-1 s:mr-12">
            <p className="stack_side-text">
              <span className="stack_line">
                <span className="stack_line-in">
                  Semua alat Anda,
                </span>
              </span>
              <span className="stack_line">
                <span className="stack_line-in">
                  di satu platform
                </span>
              </span>
            </p>
          </div>
          <div className="stack_side col-span-2 col-start-7 row-span-4 row-start-5 ml-25 justify-self-start l:col-start-3 l:row-span-1 l:row-start-6 l:self-center s:col-span-1 s:col-start-2 s:ml-12">
            <p className="stack_side-text">
              <span className="stack_line">
                <span className="stack_line-in">
                  Semuanya,
                </span>
              </span>
              <span className="stack_line">
                <span className="stack_line-in">
                  saling terhubung.
                </span>
              </span>
            </p>
          </div>
          <div className="stack_loop pointer-events-none absolute">
            <svg className="stack_mark" viewBox="0 0 1079.95 851.99" fill="none" aria-hidden="true">
              <path d="M1006.39 709.14L1006.29 709.25L1006.08 709.41C1001.07 713.99 995.85 718.31 990.37 722.43L990 722.74C953.21 750.42 907.14 767.23 855.74 767.23L622.12 767.23C462.56 767.23 318.65 671.4 257.19 524.17C184.18 349.48 111.18 174.74 38.17 0L406.16 0C425.55 46.49 457.97 84.81 498.19 111.59C538.36 138.27 586.27 153.39 636.62 153.39L935.71 153.39L971.76 239.79L506.36 239.79C567.77 386.86 629.18 533.87 690.65 680.89L788.01 680.89C738.61 562.65 689.22 444.37 639.78 326.13L1007.82 326.13C1026.06 369.73 1044.24 413.27 1062.48 456.86C1101.22 549.69 1072.71 648.58 1006.39 709.14Z" fill="#05398B" />
              <path d="M884.79 809.82L884.79 809.82C851.84 837.08 810.42 851.99 767.66 851.99L597.19 851.99C504.99 851.99 416.01 824.58 339.79 772.71C263.57 720.85 205.37 648.1 171.53 562.34L11.04 176.41C-3.62 141.15 -3.68 101.51 10.86 66.21L210.75 546.84C273.79 706.61 425.45 809.82 597.19 809.82Z" fill="#FF8827" />
            </svg>
            <svg className="stack_ring" viewBox="0 0 478 478" fill="none" aria-hidden="true">
              <circle cx="239" cy="239" r="238" stroke="currentColor" strokeWidth="2" pathLength="150" strokeDasharray="1 1" />
            </svg>
            <p className="stack_hub">
              <span className="stack_pill stack_pill--hub">
                Kas Kecil
              </span>
            </p>
            <span className="stack_node" style={{ "--x": "0", "--y": "-238" }}>
              <span className="stack_pill">
                Pengajuan
              </span>
            </span>
            <span className="stack_node" style={{ "--x": "206.11", "--y": "-119" }}>
              <span className="stack_pill">
                Approval
              </span>
            </span>
            <span className="stack_node" style={{ "--x": "206.11", "--y": "119" }}>
              <span className="stack_pill">
                Jurnal
              </span>
            </span>
            <span className="stack_node" style={{ "--x": "0", "--y": "238" }}>
              <span className="stack_pill">
                Payroll
              </span>
            </span>
            <span className="stack_node" style={{ "--x": "-206.11", "--y": "119" }}>
              <span className="stack_pill">
                Invoice
              </span>
            </span>
            <span className="stack_node" style={{ "--x": "-206.11", "--y": "-119" }}>
              <span className="stack_pill">
                Pajak
              </span>
            </span>
          </div>
          <div className="stack_badge flex size-100 items-center justify-center place-self-center rounded-20 bg-[#05398b] text-white col-span-2 col-start-4 row-start-7 l:col-start-2 l:row-start-10 s:col-start-1 s:row-start-9" aria-hidden="true">
            <svg className="w-60" viewBox="0 0 1079.95 851.99" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M1006.39 709.14L1006.29 709.25L1006.08 709.41C1001.07 713.99 995.85 718.31 990.37 722.43L990 722.74C953.21 750.42 907.14 767.23 855.74 767.23L622.12 767.23C462.56 767.23 318.65 671.4 257.19 524.17C184.18 349.48 111.18 174.74 38.17 0L406.16 0C425.55 46.49 457.97 84.81 498.19 111.59C538.36 138.27 586.27 153.39 636.62 153.39L935.71 153.39L971.76 239.79L506.36 239.79C567.77 386.86 629.18 533.87 690.65 680.89L788.01 680.89C738.61 562.65 689.22 444.37 639.78 326.13L1007.82 326.13C1026.06 369.73 1044.24 413.27 1062.48 456.86C1101.22 549.69 1072.71 648.58 1006.39 709.14Z" />
              <path d="M884.79 809.82L884.79 809.82C851.84 837.08 810.42 851.99 767.66 851.99L597.19 851.99C504.99 851.99 416.01 824.58 339.79 772.71C263.57 720.85 205.37 648.1 171.53 562.34L11.04 176.41C-3.62 141.15 -3.68 101.51 10.86 66.21L210.75 546.84C273.79 706.61 425.45 809.82 597.19 809.82Z" />
              <path d="M1006.4 709.14L1006.29 709.25L1006.08 709.41L990.37 722.43L990 722.74Z" />
            </svg>
          </div>
          <span className="stack_stem self-end justify-self-center col-span-2 col-start-4 row-start-7 l:col-start-2 l:row-start-10 s:col-start-1 s:row-start-9" aria-hidden="true" />
          <span className="stack_stem-dot self-end justify-self-center col-span-2 col-start-4 row-start-7 l:col-start-2 l:row-start-10 s:col-start-1 s:row-start-9" aria-hidden="true" />
          <div className="stack_app stack_app--offer relative col-span-2 col-start-4 row-start-8 flex h-232 w-472 flex-col items-center justify-between place-self-center rounded-20 bg-white pt-29 pb-16 text-center l:col-start-2 l:row-start-11 s:col-start-1 s:row-start-10">
            <div className="flex flex-col gap-1 whitespace-nowrap">
              <p className="stack_figure" translate="no">
                TiteCash
              </p>
              <p className="stack_app-name">
                Semua di atas
              </p>
            </div>
            <p className="stack_stat-num whitespace-nowrap" translate="no">
              <span className="stack_figure">
                Rp
              </span>
              <span data-offer-price="2.99">
                2,99
              </span>
              <span className="stack_figure">
                {" jt/thn"}
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="container max-w-none px-cont">
        <div className="stack_cta mt-40 flex items-center gap-120 rounded-60 bg-main px-80 py-70 shadow-[0_4px_90px_rgba(0,0,0,0.05)] l:flex-col l:items-start l:gap-40 l:rounded-30 l:p-40 s:gap-24 s:rounded-20 s:p-20">
          <div className="w-690 shrink-0 l:w-auto">
            <h3 className="stack_cta-title max-w-599 l:max-w-480">
              Mulai tanpa biaya, naik paket kapan saja
            </h3>
          </div>
          <div className="flex w-914 flex-col items-center pt-60 l:w-auto l:items-start l:pt-0">
            <div className="flex flex-col items-start gap-30 l:gap-24">
              <p className="text-lead-semi max-w-706">
                Mulai dari paket Starter gratis, lalu pilih paket berbayar sesuai skala operasional perusahaan. Tanpa biaya tersembunyi.
              </p>
              <a data-module="Button" data-track="stack-signup" href="#" className="btn flex flex-row">
                <div className="btn_arrow-parent flex justify-center items-center text-white relative">
                  <div className="btn_arrow-icon aspect-square relative z-2 w-12">
                    <svg width="100%" height="100%" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                    </svg>
                    <svg width="100%" height="100%" className="absolute inset-0 text-black" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="btn_arrow-bg absolute inset-0 z-0">
                    <div className="btn_bg-solid absolute inset-0 bg-black" />
                    <div className="btn_bg-item absolute inset-0 bg-sage" />
                    <div className="btn_bg-item absolute inset-0 bg-sky" />
                    <div className="btn_bg-item absolute inset-0 bg-apricot" />
                    <div className="btn_bg-item absolute inset-0 bg-white" />
                  </div>
                </div>
                <div className="btn_text-wrapper px-30 py-18 text-white rounded-full relative">
                  <div className="btn_text relative z-2">
                    Mulai Gratis
                  </div>
                  <div className="btn_text-bg absolute inset-0 z-0">
                    <div className="btn_bg-solid absolute rounded-full inset-0 bg-black" />
                    <div className="btn_bg-item absolute rounded-full bg-sage" />
                    <div className="btn_bg-item absolute rounded-full bg-sky" />
                    <div className="btn_bg-item absolute rounded-full bg-apricot" />
                    <div className="btn_bg-item absolute rounded-full bg-white" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
