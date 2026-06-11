import { Shield, Globe, Users, ChevronDown } from 'lucide-react'
import { WA_URL } from '../config'

const WaIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
)

const BADGES = [
  { Icon: Shield, text: '10+ Años de experiencia' },
  { Icon: Globe,  text: 'Cobertura Nacional e Internacional' },
  { Icon: Users,  text: 'Personas y Empresas' },
]

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden"
      style={{ background: 'linear-gradient(150deg, #091629 0%, #1B2B5E 55%, #152248 100%)' }}
    >
      {/* Dot-grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(74,159,213,0.18) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />

      {/* Sky-blue radial glow — top right */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-8%', right: '-6%',
          width: '620px', height: '620px',
          background: 'radial-gradient(circle, rgba(74,159,213,0.22) 0%, transparent 68%)',
          borderRadius: '50%',
        }}
        aria-hidden="true"
      />
      {/* Secondary glow — bottom left */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-6%', left: '-8%',
          width: '440px', height: '440px',
          background: 'radial-gradient(circle, rgba(109,200,232,0.10) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        <div className="max-w-[700px]">

          {/* Eyebrow pill */}
          <div className="inline-flex items-center gap-2.5 bg-white/8 border border-white/15 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-light animate-pulse flex-shrink-0" />
            <span className="text-sky-light text-[11px] font-semibold tracking-[0.18em] uppercase">
              Asesores de Seguros · Caracas, Venezuela
            </span>
          </div>

          {/* Main headline */}
          <h1 className="font-display font-extrabold text-white leading-[1.06] tracking-tight text-[44px] sm:text-[58px] md:text-[68px] lg:text-[76px] mb-6">
            Tu tranquilidad,
            <span
              className="block mt-1"
              style={{
                background: 'linear-gradient(90deg, #6DC8E8 0%, #4A9FD5 60%, #6DC8E8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              nuestra misión
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-white/68 text-[16px] sm:text-[18px] leading-relaxed max-w-[580px] mb-10">
            Más de 10 años protegiendo familias y empresas en Venezuela y el mundo
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-14">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-sky text-white font-semibold text-[14px] sm:text-[15px] px-7 py-3.5 rounded-full hover:bg-sky-light active:scale-[0.97] transition-all duration-200 shadow-lg"
              style={{ boxShadow: '0 8px 28px rgba(74,159,213,0.35)' }}
            >
              <WaIcon />
              Cotiza tu Seguro
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center border border-white/35 text-white font-semibold text-[14px] sm:text-[15px] px-7 py-3.5 rounded-full hover:bg-white/10 hover:border-white/55 active:scale-[0.97] transition-all duration-200"
            >
              Conoce nuestros servicios
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-6">
            {BADGES.map(({ Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={13} className="text-sky-light" />
                </div>
                <span className="text-white/70 text-[13px] sm:text-[13.5px] font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 inset-x-0 z-10 flex justify-center">
        <a
          href="#servicios"
          className="flex flex-col items-center text-white/45 hover:text-white/75 transition-colors scroll-arrow"
          aria-label="Ir a servicios"
        >
          <span className="text-[10px] uppercase tracking-[0.24em] mb-2">Explora</span>
          <ChevronDown size={18} />
        </a>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-28 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(21,34,72,0.55), transparent)' }}
        aria-hidden="true"
      />
    </section>
  )
}
