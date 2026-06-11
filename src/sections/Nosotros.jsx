const STATS = [
  { value: '10+',  label: 'Años de experiencia' },
  { value: '500+', label: 'Clientes protegidos' },
  { value: '6',    label: 'Tipos de seguros' },
  { value: '2',    label: 'Mercados atendidos' },
]

export default function Nosotros() {
  return (
    <section id="nosotros" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left — text */}
          <div>
            <p className="eyebrow text-sky mb-4">Nosotros</p>
            <h2 className="font-display font-extrabold text-ink leading-[1.08] tracking-tight text-[32px] sm:text-[40px] md:text-[48px] mb-6">
              Más de 10 años
              <span className="block text-navy">construyendo confianza</span>
            </h2>
            <div className="text-muted text-[15px] leading-[1.85] space-y-4 mb-10">
              <p>
                Somos una empresa venezolana especializada en asesoría de seguros, con presencia en el mercado nacional e internacional. Nuestro equipo de profesionales trabaja diariamente para ofrecerte soluciones personalizadas y efectivas.
              </p>
              <p>
                Nuestra misión es brindarte la mejor cobertura al mejor precio, con la atención personalizada que te mereces. Trabajamos con las principales aseguradoras del mercado para garantizarte las mejores opciones disponibles.
              </p>
            </div>

            {/* Stat counters */}
            <div className="grid grid-cols-2 gap-y-8 gap-x-6 pt-8 border-t border-line">
              {STATS.map(({ value, label }) => (
                <div key={label}>
                  <div className="font-display font-extrabold text-[38px] text-navy leading-none mb-1">
                    {value}
                  </div>
                  <div className="text-muted text-[13px] leading-snug">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image placeholder */}
          <div className="relative">
            <div
              className="relative rounded-3xl overflow-hidden aspect-[4/5]"
              style={{ background: 'linear-gradient(145deg, #152248 0%, #1B2B5E 50%, #4A9FD5 100%)' }}
            >
              {/* Dot pattern */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
                aria-hidden="true"
              />
              {/* Center placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-white/40">
                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="4" />
                  <path d="M2 14l6-6 4 4 4-4 6 6" />
                  <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none" />
                </svg>
                <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-center px-10 leading-relaxed">
                  Imagen de la empresa
                </span>
              </div>
            </div>

            {/* Offset accent box */}
            <div
              className="absolute -bottom-4 -right-4 -z-10 w-full h-full rounded-3xl border border-sky/30"
              style={{ background: 'rgba(74,159,213,0.05)' }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
