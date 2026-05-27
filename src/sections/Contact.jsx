import { CLINIC, WA_URL } from '../config'

function ContactCard({ icon, label, value }) {
  return (
    <div className="flex items-start gap-5 py-5 border-b border-line/80 last:border-b-0">
      <div className="w-11 h-11 rounded-full bg-teal-soft border border-teal/15 flex items-center justify-center shrink-0 text-teal">
        {icon}
      </div>
      <div className="flex-1">
        <div className="eyebrow text-muted">{label}</div>
        <div className="mt-1.5 text-[15px] leading-relaxed text-ink">{value}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  return (
    <div className="max-w-[1180px] grid md:grid-cols-12 gap-10">
      <div className="md:col-span-7">
        <div className="eyebrow text-teal mb-4">Contacto y Ubicación</div>
        <h4 className="font-serif text-[28px] md:text-[36px] leading-tight text-ink max-w-[560px]">
          Estamos en el corazón de
          <span className="italic text-teal"> Caracas.</span>
        </h4>

        <a
          href="https://maps.app.goo.gl/Cm4oeG6LDeGEAVp29"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver UNIMEL CARE en Google Maps"
          className="group mt-8 rounded-2xl border border-line overflow-hidden bg-teal-soft/40 relative aspect-[16/10] flex cursor-pointer hover:border-teal/40 transition-colors duration-300"
        >
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(13,110,110,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(13,110,110,0.06) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }} />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,300 C200,260 320,320 480,280 S720,200 800,220" stroke="rgba(13,110,110,0.2)" strokeWidth="1.5" fill="none"/>
            <path d="M0,180 C140,200 260,140 420,170 S680,260 800,240" stroke="rgba(42,183,202,0.2)" strokeWidth="1.5" fill="none"/>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-teal text-white flex items-center justify-center mb-3 glow-cyan group-hover:scale-110 transition-transform duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13Z"/><circle cx="12" cy="9" r="2.5"/></svg>
              </div>
              <div className="font-serif text-[22px] text-ink">Terras Plaza</div>
              <div className="text-[13px] text-muted mt-1">Avenida América, Caracas</div>
              <div className="mt-3 eyebrow text-teal/70 group-hover:text-teal transition-colors">Ver en Google Maps →</div>
            </div>
          </div>
        </a>
      </div>

      <div className="md:col-span-5 space-y-0">
        <ContactCard
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13Z"/><circle cx="12" cy="9" r="2.5"/></svg>}
          label="Dirección"
          value={<>{CLINIC.address.split(',').slice(0,2).join(',')},<br />{CLINIC.address.split(',').slice(2).join(',').trim()}</>}
        />
        <ContactCard
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.7 11.7 0 0 0 3.2 19.1L2 22.5l3.5-1.1A11.7 11.7 0 1 0 20.5 3.5Zm-8.4 18a9.6 9.6 0 0 1-4.9-1.3l-.3-.2-2.1.6.6-2-.2-.3a9.6 9.6 0 1 1 6.9 3.2Zm5.5-7.2c-.3-.1-1.8-.9-2-1s-.5-.2-.7.1-.8 1-.9 1.2-.3.2-.5.1a7.8 7.8 0 0 1-2.3-1.4 8.7 8.7 0 0 1-1.6-2c-.2-.3 0-.4.1-.6l.4-.5a2 2 0 0 0 .3-.5.5.5 0 0 0 0-.5c0-.1-.7-1.7-.9-2.3s-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.6c0 1.5 1.1 3 1.3 3.2s2.2 3.4 5.4 4.8a17.7 17.7 0 0 0 1.8.7 4.3 4.3 0 0 0 2 .1 3.2 3.2 0 0 0 2.1-1.5 2.6 2.6 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.3Z"/></svg>}
          label="WhatsApp"
          value={<a href={WA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">+58 {CLINIC.phone.display}</a>}
        />
        <ContactCard
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/></svg>}
          label="Instagram"
          value={<a href={CLINIC.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">{CLINIC.instagram}</a>}
        />
        <ContactCard
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>}
          label="Horario"
          value={<>{CLINIC.hours.weekdays}<br />{CLINIC.hours.saturday}</>}
        />
      </div>
    </div>
  )
}
