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
import { WhatsAppIcon } from './components/Icons'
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
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-12 md:pb-16">
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-end">
            <div className="md:col-span-7">
              <div className="eyebrow text-teal mb-5 flex items-center gap-3">
                <span className="w-6 h-px bg-teal/50" />
                Explora UNIMEL CARE
              </div>
              <h2 className="font-serif text-[34px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-ink font-extrabold">
                Un cuidado integral,
                <span className="block text-teal font-bold">diseñado para ti.</span>
              </h2>
            </div>
            <div className="md:col-span-5 text-muted text-[15px] md:text-[16px] leading-[1.8]">
              Recorre cada capítulo de nuestra clínica — desde nuestra filosofía hasta tu cita.
              Abre las secciones que te interesen.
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
        <section className="relative overflow-hidden border-t border-line/80" style={{
          background: 'linear-gradient(135deg, #f8fafb 0%, #f0fafa 50%, #f8fafb 100%)'
        }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(13,110,110,0.07) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(42,183,202,0.06) 0%, transparent 50%)'
          }} aria-hidden="true" />
          <div className="relative max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28 text-center">
            <div className="eyebrow text-teal mb-6 flex items-center justify-center gap-3">
              <span className="w-5 h-px bg-teal/40" />
              Comienza tu cuidado
              <span className="w-5 h-px bg-teal/40" />
            </div>
            <h3 className="font-serif text-[30px] md:text-[48px] leading-[1.1] text-ink max-w-[800px] mx-auto tracking-[-0.02em] font-extrabold">
              Tu primera consulta es
              <span className="text-teal font-bold"> el primer paso.</span>
            </h3>
            <p className="mt-6 text-muted text-[15px] md:text-[16px] leading-[1.8] max-w-[520px] mx-auto">
              Reserva un espacio con nuestro equipo y diseñemos juntos un plan personalizado para tu piel, tu salud y tu bienestar.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <button onClick={() => openAndScroll('agenda')}
                className="btn-primary uppercase tracking-[0.18em] text-[12px] font-medium px-8 py-4">
                Agenda tu Cita
              </button>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                 className="btn-outline-teal uppercase tracking-[0.18em] text-[12px] font-medium px-8 py-4 inline-flex items-center justify-center gap-2.5">
                <WhatsAppIcon size={16} />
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
