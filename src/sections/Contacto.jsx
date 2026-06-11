import { useState } from 'react'
import { MapPin, Phone, MessageSquare } from 'lucide-react'
import { WA_URL, COMPANY } from '../config'

const TIPOS = [
  'Seguro de Auto',
  'Seguro de Vida',
  'Seguro de Hogar',
  'Seguro de Salud',
  'Seguro Empresarial',
  'Seguro de Viaje',
]

const WaIcon = () => (
  <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
)

const FIELD_CLS = 'w-full border border-line rounded-xl px-4 py-3 text-[14px] text-ink placeholder-muted/50 focus:outline-none focus:border-navy transition-colors bg-white'
const LABEL_CLS = 'block text-[11px] font-semibold text-muted uppercase tracking-[0.14em] mb-1.5'

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', tipo: '', mensaje: '' })

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    const parts = [
      `Hola Confia, soy ${form.nombre}.`,
      form.email    && `Email: ${form.email}.`,
      form.telefono && `Teléfono: ${form.telefono}.`,
      form.tipo     && `Tipo de seguro: ${form.tipo}.`,
      form.mensaje  && `Mensaje: ${form.mensaje}`,
    ].filter(Boolean)
    window.open(`https://wa.me/${COMPANY.phone.waNumber}?text=${encodeURIComponent(parts.join(' '))}`, '_blank')
  }

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <p className="eyebrow text-sky mb-3">Contacto</p>
          <h2 className="section-title">¿Tienes alguna pregunta?</h2>
          <p className="mt-4 text-muted text-[15px] max-w-xl mx-auto leading-relaxed">
            Estamos aquí para ayudarte. Completa el formulario o contáctanos directamente.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Left — contact info */}
          <div>
            <h3 className="font-display font-bold text-navy text-[22px] mb-8">
              Información de Contacto
            </h3>

            <div className="space-y-6 mb-10">
              {[
                { Icon: MapPin,        label: 'Ubicación',  value: COMPANY.address,       href: null },
                { Icon: Phone,         label: 'Teléfono',   value: COMPANY.phone.display, href: `tel:+${COMPANY.phone.waNumber}` },
                { Icon: MessageSquare, label: 'WhatsApp',   value: 'Disponible ahora',    href: WA_URL },
              ].map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-navy-50 flex items-center justify-center flex-shrink-0">
                    <Icon size={19} className="text-navy" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-[13.5px] mb-0.5">{label}</p>
                    {href
                      ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-navy text-[14px] hover:text-sky transition-colors font-medium">{value}</a>
                      : <p className="text-muted text-[14px]">{value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Direct WA card */}
            <div className="rounded-2xl bg-navy p-6">
              <p className="text-white/65 text-[13.5px] mb-4">¿Prefieres una respuesta rápida?</p>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#25D366] text-white font-semibold text-[13.5px] px-5 py-2.5 rounded-full hover:bg-[#22c35e] transition-colors"
              >
                <WaIcon />
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white rounded-2xl shadow-sm border border-line p-7 sm:p-8">
            <h3 className="font-display font-bold text-navy text-[20px] mb-6">
              Envíanos tu consulta
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className={LABEL_CLS}>Nombre completo</label>
                <input
                  type="text" required
                  value={form.nombre} onChange={set('nombre')}
                  placeholder="Tu nombre"
                  className={FIELD_CLS}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLS}>Email</label>
                  <input
                    type="email"
                    value={form.email} onChange={set('email')}
                    placeholder="tu@email.com"
                    className={FIELD_CLS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Teléfono</label>
                  <input
                    type="tel"
                    value={form.telefono} onChange={set('telefono')}
                    placeholder="+58 000-0000000"
                    className={FIELD_CLS}
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLS}>Tipo de seguro</label>
                <select
                  value={form.tipo} onChange={set('tipo')}
                  className={`${FIELD_CLS} appearance-none cursor-pointer`}
                >
                  <option value="">Selecciona un tipo</option>
                  {TIPOS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className={LABEL_CLS}>Mensaje</label>
                <textarea
                  rows={4}
                  value={form.mensaje} onChange={set('mensaje')}
                  placeholder="Cuéntanos sobre tu necesidad de seguro..."
                  className={`${FIELD_CLS} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-navy text-white font-semibold text-[14px] py-3.5 rounded-xl hover:bg-navy-dark active:scale-[0.98] transition-all duration-200"
              >
                Enviar consulta
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
