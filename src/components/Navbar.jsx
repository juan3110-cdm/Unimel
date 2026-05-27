import { useState, useEffect } from 'react'
import { WA_URL, CLINIC } from '../config'
import { WhatsAppIcon, InstagramIcon, CalendarIcon } from './Icons'

export default function Navbar({ onOpenAgenda }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const links = [
    { label: 'Sobre Nosotros', href: 'nosotros' },
    { label: 'Tratamientos', href: 'tratamientos' },
    { label: 'Testimonios', href: 'testimonios' },
    { label: 'Equipo', href: 'equipo' },
    { label: 'Contacto', href: 'contacto' },
  ]

  const goTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const goHome = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const onDark = !scrolled && !menuOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white/95 backdrop-blur shadow-[0_1px_0_rgba(13,110,110,0.06),0_12px_30px_-22px_rgba(13,110,110,0.18)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-[84px] grid grid-cols-3 items-center">

        {/* LEFT — hamburger */}
        <div className="flex items-center">
          <button
            onClick={() => setMenuOpen(v => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className={`inline-flex items-center gap-3 transition-colors ${onDark ? 'text-white' : 'text-ink'}`}
          >
            <span className="relative w-7 h-6 flex flex-col justify-center items-start">
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? 'w-7 translate-y-[3.5px] rotate-45' : 'w-7 -translate-y-1.5'}`} />
              <span className={`block h-px bg-current absolute top-1/2 -translate-y-1/2 transition-all duration-200 ${menuOpen ? 'opacity-0 w-0' : 'opacity-100 w-5'}`} />
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? 'w-7 -translate-y-[3.5px] -rotate-45' : 'w-7 translate-y-1.5'}`} />
            </span>
            <span className="hidden sm:inline eyebrow text-[11px]">{menuOpen ? 'Cerrar' : 'Menú'}</span>
          </button>
        </div>

        {/* CENTER — logo */}
        <div className="flex items-center justify-center">
          <a href="#inicio" onClick={goHome} aria-label="UNIMEL CARE — inicio">
            <img
              src={onDark ? '/assets/unimel-logo-white.png' : '/assets/unimel-logo-transparent.png'}
              alt="UNIMEL CARE"
              className="h-14 md:h-16 w-auto transition-opacity duration-300"
            />
          </a>
        </div>

        {/* RIGHT — CTA */}
        <div className="flex items-center justify-end">
          <button
            onClick={() => { setMenuOpen(false); onOpenAgenda() }}
            className={`hidden sm:inline-flex items-center uppercase tracking-[0.18em] text-[11px] md:text-[12px] font-medium px-5 md:px-6 py-3 rounded-full transition-all ${
              onDark ? 'border border-white/70 text-white hover:bg-white hover:text-teal' : 'btn-primary'
            }`}
          >
            Agenda tu Cita
          </button>
          <button
            onClick={() => { setMenuOpen(false); onOpenAgenda() }}
            aria-label="Agenda tu Cita"
            className={`sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full ${onDark ? 'bg-white text-teal' : 'btn-primary'}`}
          >
            <CalendarIcon />
          </button>
        </div>
      </div>

      {/* DROPDOWN */}
      <div
        className={`overflow-hidden bg-white transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.6,0,0.2,1)] ${menuOpen ? 'max-h-[640px] opacity-100' : 'max-h-0 opacity-0'}`}
        aria-hidden={!menuOpen}
      >
        <div className="border-t border-line/70">
          <nav className="max-w-[1280px] mx-auto px-6 md:px-10 py-6 md:py-10">
            <div className="eyebrow text-teal/80 mb-6 md:mb-8">Navegación</div>
            <ul className="flex flex-col">
              {links.map((l, i) => (
                <li
                  key={l.href}
                  style={{ transitionDelay: menuOpen ? `${80 + i * 60}ms` : '0ms' }}
                  className={`border-b border-line/70 transform transition-all duration-500 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
                >
                  <button
                    onClick={() => goTo(l.href)}
                    className="group w-full flex items-center justify-between py-5 md:py-6 text-left hover:pl-3 transition-[padding] duration-300"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="font-serif text-teal/60 italic text-[14px] tracking-wider">0{i + 1}</span>
                      <span className="font-serif text-ink text-[28px] md:text-[42px] leading-none tracking-[-0.01em] group-hover:text-teal transition-colors">{l.label}</span>
                    </span>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-teal/50 group-hover:text-teal transition-colors" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="text-[13px] text-muted leading-relaxed">
                {CLINIC.addressShort}<br />
                Lun – Vie 8:00–18:00 · Sáb 9:00–14:00
              </div>
              <div className="flex items-center gap-3">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                   className="w-10 h-10 rounded-full border border-line hover:border-teal hover:text-teal text-muted flex items-center justify-center transition-colors">
                  <WhatsAppIcon />
                </a>
                <a href={CLINIC.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                   className="w-10 h-10 rounded-full border border-line hover:border-teal hover:text-teal text-muted flex items-center justify-center transition-colors">
                  <InstagramIcon />
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {menuOpen && (
        <button
          aria-label="Cerrar menú"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/20 backdrop-blur-[2px] -z-10"
          style={{ top: '84px' }}
        />
      )}
    </header>
  )
}
