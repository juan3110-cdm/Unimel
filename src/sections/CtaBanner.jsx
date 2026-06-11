import { WA_URL } from '../config'

const WaIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
)

export default function CtaBanner() {
  return (
    <section
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: 'linear-gradient(140deg, #091629 0%, #1B2B5E 55%, #152248 100%)' }}
    >
      {/* Dot-grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(74,159,213,0.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />
      {/* Bottom glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 55% at 50% 100%, rgba(74,159,213,0.14) 0%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="eyebrow text-sky-light mb-5">Cotización Gratuita</p>

        <h2 className="font-display font-extrabold text-white leading-tight tracking-tight text-[30px] sm:text-[42px] md:text-[52px] mb-5">
          ¿Listo para proteger
          <span
            className="block"
            style={{
              background: 'linear-gradient(90deg, #6DC8E8, #4A9FD5)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            lo que más importa?
          </span>
        </h2>

        <p className="text-white/60 text-[15px] sm:text-[17px] leading-relaxed max-w-xl mx-auto mb-10">
          Solicita tu cotización gratuita ahora mismo. Nuestro equipo te responde en minutos.
        </p>

        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#25D366] text-white font-bold text-[15px] sm:text-[16px] px-8 sm:px-10 py-4 sm:py-5 rounded-full hover:bg-[#22c35e] active:scale-[0.97] transition-all duration-200 wa-pulse"
          style={{ boxShadow: '0 8px 32px rgba(37,211,102,0.30)' }}
        >
          <WaIcon />
          Escribenos por WhatsApp
        </a>
      </div>
    </section>
  )
}
