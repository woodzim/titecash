// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
/* eslint-disable @next/next/no-img-element -- src diganti JS saat tumpukan map berputar */
import type { Ref } from "react"

export function FoldersMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="folders relative z-2 py-section l:pt-144 l:pb-100 s:pt-100">
      <div className="container max-w-none px-cont">
        <div className="flex items-stretch gap-20 l:flex-col l:gap-10">
          <div className="folders_card flex flex-1 flex-col items-start gap-20 rounded-20 bg-white p-30 l:rounded-30">
            <h2 className="h3 max-w-428">
              {" Kembali fokus mengembangkan bisnis "}
            </h2>
            <div className="folders_side flex flex-1 flex-col items-start justify-between gap-60 self-stretch">
              <p className="folders_text text-xl max-w-491 font-medium leading-1.4 tracking-[-0.03em]">
                TiteCash mengurus sisanya. Atur sekali, lalu biarkan alur keuangan berjalan setiap hari.
              </p>
              <a data-module="Button" data-track="folders-signup" href="#" className="btn flex flex-row">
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
                    <div className="btn_bg-item absolute inset-0 bg-main" />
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
                    <div className="btn_bg-item absolute rounded-full bg-main" />
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="folders_tile relative aspect-[910/812] w-910 shrink-0 overflow-clip rounded-20 bg-white l:w-full l:rounded-30 s:rounded-15">
            <div className="folders_stack absolute inset-0">
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "-240" }}>
                <img className="h-full w-full -scale-x-100" src="/folders/folder-207.svg" alt="" />
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "-152" }}>
                <img className="h-full w-full" src="/folders/folder-208.svg" alt="" />
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "-64" }}>
                <img className="h-full w-full -scale-x-100" src="/folders/folder-209.svg" alt="" />
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "24" }}>
                <img className="h-full w-full -scale-x-100" src="/folders/folder-204.svg" alt="" />
                <span className="folders_label absolute top-21 font-hand" style={{ "--x": "728" }}>
                  Dokumen
                </span>
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "112" }}>
                <img className="h-full w-full" src="/folders/folder-205.svg" alt="" />
                <span className="folders_label absolute top-21 font-hand" style={{ "--x": "410" }}>
                  Nota
                </span>
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "200" }}>
                <img className="h-full w-full -scale-x-100" src="/folders/folder-206.svg" alt="" />
                <span className="folders_label absolute top-21 font-hand" style={{ "--x": "101" }}>
                  Invoice
                </span>
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "288" }}>
                <img className="h-full w-full -scale-x-100" src="/folders/folder-207.svg" alt="" />
                <span className="folders_label absolute top-21 font-hand" style={{ "--x": "728" }}>
                  Slip Gaji
                </span>
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "376" }}>
                <img className="h-full w-full" src="/folders/folder-208.svg" alt="" />
                <span className="folders_label absolute top-21 font-hand" style={{ "--x": "410" }}>
                  Laporan
                </span>
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "464" }}>
                <img className="h-full w-full -scale-x-100" src="/folders/folder-209.svg" alt="" />
                <span className="folders_label absolute top-21 font-hand" style={{ "--x": "101" }}>
                  Dokumen
                </span>
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "552" }}>
                <img className="h-full w-full -scale-x-100" src="/folders/folder-204.svg" alt="" />
                <span className="folders_label absolute top-21 font-hand" style={{ "--x": "728" }}>
                  Nota
                </span>
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "640" }}>
                <img className="h-full w-full" src="/folders/folder-205.svg" alt="" />
                <span className="folders_label absolute top-21 font-hand" style={{ "--x": "410" }}>
                  Invoice
                </span>
              </div>
              <div className="folders_item absolute left-0 h-338 w-910" style={{ "--top": "728" }}>
                <img className="h-full w-full" src="/folders/folder-196.svg" alt="" />
                <span className="folders_label absolute top-21 font-hand" style={{ "--x": "101" }}>
                  Slip Gaji
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
