import { TESTIMONIALS } from '../data/testimonials'

const STAR_PATH = "M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346z"

function Stars({ count = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 22 20" fill="none" aria-hidden="true">
          <path d={STAR_PATH} fill="#0D6E6E" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <div className="max-w-[1180px]">
      <div className="eyebrow text-teal mb-4 flex items-center gap-3">
        <span className="w-5 h-px bg-teal/40" />
        Testimonios
      </div>
      <h4 className="font-serif text-[26px] md:text-[32px] font-extrabold leading-tight text-ink mb-12 max-w-[600px] tracking-[-0.02em]">
        Lo que dicen quienes nos han
        <span className="text-teal font-bold"> confiado su cuidado.</span>
      </h4>

      <div className="grid md:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t, i) => (
          <article
            key={i}
            className="relative rounded-2xl border border-line bg-white p-8 flex flex-col transition-all duration-400 hover:-translate-y-1 hover:border-teal/25 hover:shadow-[0_24px_56px_-24px_rgba(13,110,110,0.28)]"
          >
            {/* Stars */}
            <Stars count={t.stars ?? 5} />

            {/* Decorative quote */}
            <span className="absolute top-5 right-7 font-serif italic font-medium text-teal/10 text-[100px] leading-none select-none pointer-events-none">"</span>

            {/* Quote */}
            <p className="font-serif text-[17px] md:text-[19px] font-semibold leading-[1.55] text-ink mt-5 flex-1">{t.quote}</p>

            {/* Author */}
            <div className="mt-7 pt-5 border-t border-line/70 flex items-center gap-3.5">
              <span className="doctor-avatar w-10 h-10 rounded-full flex items-center justify-center text-white text-[12px] font-semibold tracking-wide shrink-0">
                {t.initials}
              </span>
              <div>
                <div className="text-[13.5px] font-semibold text-ink leading-tight">{t.name}</div>
                <div className="eyebrow text-muted/80 mt-1 text-[10px]">{t.detail}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
