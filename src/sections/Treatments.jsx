import { useState } from 'react'
import { TREATMENTS } from '../data/treatments'

export default function Treatments() {
  const [hover, setHover] = useState(null)
  return (
    <div className="max-w-[1180px]">
      <div className="grid md:grid-cols-12 gap-6 mb-10">
        <div className="md:col-span-5">
          <div className="eyebrow text-teal mb-4">Tratamientos</div>
          <h4 className="font-serif text-[28px] md:text-[36px] leading-tight text-ink">
            Soluciones médico-estéticas
            <span className="block italic text-teal">de última generación.</span>
          </h4>
        </div>
        <div className="md:col-span-6 md:col-start-7 text-muted text-[15px] leading-relaxed self-end">
          Cada tratamiento se diseña en consulta — combinamos protocolos clínicos validados con tecnología láser de punta y planes completamente personalizados.
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-px bg-line/70 border border-line/70 rounded-2xl overflow-hidden">
        {TREATMENTS.map((t, i) => (
          <div
            key={t.n}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            className={`group bg-white transition-colors duration-300 ${hover === i ? 'bg-teal-soft/60' : ''}`}
          >
            <div className="p-7 md:p-9 flex gap-6">
              <div className="font-serif text-teal/70 text-[22px] italic pt-1 w-10 shrink-0">{t.n}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h5 className="font-serif text-[24px] md:text-[26px] text-ink leading-tight">{t.title}</h5>
                  <span className="eyebrow text-teal/70 mt-2 hidden md:block">{t.tag}</span>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{t.body}</p>
                <button className="mt-5 inline-flex items-center gap-2 text-teal text-[12px] uppercase tracking-[0.18em] font-medium group-hover:gap-3 transition-all">
                  Consultar <span className="w-6 h-px bg-teal" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
