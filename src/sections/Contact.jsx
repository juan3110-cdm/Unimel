import { CLINIC, WA_URL } from '../config'
import { WhatsAppIcon, InstagramIcon, PinIcon, ClockIcon } from '../components/Icons'

function ContactCard({ icon, label, value }) {
  return (
    <div className="flex items-start gap-4 py-5 border-b border-line/70 last:border-b-0 group">
      <div className="w-10 h-10 rounded-full bg-teal-soft border border-teal/15 flex items-center justify-center shrink-0 text-teal transition-all duration-300 group-hover:bg-teal group-hover:text-white group-hover:border-teal group-hover:shadow-teal-sm">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="eyebrow text-muted/80 text-[10px]">{label}</div>
        <div className="mt-1.5 text-[14.5px] leading-relaxed text-ink">{value}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  return (
    <div className="max-w-[1180px] grid md:grid-cols-12 gap-10">
      <div className="md:col-span-7">
        <div className="eyebrow text-teal mb-4 flex items-center gap-3">
          <span className="w-5 h-px bg-teal/40" />
          Contacto y Ubicación
        </div>
        <h4 className="font-serif text-[26px] md:text-[32px] font-extrabold leading-tight text-ink max-w-[520px] tracking-[-0.02em]">
          Estamos en el corazón de
          <span className="text-teal font-bold"> Caracas.</span>
        </h4>

        <a
          href="https://maps.app.goo.gl/Cm4oeG6LDeGEAVp29"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver UNIMEL CARE en Google Maps"
          className="group mt-8 rounded-2xl border border-line overflow-hidden bg-teal-soft/40 relative aspect-[16/10] flex cursor-pointer hover:border-teal/35 transition-all duration-300 hover:shadow-[0_16px_40px_-14px_rgba(13,110,110,0.22)]"
        >
          {/* Grid texture */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(13,110,110,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(13,110,110,0.055) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }} />
          {/* Decorative paths */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,300 C200,260 320,320 480,280 S720,200 800,220" stroke="rgba(13,110,110,0.18)" strokeWidth="1.5" fill="none"/>
            <path d="M0,180 C140,200 260,140 420,170 S680,260 800,240" stroke="rgba(42,183,202,0.18)" strokeWidth="1.5" fill="none"/>
            <path d="M0,380 C180,360 300,400 500,370 S740,300 800,320" stroke="rgba(13,110,110,0.10)" strokeWidth="1" fill="none"/>
          </svg>
          {/* Center content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-teal text-white flex items-center justify-center mb-3 glow-cyan group-hover:scale-110 transition-transform duration-300 shadow-teal-md">
                <PinIcon size={18} />
              </div>
              <div className="font-serif text-[22px] text-ink leading-tight">Terras Plaza</div>
              <div className="text-[12.5px] text-muted mt-1">Avenida América, Caracas</div>
              <div className="mt-3 eyebrow text-teal/60 group-hover:text-teal transition-colors text-[10px]">Ver en Google Maps →</div>
            </div>
          </div>
        </a>
      </div>

      <div className="md:col-span-5">
        <ContactCard
          icon={<PinIcon size={16} />}
          label="Dirección"
          value={<>{CLINIC.address.split(',').slice(0,2).join(',')},<br />{CLINIC.address.split(',').slice(2).join(',').trim()}</>}
        />
        <ContactCard
          icon={<WhatsAppIcon size={16} />}
          label="WhatsApp"
          value={<a href={WA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">+58 {CLINIC.phone.display}</a>}
        />
        <ContactCard
          icon={<InstagramIcon size={16} />}
          label="Instagram"
          value={<a href={CLINIC.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">{CLINIC.instagram}</a>}
        />
        <ContactCard
          icon={<ClockIcon size={16} />}
          label="Horario"
          value={<>{CLINIC.hours.weekdays}<br />{CLINIC.hours.saturday}</>}
        />
      </div>
    </div>
  )
}
