import { useRef, useEffect } from 'react'
import { WA_URL } from '../config'

export default function Hero({ onAgenda, onConocenos }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [])

  return (
    <section id="inicio" className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden text-white">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover object-top md:object-left-top z-0"
        style={{ transform: 'scale(1.06)', transformOrigin: 'center top' }}
        autoPlay muted loop playsInline preload="auto" aria-hidden="true"
      >
        <source src="/assets/hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 video-placeholder -z-10" aria-hidden="true" />
      <div className="absolute inset-0 hero-grad z-[1]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-44 scrim-bottom z-[1]" aria-hidden="true" />
      <div
        className="absolute bottom-0 right-0 z-[2] pointer-events-none"
        style={{ width: 320, height: 220, background: 'radial-gradient(120% 100% at 100% 100%, rgba(8,30,36,0.95) 0%, rgba(8,30,36,0.75) 30%, rgba(13,110,110,0.45) 55%, rgba(13,110,110,0) 80%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 h-full max-w-[1280px] mx-auto px-6 md:px-10 flex items-center">
        <div className="max-w-[620px]">
          <div className="eyebrow text-white/85 flex items-center gap-3">
            <span className="block w-8 h-px bg-white/60" />
            Medicina Estética · Caracas, Venezuela
          </div>
          <h1 className="font-serif text-white mt-7 leading-[1.04] tracking-[-0.01em] text-[52px] md:text-[72px] lg:text-[80px] font-light">
            Expertos en estética médica,
            <span className="block italic font-normal text-white/95"> centrados en ti.</span>
          </h1>
          <p className="mt-7 text-[16px] md:text-[18px] leading-relaxed text-white/85 max-w-[560px]">
            Desde 2011, transformando vidas con ciencia, tecnología y un cuidado profundamente humano.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button onClick={onAgenda} className="btn-primary uppercase tracking-[0.18em] text-[12px] font-medium px-7 py-4">
              Agenda tu Cita
            </button>
            <button onClick={onConocenos} className="btn-outline-white uppercase tracking-[0.18em] text-[12px] font-medium px-7 py-4">
              Conócenos
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 inset-x-0 z-10">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="text-white/75 text-[11px] md:text-[12px] uppercase tracking-[0.22em] flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Líderes desde 2011</span><span className="opacity-50">·</span>
            <span>Tecnología Primelase</span><span className="opacity-50">·</span>
            <span>Tratamientos Personalizados</span>
          </div>
          <button onClick={onConocenos} className="hidden md:flex flex-col items-center text-white/80 hover:text-white scroll-arrow" aria-label="Desplázate hacia abajo">
            <span className="text-[10px] uppercase tracking-[0.24em] mb-2">Explora</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v16M6 14l6 6 6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  )
}
