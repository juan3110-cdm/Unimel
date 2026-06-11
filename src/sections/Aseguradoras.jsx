const SLOTS = [1, 2, 3, 4, 5, 6]

export default function Aseguradoras() {
  return (
    <section id="aseguradoras" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <p className="eyebrow text-sky mb-3">Alianzas</p>
          <h2 className="section-title">Trabajamos con las mejores aseguradoras</h2>
          <p className="mt-4 text-muted text-[15px] max-w-xl mx-auto leading-relaxed">
            Alianzas estratégicas para ofrecerte las mejores opciones del mercado
          </p>
        </div>

        {/* Logo placeholder grid */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 items-center">
          {SLOTS.map(n => (
            <div
              key={n}
              className="h-[72px] md:h-20 rounded-xl border-2 border-dashed border-line bg-surface flex items-center justify-center group hover:border-navy/25 hover:bg-navy-50 transition-all duration-200 cursor-default"
            >
              <svg
                width="28" height="28" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                className="text-line group-hover:text-navy/30 transition-colors"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
          ))}
        </div>

        <p className="text-center text-muted text-[13px] mt-6">
          Próximamente: logos de aseguradoras asociadas
        </p>
      </div>
    </section>
  )
}
