// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function DashboardMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="dashboard relative z-3 pb-[calc(var(--section)+var(--spacing)*40)] min-[1024px]:hidden l:pb-100 s:pb-180">
      <div className="container max-w-none px-cont">
        <div className="dashboard_title flex items-center justify-center text-center text-black">
          <h2 className="h2">
            Karena itulah TiteCash hadir
          </h2>
        </div>
        <div className="dashboard_wrapper px-100 l:px-0 l:-mx-16 s:mx-0">
          <div className="dashboard_scene">
            <div className="dashboard_stage">
              <div className="dash-frame absolute inset-0 overflow-clip rounded-20 bg-white">
                <div className="absolute left-69 top-75 h-985 w-1862 bg-[#fafafa]" />
                <div className="dash-grid pointer-events-none absolute bottom-10 left-58 right-10 top-75" data-gap="44">
                  <canvas className="absolute left-0 top-0 block" />
                  <span className="absolute left-0 top-0 size-0" data-dash-corner="" />
                  <span className="absolute right-0 top-0 size-0" data-dash-corner="" />
                  <span className="absolute bottom-0 right-0 size-0" data-dash-corner="" />
                  <span className="absolute bottom-0 left-0 size-0" data-dash-corner="" />
                </div>
                <aside className="absolute left-10 top-0 flex h-1080 w-58 flex-col bg-[#efefef]">
                  <div className="flex h-75 items-center px-19 pt-10">
                    <img className="size-20 max-w-none" src="/dashboard/logo-mark.svg" alt="" width="1080" height="852" />
                  </div>
                  <div className="p-10">
                    <div className="flex h-41 w-full items-center rounded-10 border border-solid border-[#e7e7e7] px-8">
                      <img className="size-19" src="/dashboard/icon-search.svg" alt="" />
                    </div>
                  </div>
                  <nav className="flex flex-1 flex-col gap-5 p-10">
                    <span className="flex h-41 items-center rounded-10 px-10 bg-[#e2e2e2]">
                      <img className="size-19 shrink-0" src="/dashboard/icon-home.svg" alt="" />
                    </span>
                    <span className="flex h-41 items-center rounded-10 px-10">
                      <img className="size-19 shrink-0" src="/dashboard/icon-timer.svg" alt="" />
                    </span>
                    <span className="flex h-41 items-center rounded-10 px-10">
                      <img className="size-19 shrink-0" src="/dashboard/icon-blocks.svg" alt="" />
                    </span>
                    <span className="flex h-41 items-center rounded-10 px-10">
                      <img className="size-19 shrink-0" src="/dashboard/icon-users.svg" alt="" />
                    </span>
                    <span className="flex h-41 items-center rounded-10 px-10">
                      <img className="size-19 shrink-0" src="/dashboard/icon-play.svg" alt="" />
                    </span>
                  </nav>
                  <div className="border-t border-solid border-[#e7e7e7] p-10">
                    <div className="flex items-center rounded-7 p-10">
                      <img className="size-19 rotate-180" src="/dashboard/icon-chevrons-left.svg" alt="" />
                    </div>
                  </div>
                  <div className="px-5 py-14">
                    <div className="flex items-center p-10">
                      <span className="flex size-29 items-center justify-center rounded-full bg-sage ui-12 font-medium text-black">
                        TC
                      </span>
                    </div>
                  </div>
                </aside>
                <header className="absolute left-68 top-0 flex h-75 w-1853 items-center justify-between pt-21 pb-16 pl-16 pr-26">
                  <p className="ui-14 font-medium text-[#111827] opacity-0">
                    Dashboard
                  </p>
                  <div className="flex items-center gap-12">
                    <div className="flex items-center">
                      <img className="-mr-1 h-41 w-34 max-w-none" src="/dashboard/timer-circle.svg" alt="" />
                      <div className="flex h-34 items-center justify-center rounded-full bg-lime-light px-16 py-8">
                        <span className="ui-14 font-medium text-[#001e48]">
                          Catat Transaksi
                        </span>
                      </div>
                    </div>
                    <div className="flex h-34 items-center justify-center gap-6 rounded-full border border-solid border-[#e7e7e7] px-16 py-8">
                      <img className="size-16" src="/dashboard/icon-plus.svg" alt="" />
                      <span className="ui-14 font-medium text-[#3d3d3d]">
                        Baru
                      </span>
                    </div>
                  </div>
                </header>
                <div className="pointer-events-none absolute inset-0 z-10 rounded-20 border-10 border-solid border-[#e8e8e3]" />
              </div>
              <div className="dash-card absolute flex flex-col items-start" style={{ "--x": "207", "--y": "174", "--z": "60" }}>
                <div className="dash-card_label flex items-center gap-6 self-start bg-black py-4 pl-7 pr-9 text-white">
                  <img className="h-12 w-auto" src="/dashboard/label-loop.svg" alt="" />
                  <span className="dash-card_label-text">
                    Pengajuan
                  </span>
                </div>
                <div className="dash-card_body relative m-19">
                  <div className="dash-card_frame pointer-events-none absolute -inset-19 border border-solid border-black dash-card_blur" />
                  <div className="dash-inner flex flex-col items-start p-10">
                    <div className="flex w-327 flex-col rounded-16 bg-white p-20">
                      <div className="flex w-full flex-col gap-12">
                        <div className="flex w-full flex-col gap-5">
                          <p className="w-full ui-10 font-medium text-[#9e9e96]">
                            Apa
                          </p>
                          <div className="flex h-32 items-center rounded-10 border border-solid border-[#e8e8e3] bg-[#f6f6f4] px-16">
                            <p className="ui-11 text-[#73736e]">
                              Reimburse perjalanan dinas
                            </p>
                          </div>
                        </div>
                        <div className="flex w-full flex-col gap-5">
                          <p className="w-full ui-10 font-medium text-[#9e9e96]">
                            Alasan
                          </p>
                          <div className="flex h-32 items-center rounded-10 border border-solid border-[#e8e8e3] bg-[#f6f6f4] px-16">
                            <p className="ui-11 text-[#73736e]">
                              Kunjungan klien di Balikpapan
                            </p>
                          </div>
                        </div>
                        <div className="flex w-full flex-col gap-5">
                          <p className="w-full ui-10 font-medium text-[#9e9e96]">
                            Kapan
                          </p>
                          <div className="flex h-32 items-center rounded-10 border border-solid border-[#e8e8e3] bg-[#f6f6f4] px-16 justify-between pr-14">
                            <p className="ui-11 text-[#73736e]">
                              2 Jul 2026
                            </p>
                            <div className="size-16 rounded-4 bg-[#dce7f7]" />
                          </div>
                        </div>
                      </div>
                      <div className="mt-30 flex w-full items-center gap-8 font-medium">
                        <div className="flex flex-1 flex-col gap-4 rounded-10 bg-[#fed6a8] p-12 text-[#063e91]">
                          <p className="ui-11">
                            Nominal
                          </p>
                          <p className="ui-14">
                            +Rp1,8 jt
                          </p>
                        </div>
                        <div className="flex flex-1 flex-col gap-4 rounded-10 bg-[#dce7f7] p-12 text-[#0d457d]">
                          <p className="ui-11">
                            Approval
                          </p>
                          <p className="ui-14">
                            2 level
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dash-card absolute flex flex-col items-start" style={{ "--x": "513", "--y": "93", "--z": "80" }}>
                <div className="dash-card_label flex items-center gap-6 self-start bg-black py-4 pl-7 pr-9 text-white">
                  <img className="h-12 w-auto" src="/dashboard/label-loop.svg" alt="" />
                  <span className="dash-card_label-text">
                    Approval
                  </span>
                </div>
                <div className="dash-card_body relative m-19">
                  <div className="dash-card_frame pointer-events-none absolute -inset-19 border border-solid border-black dash-card_blur" />
                  <div className="dash-inner flex w-512 flex-col gap-10 bg-steel! p-10">
                    <div className="flex w-full items-center justify-between rounded-10 bg-white p-15">
                      <div className="flex items-center gap-20">
                        <div className="size-18 shrink-0 rounded-full bg-[#f6d0c7]" />
                        <div className="flex flex-col gap-5">
                          <p className="ui-12 font-medium text-[#0b2150]">
                            Manajer memberi 2 catatan di pengajuan #PC-0428
                          </p>
                          <p className="ui-10 text-[#9e9e96]">
                            menunggu tanggapan Anda
                          </p>
                        </div>
                      </div>
                      <div className="flex h-18 w-67 items-center justify-center rounded-full px-4 py-3 bg-[#f6d0c7]">
                        <p className="ui-10 leading-1.1 text-black opacity-50">
                          Perlu tindakan
                        </p>
                      </div>
                    </div>
                    <div className="flex w-full items-center justify-between rounded-10 bg-white p-15">
                      <div className="flex items-center gap-20">
                        <div className="size-18 shrink-0 rounded-full bg-[#fed6a8]" />
                        <div className="flex flex-col gap-5">
                          <p className="ui-12 font-medium text-[#0b2150]">
                            Nota baru diunggah ke Kas Cabang Samarinda
                          </p>
                          <p className="ui-10 text-[#9e9e96]">
                            2 jam lalu
                          </p>
                        </div>
                      </div>
                      <div className="flex h-18 w-67 items-center justify-center rounded-full px-4 py-3 bg-[#fed6a8]">
                        <p className="ui-10 leading-1.1 text-black opacity-0">
                          Perlu tindakan
                        </p>
                      </div>
                    </div>
                    <div className="flex w-full items-center justify-between rounded-10 bg-white p-15">
                      <div className="flex items-center gap-20">
                        <div className="size-18 shrink-0 rounded-full bg-[#fed6a8]" />
                        <div className="flex flex-col gap-5">
                          <p className="ui-12 font-medium text-[#0b2150]">
                            Direktur menyetujui top up kas kecil
                          </p>
                          <p className="ui-10 text-[#9e9e96]">
                            5 jam lalu
                          </p>
                        </div>
                      </div>
                      <div className="flex h-18 w-67 items-center justify-center rounded-full px-4 py-3 bg-[#fed6a8]">
                        <p className="ui-10 leading-1.1 text-black opacity-0">
                          Perlu tindakan
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dash-card absolute flex flex-col items-start" style={{ "--x": "1304", "--y": "133", "--z": "60" }}>
                <div className="dash-card_label flex items-center gap-6 self-start bg-black py-4 pl-7 pr-9 text-white">
                  <img className="h-12 w-auto" src="/dashboard/label-loop.svg" alt="" />
                  <span className="dash-card_label-text">
                    Kas Kecil
                  </span>
                </div>
                <div className="dash-card_body relative m-19">
                  <div className="dash-card_frame pointer-events-none absolute -inset-19 border border-solid border-black dash-card_blur" />
                  <div className="dash-inner flex flex-col gap-20 p-10">
                    <div className="flex items-center gap-6">
                      <div className="flex w-160 flex-col gap-15 rounded-10 bg-white p-15">
                        <div className="flex items-center gap-6">
                          <div className="relative flex size-28 shrink-0 items-center justify-center rounded-full bg-[#fed6a8]">
                            <img className="size-17" src="/dashboard/glyph-paid.svg" alt="" />
                          </div>
                          <p className="ui-12 font-medium text-[#73736e]">
                            Terpakai
                          </p>
                        </div>
                        <div className="flex w-full flex-col gap-5">
                          <p className="ui-17 font-semibold text-[#0b2150]">
                            Rp3,2 jt
                          </p>
                          <p className="ui-10 text-[#9e9e96]">
                            8 transaksi
                          </p>
                        </div>
                      </div>
                      <div className="flex w-160 flex-col gap-15 rounded-10 bg-white p-15">
                        <div className="flex items-center gap-6">
                          <div className="relative flex size-28 shrink-0 items-center justify-center rounded-full bg-[#dce7f7]">
                            <img className="size-17" src="/dashboard/glyph-awaiting.svg" alt="" />
                          </div>
                          <p className="ui-12 font-medium text-[#73736e]">
                            Menunggu
                          </p>
                        </div>
                        <div className="flex w-full flex-col gap-5">
                          <p className="ui-17 font-semibold text-[#0b2150]">
                            Rp1,85 jt
                          </p>
                          <p className="ui-10 text-[#9e9e96]">
                            3 pengajuan
                          </p>
                        </div>
                      </div>
                      <div className="flex w-160 flex-col gap-15 rounded-10 bg-white p-15">
                        <div className="flex items-center gap-6">
                          <div className="relative flex size-28 shrink-0 items-center justify-center rounded-full bg-[#f6d0c7]">
                            <img className="size-17" src="/dashboard/glyph-overdue.svg" alt="" />
                          </div>
                          <p className="ui-12 font-medium text-[#73736e]">
                            Lewat batas
                          </p>
                        </div>
                        <div className="flex w-full flex-col gap-5">
                          <p className="ui-17 font-semibold text-[#0b2150]">
                            Rp980 rb
                          </p>
                          <p className="ui-10 text-[#9e9e96]">
                            2 pengajuan
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex w-full flex-col gap-10">
                      <div className="flex w-full items-center justify-between rounded-10 bg-white p-15">
                        <div className="flex items-center gap-10">
                          <div className="size-18 shrink-0 rounded-full bg-[#f6d0c7]" />
                          <div className="flex flex-col gap-5">
                            <p className="ui-12 font-medium text-[#0b2150]">
                              Cabang Samarinda
                            </p>
                            <p className="ui-10 text-[#9e9e96]">
                              #PC-0428
                            </p>
                          </div>
                        </div>
                        <div className="h-18 w-64 rounded-full bg-[#f6d0c7] opacity-0" />
                      </div>
                      <div className="flex w-full items-center justify-between rounded-10 bg-white p-15">
                        <div className="flex items-center gap-10">
                          <div className="size-18 shrink-0 rounded-full bg-[#fed6a8]" />
                          <div className="flex flex-col gap-5">
                            <p className="ui-12 font-medium text-[#0b2150]">
                              Cabang Balikpapan
                            </p>
                            <p className="ui-10 text-[#9e9e96]">
                              #PC-0431
                            </p>
                          </div>
                        </div>
                        <div className="h-18 w-64 rounded-full bg-[#fed6a8]" />
                      </div>
                      <div className="flex w-full items-center justify-between rounded-10 bg-white p-15">
                        <div className="flex items-center gap-10">
                          <div className="size-18 shrink-0 rounded-full bg-[#fed6a8]" />
                          <div className="flex flex-col gap-5">
                            <p className="ui-12 font-medium text-[#0b2150]">
                              Kantor Pusat
                            </p>
                            <p className="ui-10 text-[#9e9e96]">
                              #PC-0433
                            </p>
                          </div>
                        </div>
                        <div className="h-18 w-64 rounded-full bg-[#fed6a8]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dash-card absolute flex flex-col items-start" style={{ "--x": "486", "--y": "862", "--z": "100" }}>
                <div className="dash-card_label flex items-center gap-6 self-start bg-black py-4 pl-7 pr-9 text-white">
                  <img className="h-12 w-auto" src="/dashboard/label-loop.svg" alt="" />
                  <span className="dash-card_label-text">
                    Laporan
                  </span>
                </div>
                <div className="dash-card_body relative m-19">
                  <div className="dash-card_frame pointer-events-none absolute -inset-19 border border-solid border-black dash-card_blur" />
                  <div className="dash-inner flex w-198 flex-col gap-50 bg-main! p-15">
                    <div className="flex w-full flex-col gap-16">
                      <div className="flex w-full items-center gap-20">
                        <p className="w-38 shrink-0 ui-12 font-medium text-[#73736e]">
                          Kas
                        </p>
                        <div className="h-16 flex-1 rounded-full bg-white">
                          <div className="h-16 rounded-full bg-black" style={{ width: "54%" }} />
                        </div>
                      </div>
                      <div className="flex w-full items-center gap-20">
                        <p className="w-38 shrink-0 ui-12 font-medium text-[#73736e]">
                          Anggaran
                        </p>
                        <div className="h-16 flex-1 rounded-full bg-white">
                          <div className="h-16 rounded-full bg-black" style={{ width: "76%" }} />
                        </div>
                      </div>
                    </div>
                    <div className="flex w-113 flex-col gap-3">
                      <p className="ui-34 font-semibold text-[#0b2150]">
                        71%
                      </p>
                      <p className="ui-10 text-black opacity-50">
                        anggaran terpakai
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dash-card absolute flex flex-col items-start" style={{ "--x": "1685", "--y": "370", "--z": "90" }}>
                <div className="dash-card_label flex items-center gap-6 self-start bg-black py-4 pl-7 pr-9 text-white">
                  <img className="h-12 w-auto" src="/dashboard/label-loop.svg" alt="" />
                  <span className="dash-card_label-text">
                    Invoice
                  </span>
                </div>
                <div className="dash-card_body relative m-19">
                  <div className="dash-card_frame pointer-events-none absolute -inset-19 border border-solid border-black dash-card_blur" />
                  <div className="dash-inner flex flex-col gap-20 bg-steel! p-20">
                    <div className="relative h-291 w-211">
                      <img className="absolute inset-0 h-full w-full" src="/dashboard/invoice-paper.svg" alt="" />
                      <p className="absolute left-15 top-15 ui-26 leading-1 font-semibold tracking-[-0.02em] text-black opacity-50">
                        Invoice
                      </p>
                      <p className="absolute left-16 top-40 ui-10 leading-1.1 text-black opacity-50">
                        #INV-7684
                      </p>
                      <p className="absolute left-15 top-86 whitespace-nowrap ui-13 text-[#73736e]">
                        Konsultasi pajak
                      </p>
                      <div className="absolute right-15 top-86 flex items-center rounded-full bg-[#f6d0c7] px-6 py-4">
                        <p className="ui-10 font-medium text-[#e8927a]">
                          belum dibayar
                        </p>
                      </div>
                      <div className="absolute left-15 top-134 flex w-181 flex-col gap-4">
                        <p className="ui-11 text-[#73736e]">
                          Jasa konsultasi pajak
                        </p>
                        <p className="ui-11 font-medium text-[#0b2150]">
                          Rp1.200.000
                        </p>
                        <p className="ui-11 text-[#73736e]">
                          Laporan PPh bulanan
                        </p>
                        <p className="ui-11 font-medium text-[#0b2150]">
                          Rp180.000
                        </p>
                        <p className="ui-11 text-[#73736e]">
                          Biaya admin
                        </p>
                        <p className="ui-11 font-medium text-[#0b2150]">
                          Rp180.000
                        </p>
                        <p className="ui-10 text-[#9e9e96]">
                          Subtotal
                        </p>
                        <p className="ui-13 font-semibold text-[#0b2150]">
                          Rp1.560.000
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-10">
                      <div className="flex rounded-full bg-[#0b2150] px-20 py-10">
                        <p className="ui-10 font-medium text-white">
                          Buat + kirim
                        </p>
                      </div>
                      <div className="flex rounded-full border-1 border-solid border-[#0b2150] px-19 py-9">
                        <p className="ui-10 font-medium text-black">
                          Tandai lunas
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dash-card absolute flex flex-col items-start" style={{ "--x": "99", "--y": "616", "--z": "70" }}>
                <div className="dash-card_label flex items-center gap-6 self-start bg-black py-4 pl-7 pr-9 text-white">
                  <img className="h-12 w-auto" src="/dashboard/label-loop.svg" alt="" />
                  <span className="dash-card_label-text">
                    Payroll
                  </span>
                </div>
                <div className="dash-card_body relative m-19">
                  <div className="dash-card_frame pointer-events-none absolute -inset-19 border border-solid border-black dash-card_blur" />
                  <div className="dash-inner flex w-555 flex-col gap-40 p-10">
                    <div className="grid w-full grid-cols-3">
                      <div className="flex aspect-square flex-col justify-between rounded-10 bg-white p-15">
                        <p className="ui-10 leading-1.1 text-black opacity-50">
                          2 hari lalu
                        </p>
                        <div className="flex flex-col gap-10">
                          <p className="ui-26 leading-1 font-medium tracking-[-0.02em] text-black opacity-50">
                            Periode
                            <br />
                            Juli
                          </p>
                          <div className="flex items-start gap-5">
                            <img className="size-12" src="/dashboard/icon-clock.svg" alt="" />
                            <p className="ui-12 leading-1.1 font-semibold text-black">
                              48 karyawan
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="relative overflow-clip rounded-10">
                        <img className="h-full w-full object-cover" src="/placeholders/person.svg" alt="" />
                      </div>
                      <div className="relative rounded-10">
                        <img className="h-full w-full rounded-10 object-cover" src="/placeholders/person.svg" alt="" />
                        <div className="absolute left-0 top-1/2 flex h-114 w-86 -translate-x-1/2 -translate-y-1/2 rotate-30 items-center justify-center rounded-[50%] bg-black/30 backdrop-blur-2.5">
                          <div className="flex h-82 w-61 items-center justify-center rounded-[50%] bg-[#fdac58]">
                            <img className="h-16 w-13 max-w-none translate-x-1 -rotate-30" src="/dashboard/play-glyph.svg" alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex w-full flex-col gap-20">
                      <div className="flex w-full flex-col gap-3 px-15">
                        <div className="flex w-188 items-center gap-10">
                          <div className="relative flex items-center justify-center">
                            <p className="ui-10 leading-1.1 font-semibold text-black">
                              Ringkasan
                            </p>
                            <img className="absolute -bottom-3 left-0 h-2 w-45 max-w-none" src="/dashboard/tab-underline.svg" alt="" />
                          </div>
                          <p className="ui-10 leading-1.1 text-black opacity-30">
                            Aktivitas
                          </p>
                          <p className="ui-10 leading-1.1 text-black opacity-30">
                            Riwayat
                          </p>
                          <p className="ui-10 leading-1.1 text-black opacity-30">
                            Slip gaji
                          </p>
                        </div>
                        <img className="h-1 w-full" src="/dashboard/tab-divider.svg" alt="" />
                      </div>
                      <div className="flex w-full items-start justify-between rounded-10 bg-white p-15">
                        <div className="flex h-18 items-center justify-center rounded-7 bg-sky px-4">
                          <p className="ui-10 leading-none text-black">
                            25 Jul
                          </p>
                        </div>
                        <p className="w-355 ui-12 text-[#73736e]">
                          Proses gaji, tunjangan &amp; potongan
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dash-card absolute flex flex-col items-start" style={{ "--x": "1172", "--y": "616", "--z": "70" }}>
                <div className="dash-card_label flex items-center gap-6 self-start bg-black py-4 pl-7 pr-9 text-white">
                  <img className="h-12 w-auto" src="/dashboard/label-loop.svg" alt="" />
                  <span className="dash-card_label-text">
                    Checklist
                  </span>
                </div>
                <div className="dash-card_body relative m-19">
                  <div className="dash-card_frame pointer-events-none absolute -inset-19 border border-solid border-black dash-card_blur" />
                  <div className="dash-inner flex w-555 flex-col items-start p-10">
                    <div className="grid w-full grid-cols-2 gap-8">
                      <div className="flex flex-col gap-30 rounded-12 bg-white p-15">
                        <div className="flex w-full items-start gap-20">
                          <div className="flex min-w-0 flex-1 items-center gap-16">
                            <img className="size-22 shrink-0" src="/dashboard/check-on.svg" alt="" />
                            <p className="whitespace-nowrap ui-12 font-medium text-[#0b2150]">
                              Data absensi
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center rounded-full px-10 py-4 ui-10 font-medium bg-[#fed6a8] text-[#063e91]">
                            terunggah
                          </div>
                        </div>
                        <div className="relative flex h-80 w-full items-center justify-center overflow-clip rounded-11 bg-lime-light">
                          <img className="size-56" src="/dashboard/glyph-folder.svg" alt="" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-30 rounded-12 bg-white p-15">
                        <div className="flex w-full items-start gap-20">
                          <div className="flex min-w-0 flex-1 items-center gap-16">
                            <img className="size-22 shrink-0" src="/dashboard/check-off.svg" alt="" />
                            <p className="whitespace-nowrap ui-12 font-medium text-[#0b2150]">
                              Tunjangan &amp; lembur
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center rounded-full px-10 py-4 ui-10 font-medium bg-[#e8e8e3] text-[#9e9e96]">
                            menunggu
                          </div>
                        </div>
                        <div className="relative flex h-80 w-full items-center justify-center overflow-clip rounded-11 bg-[#e8e8e3]">
                          <img className="size-56" src="/dashboard/glyph-upload.svg" alt="" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-30 rounded-12 bg-white p-15">
                        <div className="flex w-full items-start gap-20">
                          <div className="flex min-w-0 flex-1 items-center gap-16">
                            <img className="size-22 shrink-0" src="/dashboard/check-off-2.svg" alt="" />
                            <p className="whitespace-nowrap ui-12 font-medium text-[#0b2150]">
                              Potongan BPJS
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center rounded-full px-10 py-4 ui-10 font-medium bg-[#e8e8e3] text-[#9e9e96]">
                            menunggu
                          </div>
                        </div>
                        <div className="relative flex h-80 w-full items-center justify-center overflow-clip rounded-11 bg-[#e8e8e3]">
                          <img className="size-56" src="/dashboard/glyph-upload-2.svg" alt="" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-30 rounded-12 bg-white p-15">
                        <div className="flex w-full items-start gap-20">
                          <div className="flex min-w-0 flex-1 items-center gap-16">
                            <img className="size-22 shrink-0" src="/dashboard/check-on.svg" alt="" />
                            <p className="whitespace-nowrap ui-12 font-medium text-[#0b2150]">
                              PPh 21 karyawan
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center rounded-full px-10 py-4 ui-10 font-medium bg-[#fed6a8] text-[#063e91]">
                            terunggah
                          </div>
                        </div>
                        <div className="relative flex h-80 w-full items-center justify-center overflow-clip rounded-11 bg-lime-light">
                          <img className="size-56" src="/dashboard/glyph-folder.svg" alt="" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dash-card absolute flex flex-col items-start" style={{ "--x": "804", "--y": "490", "--z": "110" }}>
                <div className="dash-card_label flex items-center gap-6 self-start bg-black py-4 pl-7 pr-9 text-white">
                  <img className="h-12 w-auto" src="/dashboard/label-loop.svg" alt="" />
                  <span className="dash-card_label-text">
                    Saldo
                  </span>
                </div>
                <div className="dash-card_body relative m-19">
                  <div className="dash-card_frame pointer-events-none absolute -inset-19 border border-solid border-black dash-card_blur" />
                  <div className="dash-inner flex items-start gap-24 bg-main! p-20">
                    <div className="flex flex-col items-start gap-20">
                      <div className="relative h-241 w-20 rounded-full bg-white">
                        <div className="absolute bottom-0 left-0 w-20 rounded-full bg-steel" style={{ height: "95%" }} />
                      </div>
                      <p className="ui-12 text-[#9e9e96]">
                        M1
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-20">
                      <div className="relative h-241 w-20 rounded-full bg-white">
                        <div className="absolute bottom-0 left-0 w-20 rounded-full bg-steel" style={{ height: "67%" }} />
                      </div>
                      <p className="ui-12 text-[#9e9e96]">
                        M2
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-20">
                      <div className="relative h-241 w-20 rounded-full bg-white">
                        <div className="absolute bottom-0 left-0 w-20 rounded-full bg-steel" style={{ height: "100%" }} />
                      </div>
                      <p className="ui-12 text-[#9e9e96]">
                        M3
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-20">
                      <div className="relative h-241 w-20 rounded-full bg-white">
                        <div className="absolute bottom-0 left-0 w-20 rounded-full bg-steel" style={{ height: "50%" }} />
                      </div>
                      <p className="ui-12 text-[#9e9e96]">
                        M4
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-20">
                      <div className="relative h-241 w-20 rounded-full bg-white">
                        <div className="absolute bottom-0 left-0 w-20 rounded-full bg-steel" style={{ height: "33%" }} />
                      </div>
                      <p className="ui-12 text-[#9e9e96]">
                        M5
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dash-cta absolute" data-button-frame="" style={{ "--x": "818", "--y": "1030", "--z": "120" }}>
                <span className="dash-cta_ring" aria-hidden="true">
                  <span className="dash-cta_line dash-cta_line--black" />
                  <span className="dash-cta_line dash-cta_line--sage" />
                  <span className="dash-cta_line dash-cta_line--sky" />
                  <span className="dash-cta_line dash-cta_line--apricot" />
                  <span className="dash-cta_line dash-cta_line--main" />
                </span>
                <span className="dash-cta_ring dash-cta_ring--mid" aria-hidden="true">
                  <span className="dash-cta_line dash-cta_line--black" />
                  <span className="dash-cta_line dash-cta_line--sage" />
                  <span className="dash-cta_line dash-cta_line--sky" />
                  <span className="dash-cta_line dash-cta_line--apricot" />
                  <span className="dash-cta_line dash-cta_line--main" />
                </span>
                <span className="dash-cta_ring dash-cta_ring--late" aria-hidden="true">
                  <span className="dash-cta_line dash-cta_line--black" />
                  <span className="dash-cta_line dash-cta_line--sage" />
                  <span className="dash-cta_line dash-cta_line--sky" />
                  <span className="dash-cta_line dash-cta_line--apricot" />
                  <span className="dash-cta_line dash-cta_line--main" />
                </span>
                <span className="dash-cta_ring dash-cta_ring--end" aria-hidden="true">
                  <span className="dash-cta_line dash-cta_line--black" />
                  <span className="dash-cta_line dash-cta_line--sage" />
                  <span className="dash-cta_line dash-cta_line--sky" />
                  <span className="dash-cta_line dash-cta_line--apricot" />
                  <span className="dash-cta_line dash-cta_line--main" />
                </span>
                <div className="dash-cta_box relative flex border border-solid border-transparent p-20">
                  <span className="dash-cta_line dash-cta_line--black" aria-hidden="true" />
                  <span className="dash-cta_line dash-cta_line--sage" aria-hidden="true" />
                  <span className="dash-cta_line dash-cta_line--sky" aria-hidden="true" />
                  <span className="dash-cta_line dash-cta_line--apricot" aria-hidden="true" />
                  <span className="dash-cta_line dash-cta_line--main" aria-hidden="true" />
                  <a data-module="Button" data-track="dashboard-signup" href="#" className="btn flex flex-row">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
