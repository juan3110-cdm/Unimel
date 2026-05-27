import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AccordionRow from './components/AccordionRow'
import WhatsAppButton from './components/WhatsAppButton'
import Footer from './components/Footer'
import About from './sections/About'
import Treatments from './sections/Treatments'
import Testimonials from './sections/Testimonials'
import Team from './sections/Team'
import Booking from './sections/Booking'
import Contact from './sections/Contact'
import { WA_URL } from './config'

const ROWS = [
  { key: 'nosotros',     number: '01', label: 'Sobre Nosotros',        preview: 'Quiénes somos y nuestra filosofía médica',              content: <About /> },
  { key: 'tratamientos', number: '02', label: 'Nuestros Tratamientos', preview: 'Soluciones médico-estéticas de última generación',       content: <Treatments /> },
  { key: 'testimonios',  number: '03', label: 'Testimonios de Pacientes', preview: 'Lo que dicen quienes nos han confiado su cuidado',    content: <Testimonials /> },
  { key: 'equipo',       number: '04', label: 'Nuestro Equipo',        preview: 'Especialistas comprometidos con tu bienestar',           content: <Team /> },
  { key: 'agenda',       number: '05', label: 'Agenda tu Cita',        preview: 'Reserva tu consulta con nuestro equipo',                 content: <Booking /> },
  { key: 'contacto',     number: '06', label: 'Contacto y Ubicación',  preview: 'Estamos en el corazón de Caracas',                      content: <Contact /> },
]

export default function App() {
  const [openRows, setOpenRows] = useState({ nosotros: true })

  const toggle = key => setOpenRows(s => ({ ...s, [key]: !s[key] }))

  const openAndScroll = key => {
    setOpenRows(s => ({ ...s, [key]: true }))
    setTimeout(() => {
      const el = document.getElementById(key)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  return (
    <div className="min-h-screen">
      <Navbar onOpenAgenda={() => openAndScroll('agenda')} />

      <Hero
        onAgenda={() => openAndScroll('agenda')}
        onConocenos={() => openAndScroll('nosotros')}
      />

      <main className="relative bg-white">
        {/* Intro */}
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-10 md:pb-14">
          <div className="grid md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-7">
              <div className="eyebrow text-teal mb-5">Explora UNIMEL CARE</div>
              <h2 className="font-serif text-[40px] md:text-[56px] leading-[1.05] tracking-[-0.01em] text-ink">
                Un cuidado integral,
                <span className="block italic text-teal">diseñado para ti.</span>
              </h2>
            </div>
            <div className="md:col-span-5 text-muted text-[15px] md:text-[16px] leading-relaxed">
              Recorre cada capítulo de nuestra clínica — desde nuestra filosofía hasta tu cita.
              Abre las secciones que te interesen; puedes mantener varias abiertas al mismo tiempo.
            </div>
          </div>
        </div>

        {/* Accordion */}
        <section className="max-w-[1280px] mx-auto border-t border-line/80">
          {ROWS.map(r => (
            <AccordionRow
              key={r.key}
              id={r.key}
              number={r.number}
              label={r.label}
              preview={r.preview}
              open={!!openRows[r.key]}
              onToggle={() => toggle(r.key)}
            >
              {r.content}
            </AccordionRow>
          ))}
        </section>

        {/* CTA strip */}
        <section className="bg-surface border-t border-line/80">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28 text-center">
            <div className="eyebrow text-teal mb-6">Comienza tu cuidado</div>
            <h3 className="font-serif text-[36px] md:text-[56px] leading-[1.05] text-ink max-w-[820px] mx-auto tracking-[-0.01em]">
              Tu primera consulta es
              <span className="italic text-teal"> el primer paso.</span>
            </h3>
            <p className="mt-6 text-muted text-[15px] md:text-[16px] leading-relaxed max-w-[560px] mx-auto">
              Reserva un espacio con nuestro equipo y diseñemos juntos un plan personalizado para tu piel, tu salud y tu bienestar.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <button onClick={() => openAndScroll('agenda')}
                className="btn-primary uppercase tracking-[0.18em] text-[12px] font-medium px-7 py-4">
                Agenda tu Cita
              </button>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                 className="btn-outline-teal uppercase tracking-[0.18em] text-[12px] font-medium px-7 py-4 inline-flex items-center justify-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.7 11.7 0 0 0 3.2 19.1L2 22.5l3.5-1.1A11.7 11.7 0 1 0 20.5 3.5Zm-8.4 18a9.6 9.6 0 0 1-4.9-1.3l-.3-.2-2.1.6.6-2-.2-.3a9.6 9.6 0 1 1 6.9 3.2Zm5.5-7.2c-.3-.1-1.8-.9-2-1s-.5-.2-.7.1-.8 1-.9 1.2-.3.2-.5.1a7.8 7.8 0 0 1-2.3-1.4 8.7 8.7 0 0 1-1.6-2c-.2-.3 0-.4.1-.6l.4-.5a2 2 0 0 0 .3-.5.5.5 0 0 0 0-.5c0-.1-.7-1.7-.9-2.3s-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.6c0 1.5 1.1 3 1.3 3.2s2.2 3.4 5.4 4.8a17.7 17.7 0 0 0 1.8.7 4.3 4.3 0 0 0 2 .1 3.2 3.2 0 0 0 2.1-1.5 2.6 2.6 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.3Z"/></svg>
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
