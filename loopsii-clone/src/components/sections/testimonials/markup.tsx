// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
/* eslint-disable @next/next/no-img-element -- foto placeholder statis, sama seperti markup acuan */
import type { Ref } from "react"

export function TestimonialsMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} id="testimonials" className="testimonials relative z-2 overflow-x-clip py-section" aria-roledescription="carousel" aria-label="Testimoni">
      <div className="container max-w-none px-cont">
        <h2 className="h2 testimonials_heading mx-auto max-w-900 text-center l:max-w-560 s:max-w-300">
          Kata mereka yang sudah memakai.
        </h2>
      </div>
      <div className="testimonials_stage relative mt-60 s:mt-40">
        <div className="testimonials_frame pointer-events-none absolute inset-x-0 top-0 z-2" aria-hidden="true">
          <span className="testimonials_hline top-0" />
          <span className="testimonials_hline bottom-0" />
          <span className="testimonials_vline is-inner" style={{ "--side": "-1" }} />
          <span className="testimonials_vline is-inner" style={{ "--side": "1" }} />
          <span className="testimonials_vline is-outer" style={{ "--side": "-1" }} />
          <span className="testimonials_vline is-outer" style={{ "--side": "1" }} />
        </div>
        {/* CONTOH: ganti dengan testimoni asli sebelum live. Nama, jabatan, dan kutipan di bawah fiktif.
            Setiap testimoni muncul 4 kali (5 kartu asli + 5 salinan untuk slider tak berujung, masing-masing
            lapisan wire dan paper), plus atribut alt foto: ubah semuanya. */}
        <div className="testimonials_track flex" data-total="5">
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="1 dari 5">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Kas kecil akhirnya rapi.
                    </p>
                    <p className="testimonials_quote">
                      Dulu rekap kas kecil tiga cabang makan waktu seharian di akhir bulan. Sekarang setiap transaksi tercatat begitu terjadi, lengkap dengan notanya. Saldo selalu cocok dan saya tidak perlu lagi mengejar kwitansi yang hilang.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Rina Kartika
                    </span>
                    <span className="testimonials_role label">
                      Finance Manager
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Rina Kartika" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Kas kecil akhirnya rapi.
                    </p>
                    <p className="testimonials_quote">
                      Dulu rekap kas kecil tiga cabang makan waktu seharian di akhir bulan. Sekarang setiap transaksi tercatat begitu terjadi, lengkap dengan notanya. Saldo selalu cocok dan saya tidak perlu lagi mengejar kwitansi yang hilang.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Rina Kartika
                    </span>
                    <span className="testimonials_role label">
                      Finance Manager
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="2 dari 5" aria-hidden="true">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Approval tidak lagi lewat chat.
                    </p>
                    <p className="testimonials_quote">
                      Pengajuan reimbursement dulu tenggelam di grup chat. Dengan approval multi-level, atasan cukup menyetujui dari ponsel dan semua riwayatnya tersimpan. Tim jadi lebih tenang, dan audit jauh lebih mudah.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Dimas Prasetyo
                    </span>
                    <span className="testimonials_role label">
                      Operations Lead
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Dimas Prasetyo" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Approval tidak lagi lewat chat.
                    </p>
                    <p className="testimonials_quote">
                      Pengajuan reimbursement dulu tenggelam di grup chat. Dengan approval multi-level, atasan cukup menyetujui dari ponsel dan semua riwayatnya tersimpan. Tim jadi lebih tenang, dan audit jauh lebih mudah.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Dimas Prasetyo
                    </span>
                    <span className="testimonials_role label">
                      Operations Lead
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="3 dari 5" aria-hidden="true">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Payroll selesai sebelum makan siang.
                    </p>
                    <p className="testimonials_quote">
                      Gaji, tunjangan, dan potongan pajak karyawan sekarang diproses dari data yang sama. Tidak ada lagi rekap ulang di spreadsheet. Yang dulu butuh dua hari kini selesai dalam beberapa jam.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Sari Wulandari
                    </span>
                    <span className="testimonials_role label">
                      HRD &amp; Payroll
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Sari Wulandari" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Payroll selesai sebelum makan siang.
                    </p>
                    <p className="testimonials_quote">
                      Gaji, tunjangan, dan potongan pajak karyawan sekarang diproses dari data yang sama. Tidak ada lagi rekap ulang di spreadsheet. Yang dulu butuh dua hari kini selesai dalam beberapa jam.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Sari Wulandari
                    </span>
                    <span className="testimonials_role label">
                      HRD &amp; Payroll
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="4 dari 5" aria-hidden="true">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Laporan siap kapan pun diminta.
                    </p>
                    <p className="testimonials_quote">
                      Direksi sering meminta posisi kas mendadak. Dengan dashboard realtime, saya tinggal membuka TiteCash dan laporannya sudah ada. Keputusan bisa diambil hari itu juga.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Andi Saputra
                    </span>
                    <span className="testimonials_role label">
                      Direktur Keuangan
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Andi Saputra" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Laporan siap kapan pun diminta.
                    </p>
                    <p className="testimonials_quote">
                      Direksi sering meminta posisi kas mendadak. Dengan dashboard realtime, saya tinggal membuka TiteCash dan laporannya sudah ada. Keputusan bisa diambil hari itu juga.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Andi Saputra
                    </span>
                    <span className="testimonials_role label">
                      Direktur Keuangan
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="5 dari 5" aria-hidden="true">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Satu platform, bukan lima aplikasi.
                    </p>
                    <p className="testimonials_quote">
                      Kami dulu memakai spreadsheet, aplikasi payroll, dan software akuntansi terpisah. Sekarang semuanya terhubung di TiteCash, dan tim keuangan tidak perlu lagi menyalin data dari satu tempat ke tempat lain.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Yoga Pratama
                    </span>
                    <span className="testimonials_role label">
                      Accounting Supervisor
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Yoga Pratama" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Satu platform, bukan lima aplikasi.
                    </p>
                    <p className="testimonials_quote">
                      Kami dulu memakai spreadsheet, aplikasi payroll, dan software akuntansi terpisah. Sekarang semuanya terhubung di TiteCash, dan tim keuangan tidak perlu lagi menyalin data dari satu tempat ke tempat lain.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Yoga Pratama
                    </span>
                    <span className="testimonials_role label">
                      Accounting Supervisor
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="1 dari 5" aria-hidden="true">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Kas kecil akhirnya rapi.
                    </p>
                    <p className="testimonials_quote">
                      Dulu rekap kas kecil tiga cabang makan waktu seharian di akhir bulan. Sekarang setiap transaksi tercatat begitu terjadi, lengkap dengan notanya. Saldo selalu cocok dan saya tidak perlu lagi mengejar kwitansi yang hilang.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Rina Kartika
                    </span>
                    <span className="testimonials_role label">
                      Finance Manager
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Rina Kartika" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Kas kecil akhirnya rapi.
                    </p>
                    <p className="testimonials_quote">
                      Dulu rekap kas kecil tiga cabang makan waktu seharian di akhir bulan. Sekarang setiap transaksi tercatat begitu terjadi, lengkap dengan notanya. Saldo selalu cocok dan saya tidak perlu lagi mengejar kwitansi yang hilang.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Rina Kartika
                    </span>
                    <span className="testimonials_role label">
                      Finance Manager
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="2 dari 5" aria-hidden="true">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Approval tidak lagi lewat chat.
                    </p>
                    <p className="testimonials_quote">
                      Pengajuan reimbursement dulu tenggelam di grup chat. Dengan approval multi-level, atasan cukup menyetujui dari ponsel dan semua riwayatnya tersimpan. Tim jadi lebih tenang, dan audit jauh lebih mudah.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Dimas Prasetyo
                    </span>
                    <span className="testimonials_role label">
                      Operations Lead
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Dimas Prasetyo" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Approval tidak lagi lewat chat.
                    </p>
                    <p className="testimonials_quote">
                      Pengajuan reimbursement dulu tenggelam di grup chat. Dengan approval multi-level, atasan cukup menyetujui dari ponsel dan semua riwayatnya tersimpan. Tim jadi lebih tenang, dan audit jauh lebih mudah.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Dimas Prasetyo
                    </span>
                    <span className="testimonials_role label">
                      Operations Lead
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="3 dari 5" aria-hidden="true">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Payroll selesai sebelum makan siang.
                    </p>
                    <p className="testimonials_quote">
                      Gaji, tunjangan, dan potongan pajak karyawan sekarang diproses dari data yang sama. Tidak ada lagi rekap ulang di spreadsheet. Yang dulu butuh dua hari kini selesai dalam beberapa jam.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Sari Wulandari
                    </span>
                    <span className="testimonials_role label">
                      HRD &amp; Payroll
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Sari Wulandari" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Payroll selesai sebelum makan siang.
                    </p>
                    <p className="testimonials_quote">
                      Gaji, tunjangan, dan potongan pajak karyawan sekarang diproses dari data yang sama. Tidak ada lagi rekap ulang di spreadsheet. Yang dulu butuh dua hari kini selesai dalam beberapa jam.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Sari Wulandari
                    </span>
                    <span className="testimonials_role label">
                      HRD &amp; Payroll
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="4 dari 5" aria-hidden="true">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Laporan siap kapan pun diminta.
                    </p>
                    <p className="testimonials_quote">
                      Direksi sering meminta posisi kas mendadak. Dengan dashboard realtime, saya tinggal membuka TiteCash dan laporannya sudah ada. Keputusan bisa diambil hari itu juga.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Andi Saputra
                    </span>
                    <span className="testimonials_role label">
                      Direktur Keuangan
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Andi Saputra" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Laporan siap kapan pun diminta.
                    </p>
                    <p className="testimonials_quote">
                      Direksi sering meminta posisi kas mendadak. Dengan dashboard realtime, saya tinggal membuka TiteCash dan laporannya sudah ada. Keputusan bisa diambil hari itu juga.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Andi Saputra
                    </span>
                    <span className="testimonials_role label">
                      Direktur Keuangan
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
          <div className="testimonials_slide shrink-0" role="group" aria-roledescription="slide" aria-label="5 dari 5" aria-hidden="true">
            <div className="testimonials_card relative grid">
              <div className="testimonials_layer flex flex-col testimonials_layer--wire" aria-hidden="true">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip" />
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Satu platform, bukan lima aplikasi.
                    </p>
                    <p className="testimonials_quote">
                      Kami dulu memakai spreadsheet, aplikasi payroll, dan software akuntansi terpisah. Sekarang semuanya terhubung di TiteCash, dan tim keuangan tidak perlu lagi menyalin data dari satu tempat ke tempat lain.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Yoga Pratama
                    </span>
                    <span className="testimonials_role label">
                      Accounting Supervisor
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
              <div className="testimonials_layer flex flex-col testimonials_layer--paper">
                <div className="testimonials_row flex flex-1">
                  <div className="testimonials_side flex shrink-0 flex-col">
                    <div className="testimonials_photo relative overflow-clip">
                      <img className="testimonials_img absolute inset-0 size-full object-cover" src="/placeholders/person.svg" alt="Yoga Pratama" width="480" height="480" loading="lazy" draggable="false" />
                    </div>
                    <div className="testimonials_plate testimonials_plate--side flex-1" />
                  </div>
                  <div className="testimonials_plate testimonials_plate--quote flex-1">
                    <p className="testimonials_title">
                      Satu platform, bukan lima aplikasi.
                    </p>
                    <p className="testimonials_quote">
                      Kami dulu memakai spreadsheet, aplikasi payroll, dan software akuntansi terpisah. Sekarang semuanya terhubung di TiteCash, dan tim keuangan tidak perlu lagi menyalin data dari satu tempat ke tempat lain.
                    </p>
                  </div>
                </div>
                <div className="testimonials_plate testimonials_plate--foot flex flex-col">
                  <span className="testimonials_rule block" />
                  <div className="testimonials_sign flex items-baseline justify-between">
                    <span className="testimonials_name font-hand">
                      Yoga Pratama
                    </span>
                    <span className="testimonials_role label">
                      Accounting Supervisor
                    </span>
                  </div>
                </div>
                <svg className="testimonials_outline pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <path />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="testimonials_nav relative z-3 flex items-center justify-center gap-10">
          <button type="button" className="testimonials_arrow relative grid place-items-center" data-dir="prev" aria-label="Testimoni sebelumnya" data-track="testimonials-prev">
            <span className="testimonials_oval absolute overflow-clip" aria-hidden="true">
              <span className="btn_bg-solid testimonials_oval-base absolute inset-0" />
              <span className="btn_bg-item absolute inset-0 bg-sage" />
              <span className="btn_bg-item absolute inset-0 bg-sky" />
              <span className="btn_bg-item absolute inset-0 bg-apricot" />
              <span className="btn_bg-item absolute inset-0 bg-black" />
            </span>
            <span className="testimonials_glyph relative" aria-hidden="true">
              <svg className="block size-full text-black" viewBox="0 0 11 11" fill="none">
                <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
              </svg>
              <svg className="absolute inset-0 size-full text-white" viewBox="0 0 11 11" fill="none">
                <path d="M1.0195 9.4854L1.0244 9.4805L1.0293 9.4854L1.0244 9.4903L1.0195 9.4854Z" fill="currentColor" />
              </svg>
            </span>
          </button>
          <button type="button" className="testimonials_arrow relative grid place-items-center" data-dir="next" aria-label="Testimoni berikutnya" data-track="testimonials-next">
            <span className="testimonials_oval absolute overflow-clip" aria-hidden="true">
              <span className="btn_bg-solid testimonials_oval-base absolute inset-0" />
              <span className="btn_bg-item absolute inset-0 bg-sage" />
              <span className="btn_bg-item absolute inset-0 bg-sky" />
              <span className="btn_bg-item absolute inset-0 bg-apricot" />
              <span className="btn_bg-item absolute inset-0 bg-black" />
            </span>
            <span className="testimonials_glyph relative" aria-hidden="true">
              <svg className="block size-full text-black" viewBox="0 0 11 11" fill="none">
                <path d="M6.82353 2.1L-0.00146866 8.946L1.57353 10.521L8.41953 3.654V9.24H10.5195V0H1.27953V2.1H6.82353Z" fill="currentColor" />
              </svg>
              <svg className="absolute inset-0 size-full text-white" viewBox="0 0 11 11" fill="none">
                <path d="M1.0195 9.4854L1.0244 9.4805L1.0293 9.4854L1.0244 9.4903L1.0195 9.4854Z" fill="currentColor" />
              </svg>
            </span>
          </button>
          <div className="testimonials_counter label flex items-center justify-center gap-2" aria-hidden="true" translate="no">
            <span className="testimonials_digits block overflow-clip">
              <span className="testimonials_strip block">
                <span className="block">
                  01
                </span>
                <span className="block">
                  02
                </span>
                <span className="block">
                  03
                </span>
                <span className="block">
                  04
                </span>
                <span className="block">
                  05
                </span>
                <span className="block">
                  01
                </span>
              </span>
            </span>
            <span>
              /
            </span>
            <span>
              05
            </span>
          </div>
        </div>
        <p className="sr-only" aria-live="polite" data-status="" translate="no">
          1 dari 5
        </p>
      </div>
    </section>
  )
}
