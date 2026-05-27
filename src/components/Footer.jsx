import { CLINIC, WA_URL } from '../config'
import { WhatsAppIcon, InstagramIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-line/70">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <img src="/assets/unimel-logo-transparent.png" alt="UNIMEL CARE" className="h-12 w-auto" />
            <p className="mt-6 font-serif italic text-[20px] md:text-[22px] text-teal leading-snug max-w-[360px]">
              {CLINIC.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                 className="w-10 h-10 rounded-full border border-line bg-white hover:border-teal hover:text-teal text-muted flex items-center justify-center transition-colors">
                <WhatsAppIcon />
              </a>
              <a href={CLINIC.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                 className="w-10 h-10 rounded-full border border-line bg-white hover:border-teal hover:text-teal text-muted flex items-center justify-center transition-colors">
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow text-teal mb-5">Visítanos</div>
            <div className="text-[14px] text-muted leading-[1.85]">
              Terras Plaza<br />Avenida América<br />Caracas, Miranda<br />Venezuela
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow text-teal mb-5">Horario</div>
            <div className="text-[14px] text-muted leading-[1.85]">
              Lun – Vie<br /><span className="text-ink">8:00 – 18:00</span><br />
              Sábados<br /><span className="text-ink">9:00 – 14:00</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="eyebrow text-teal mb-5">Navegación</div>
            <ul className="text-[14px] text-muted space-y-2">
              {[
                { id: 'nosotros', label: 'Sobre Nosotros' },
                { id: 'tratamientos', label: 'Tratamientos' },
                { id: 'equipo', label: 'Equipo' },
                { id: 'agenda', label: 'Agenda tu Cita' },
                { id: 'contacto', label: 'Contacto' },
              ].map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="hover:text-teal transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divider-tinted my-12" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[12px] text-muted">
          <div>© 2025 UNIMEL CARE. Todos los derechos reservados.</div>
          <div className="eyebrow text-muted">Caracas · Venezuela</div>
        </div>
      </div>
    </footer>
  )
}
