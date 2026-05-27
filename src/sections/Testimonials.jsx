import { TESTIMONIALS } from '../data/testimonials'

export default function Testimonials() {
  return (
    <div className="max-w-[1180px]">
      <div className="eyebrow text-teal mb-4">Testimonios</div>
      <h4 className="font-serif text-[28px] md:text-[36px] leading-tight text-ink mb-12 max-w-[640px]">
        Lo que dicen quienes nos han
        <span className="italic text-teal"> confiado su cuidado.</span>
      </h4>

      <div className="grid md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <article
            key={i}
            className="relative rounded-2xl border border-line bg-white p-8 hover:shadow-[0_30px_60px_-30px_rgba(13,110,110,0.25)] transition-shadow duration-500"
          >
            <span className="absolute -top-2 left-7 font-serif italic font-medium text-teal/30 text-[80px] leading-none select-none">"</span>
            <p className="font-serif text-[20px] md:text-[22px] italic leading-[1.4] text-ink mt-4">{t.quote}</p>
            <div className="mt-7 pt-6 border-t border-line/80 flex items-center gap-4">
              <span className="doctor-avatar w-11 h-11 rounded-full flex items-center justify-center text-white text-[13px] font-medium tracking-wide shrink-0">
                {t.initials}
              </span>
              <div>
                <div className="text-[14px] font-medium text-ink">{t.name}</div>
                <div className="eyebrow text-muted mt-1">{t.detail}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
