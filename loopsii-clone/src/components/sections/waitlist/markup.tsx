// File ini dibuat otomatis dari markup acuan (html2jsx). Edit seperlunya.
import type { Ref } from "react"

export function WaitlistMarkup({ ref }: { ref?: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className="waitlist relative z-2 py-section s:py-80">
      <div className="container max-w-none px-cont">
        <div className="flex items-stretch gap-20 l:flex-col-reverse l:gap-10">
          <div className="flex flex-1 flex-col items-start justify-between gap-60 rounded-20 bg-white p-30 l:flex-row l:items-center l:rounded-30 s:flex-col s:items-start s:gap-20">
            <h2 className="h3 waitlist_title max-w-491 l:max-w-298 s:max-w-258">
              Siap mengelola keuangan dengan lebih mudah?
            </h2>
            <a data-module="Button" data-track="waitlist-signup" href="#" className="btn flex flex-row">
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
                  Mulai Konsultasi Gratis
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
          <div className="flex aspect-[910/812] w-910 shrink-0 flex-col items-center gap-50 overflow-clip rounded-20 bg-steel p-30 l:w-full l:rounded-30 s:relative s:aspect-auto s:h-435 s:items-start s:p-20">
            <div className="flex w-full items-start gap-20 text-black l:justify-between s:flex-col s:gap-10">
              <p className="counter" data-module="Counter" translate="no">
                1000+
              </p>
              <div className="flex min-w-0 flex-col">
                <p className="h3 waitlist_label">
                  perusahaan
                </p>
                <p className="waitlist_note text-note font-hand">
                  sudah terdaftar di TiteCash
                </p>
              </div>
            </div>
            <div className="clock relative aspect-square overflow-clip rounded-full border border-black bg-white w-full max-w-460 l:mt-18 l:max-w-300 s:absolute s:right-20 s:bottom-20 s:mt-0 s:w-175" data-module="Clock">
              <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" aria-hidden="true">
                <line x1="98" y1="50" x2="93" y2="50" stroke="black" strokeWidth="0.7" />
                <line x1="97.73705097767711" y1="55.017366236847366" x2="95.25074623925644" y2="54.756045078678234" stroke="black" strokeWidth="0.35" />
                <line x1="96.95108483522267" y1="59.97976115925245" x2="94.50571583338817" y2="59.45998193220805" stroke="black" strokeWidth="0.35" />
                <line x1="95.65071278216737" y1="64.83281572999748" x2="93.27307149142948" y2="64.06027324406011" stroke="black" strokeWidth="0.35" />
                <line x1="93.85018196684484" y1="69.52335886763841" x2="91.56631832273834" y2="68.50651725994891" stroke="black" strokeWidth="0.35" />
                <line x1="91.56921938165306" y1="74" x2="87.23909236273087" y2="71.5" stroke="black" strokeWidth="0.7" />
                <line x1="88.83281572999748" y1="78.2136921100387" x2="86.81027324406011" y2="76.74422897930754" stroke="black" strokeWidth="0.35" />
                <line x1="85.67095162291493" y1="82.1182691052252" x2="83.81308955922144" y2="80.44544258932805" stroke="black" strokeWidth="0.35" />
                <line x1="82.1182691052252" y1="85.67095162291493" x2="80.44544258932805" y2="83.81308955922144" stroke="black" strokeWidth="0.35" />
                <line x1="78.2136921100387" y1="88.83281572999748" x2="76.74422897930754" y2="86.81027324406011" stroke="black" strokeWidth="0.35" />
                <line x1="74" y1="91.56921938165306" x2="71.5" y2="87.23909236273086" stroke="black" strokeWidth="0.7" />
                <line x1="69.52335886763842" y1="93.85018196684484" x2="68.50651725994892" y2="91.56631832273834" stroke="black" strokeWidth="0.35" />
                <line x1="64.83281572999748" y1="95.65071278216737" x2="64.06027324406011" y2="93.27307149142948" stroke="black" strokeWidth="0.35" />
                <line x1="59.97976115925245" y1="96.95108483522267" x2="59.459981932208045" y2="94.50571583338817" stroke="black" strokeWidth="0.35" />
                <line x1="55.017366236847366" y1="97.73705097767711" x2="54.756045078678234" y2="95.25074623925644" stroke="black" strokeWidth="0.35" />
                <line x1="50" y1="98" x2="50" y2="93" stroke="black" strokeWidth="0.7" />
                <line x1="44.98263376315264" y1="97.73705097767711" x2="45.24395492132177" y2="95.25074623925644" stroke="black" strokeWidth="0.35" />
                <line x1="40.02023884074757" y1="96.95108483522267" x2="40.54001806779196" y2="94.50571583338817" stroke="black" strokeWidth="0.35" />
                <line x1="35.16718427000253" y1="95.65071278216737" x2="35.939726755939894" y2="93.27307149142949" stroke="black" strokeWidth="0.35" />
                <line x1="30.476641132361596" y1="93.85018196684484" x2="31.493482740051096" y2="91.56631832273834" stroke="black" strokeWidth="0.35" />
                <line x1="26.00000000000001" y1="91.56921938165306" x2="28.50000000000001" y2="87.23909236273087" stroke="black" strokeWidth="0.7" />
                <line x1="21.786307889961293" y1="88.83281572999748" x2="23.255771020692478" y2="86.81027324406011" stroke="black" strokeWidth="0.35" />
                <line x1="17.88173089477482" y1="85.67095162291494" x2="19.554557410671965" y2="83.81308955922145" stroke="black" strokeWidth="0.35" />
                <line x1="14.329048377085073" y1="82.11826910522518" x2="16.186910440778554" y2="80.44544258932804" stroke="black" strokeWidth="0.35" />
                <line x1="11.16718427000253" y1="78.21369211003872" x2="13.189726755939894" y2="76.74422897930754" stroke="black" strokeWidth="0.35" />
                <line x1="8.430780618346944" y1="74" x2="12.760907637269135" y2="71.5" stroke="black" strokeWidth="0.7" />
                <line x1="6.149818033155157" y1="69.5233588676384" x2="8.433681677261653" y2="68.50651725994891" stroke="black" strokeWidth="0.35" />
                <line x1="4.349287217832632" y1="64.83281572999748" x2="6.726928508570516" y2="64.06027324406011" stroke="black" strokeWidth="0.35" />
                <line x1="3.048915164777327" y1="59.97976115925245" x2="5.494284166611841" y2="59.45998193220805" stroke="black" strokeWidth="0.35" />
                <line x1="2.2629490223228856" y1="55.01736623684738" x2="4.749253760743564" y2="54.75604507867824" stroke="black" strokeWidth="0.35" />
                <line x1="2" y1="50.00000000000001" x2="7" y2="50.00000000000001" stroke="black" strokeWidth="0.7" />
                <line x1="2.2629490223228856" y1="44.982633763152634" x2="4.749253760743564" y2="45.243954921321766" stroke="black" strokeWidth="0.35" />
                <line x1="3.048915164777327" y1="40.02023884074757" x2="5.494284166611841" y2="40.54001806779196" stroke="black" strokeWidth="0.35" />
                <line x1="4.349287217832632" y1="35.16718427000251" x2="6.726928508570516" y2="35.93972675593988" stroke="black" strokeWidth="0.35" />
                <line x1="6.1498180331551495" y1="30.476641132361607" x2="8.433681677261653" y2="31.493482740051107" stroke="black" strokeWidth="0.35" />
                <line x1="8.430780618346944" y1="25.999999999999993" x2="12.760907637269142" y2="28.499999999999996" stroke="black" strokeWidth="0.7" />
                <line x1="11.167184270002522" y1="21.786307889961293" x2="13.189726755939894" y2="23.255771020692478" stroke="black" strokeWidth="0.35" />
                <line x1="14.329048377085073" y1="17.881730894774805" x2="16.18691044077856" y2="19.55455741067195" stroke="black" strokeWidth="0.35" />
                <line x1="17.88173089477479" y1="14.329048377085087" x2="19.55455741067194" y2="16.186910440778576" stroke="black" strokeWidth="0.35" />
                <line x1="21.786307889961286" y1="11.16718427000253" x2="23.255771020692467" y2="13.189726755939894" stroke="black" strokeWidth="0.35" />
                <line x1="25.99999999999998" y1="8.430780618346951" x2="28.499999999999982" y2="12.760907637269142" stroke="black" strokeWidth="0.7" />
                <line x1="30.476641132361596" y1="6.149818033155157" x2="31.493482740051096" y2="8.433681677261653" stroke="black" strokeWidth="0.35" />
                <line x1="35.167184270002515" y1="4.349287217832632" x2="35.93972675593989" y2="6.726928508570516" stroke="black" strokeWidth="0.35" />
                <line x1="40.02023884074753" y1="3.048915164777334" x2="40.540018067791934" y2="5.494284166611848" stroke="black" strokeWidth="0.35" />
                <line x1="44.9826337631526" y1="2.2629490223228856" x2="45.24395492132173" y2="4.749253760743564" stroke="black" strokeWidth="0.35" />
                <line x1="49.99999999999999" y1="2" x2="49.99999999999999" y2="7" stroke="black" strokeWidth="0.7" />
                <line x1="55.01736623684739" y1="2.2629490223228856" x2="54.75604507867825" y2="4.749253760743564" stroke="black" strokeWidth="0.35" />
                <line x1="59.979761159252455" y1="3.048915164777334" x2="59.45998193220805" y2="5.494284166611848" stroke="black" strokeWidth="0.35" />
                <line x1="64.83281572999746" y1="4.349287217832625" x2="64.0602732440601" y2="6.726928508570509" stroke="black" strokeWidth="0.35" />
                <line x1="69.5233588676384" y1="6.1498180331551495" x2="68.5065172599489" y2="8.433681677261653" stroke="black" strokeWidth="0.35" />
                <line x1="74" y1="8.430780618346944" x2="71.5" y2="12.760907637269142" stroke="black" strokeWidth="0.7" />
                <line x1="78.21369211003869" y1="11.167184270002515" x2="76.74422897930752" y2="13.189726755939887" stroke="black" strokeWidth="0.35" />
                <line x1="82.11826910522521" y1="14.329048377085087" x2="80.44544258932805" y2="16.186910440778576" stroke="black" strokeWidth="0.35" />
                <line x1="85.6709516229149" y1="17.881730894774776" x2="83.81308955922141" y2="19.554557410671926" stroke="black" strokeWidth="0.35" />
                <line x1="88.83281572999746" y1="21.78630788996128" x2="86.81027324406011" y2="23.255771020692464" stroke="black" strokeWidth="0.35" />
                <line x1="91.56921938165304" y1="25.99999999999998" x2="87.23909236273084" y2="28.499999999999982" stroke="black" strokeWidth="0.7" />
                <line x1="93.85018196684484" y1="30.476641132361593" x2="91.56631832273834" y2="31.493482740051093" stroke="black" strokeWidth="0.35" />
                <line x1="95.65071278216737" y1="35.167184270002515" x2="93.27307149142948" y2="35.93972675593989" stroke="black" strokeWidth="0.35" />
                <line x1="96.95108483522267" y1="40.020238840747524" x2="94.50571583338815" y2="40.54001806779193" stroke="black" strokeWidth="0.35" />
                <line x1="97.73705097767711" y1="44.98263376315259" x2="95.25074623925644" y2="45.24395492132173" stroke="black" strokeWidth="0.35" />
              </svg>
              <canvas className="clock_canvas absolute inset-0 size-full" aria-hidden="true" />
              <div className="clock_hand--hour absolute bottom-1/2 left-1/2 w-8 origin-bottom rounded-full bg-black" style={{ height: "27%", transform: "translateX(-50%)" }} />
              <div className="clock_hand--minute absolute bottom-1/2 left-1/2 w-8 origin-bottom rounded-full bg-black" style={{ height: "34%", transform: "translateX(-50%)" }} />
              <div className="clock_hand--second absolute bottom-1/2 left-1/2 w-4 origin-bottom bg-coral" style={{ height: "43%", transform: "translateX(-50%)" }} />
              <div className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-coral bg-black" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
