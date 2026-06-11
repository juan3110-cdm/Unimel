import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { WA_URL } from '../config'

const NAV_LINKS = [
  { label: 'Inicio',       href: '#inicio' },
  { label: 'Servicios',    href: '#servicios' },
  { label: 'Nosotros',     href: '#nosotros' },
  { label: 'Aseguradoras', href: '#aseguradoras' },
  { label: 'Contacto',     href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        scrolled || open
          ? 'shadow-[0_1px_0_rgba(27,43,94,0.08),0_8px_28px_-10px_rgba(27,43,94,0.14)]'
          : 'shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px] sm:h-[72px]">

          {/* Logo */}
          <a href="#inicio" aria-label="Confia — Inicio" onClick={close}>
            <Logo />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5" aria-label="Navegación principal">
            {NAV_LINKS.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-[13.5px] font-medium text-ink/70 hover:text-navy hover:bg-navy-50 rounded-lg transition-all duration-200"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA + mobile hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy text-white text-[12.5px] font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full hover:bg-navy-dark active:scale-[0.97] transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Cotiza Ahora
            </a>
            <button
              onClick={() => setOpen(o => !o)}
              aria-expanded={open}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-navy-50 transition-colors text-navy"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          open ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="border-t border-line bg-white">
          <nav className="px-4 pt-3 pb-2 space-y-0.5">
            {NAV_LINKS.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="flex items-center px-4 py-3 text-[15px] font-medium text-ink hover:text-navy hover:bg-navy-50 rounded-xl transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="px-4 pb-5 pt-2">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="flex items-center justify-center w-full bg-navy text-white font-semibold text-[14px] py-3 rounded-full hover:bg-navy-dark transition-colors"
            >
              Cotiza Ahora
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
