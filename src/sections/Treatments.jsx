import { useState } from 'react'
import { TREATMENTS } from '../data/treatments'
import { ArrowRightIcon } from '../components/Icons'

export default function Treatments() {
  const [hover, setHover] = useState(null)
  return (
    <div className="max-w-[1180px]">
      <div className="grid md:grid-cols-12 gap-6 mb-12">
        <div className="md:col-span-5">
          <div className="eyebrow text-teal mb-4 flex items-center gap-3">
            <span className="w-5 h-px bg-teal/40" />
            Tratamientos
          </div>
          <h4 className="font-serif text-[26px] md:text-[32px] font-extrabold leading-tight text-ink tracking-[-0.02em]">
            Soluciones médico-estéticas
            <span className="block text-teal font-bold">de última generación.</span>
          </h4>
        </div>
        <div className="md:col-span-6 md:col-start-7 text-muted text-[14.5px] leading-[1.8] self-end">
          Cada tratamiento se diseña en consulta — combinamos protocolos clínicos validados con tecnología láser de punta y planes completamente personalizados.
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-px bg-line/60 border border-line/60 rounded-2xl overflow-hidden shadow-[0_2px_16px_-8px_rgba(13,110,110,0.10)]">
        {TREATMENTS.map((t, i) => (
          <div
            key={t.n}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            className={`group bg-white transition-all duration-300 ${hover === i ? 'bg-teal-soft/50' : ''}`}
          >
            <div className="p-7 md:p-9 flex gap-5">
              <div className="font-serif text-teal/60 text-[20px] italic pt-1 w-9 shrink-0 tabular-nums">{t.n}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <h5 className="font-serif text-[20px] md:text-[22px] font-bold text-ink leading-tight tracking-[-0.01em]">{t.title}</h5>
                  <span className="eyebrow bg-teal-soft text-teal/80 border border-teal/15 rounded-full px-2.5 py-1 text-[9.5px] hidden md:inline-block shrink-0 mt-1">{t.tag}</span>
                </div>
                <p className="mt-3 text-[14px] leading-[1.75] text-muted">{t.body}</p>
                <button className={`mt-5 inline-flex items-center gap-2 text-teal text-[11px] uppercase tracking-[0.18em] font-medium transition-all duration-300 ${hover === i ? 'gap-3' : ''}`}>
                  Consultar
                  <ArrowRightIcon size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
