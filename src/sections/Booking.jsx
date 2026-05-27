import { useState } from 'react'
import { WA_URL, CLINIC } from '../config'
import { SPECIALTIES } from '../data/treatments'
import { WhatsAppIcon, CalendarIcon, CheckIcon } from '../components/Icons'

function Field({ label, value, onChange, error, placeholder, type = 'text' }) {
  return (
    <div>
      <div className="field-label">{label}</div>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} className="field" />
      {error && <div className="text-[12px] text-red-500 mt-1">{error}</div>}
    </div>
  )
}

export default function Booking() {
  const [data, setData] = useState({ nombre: '', correo: '', telefono: '', fecha: '', especialidad: '', mensaje: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const set = k => e => setData(d => ({ ...d, [k]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!data.nombre.trim()) errs.nombre = 'Por favor indícanos tu nombre.'
    if (!data.correo.trim() || !/^\S+@\S+\.\S+$/.test(data.correo)) errs.correo = 'Necesitamos un correo válido.'
    if (!data.telefono.trim()) errs.telefono = 'Tu teléfono nos ayuda a confirmar.'
    if (!data.especialidad) errs.especialidad = 'Selecciona una especialidad.'
    return errs
  }

  const submit = () => {
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      // TODO: conectar a backend/servicio de correo
      setSubmitted(true)
    }
  }

  const reset = () => {
    setData({ nombre: '', correo: '', telefono: '', fecha: '', especialidad: '', mensaje: '' })
    setErrors({})
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div className="max-w-[760px]">
        <div className="rounded-2xl bg-teal-soft border border-teal/15 p-10 md:p-14 text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-teal text-white flex items-center justify-center mb-6">
            <CheckIcon size={20} />
          </div>
          <h4 className="font-serif text-[30px] md:text-[36px] leading-tight text-ink">
            ¡Gracias, <span className="italic text-teal">{data.nombre.split(' ')[0] || 'bienvenido'}</span>!
          </h4>
          <p className="mt-5 text-[15px] md:text-[16px] text-muted leading-relaxed max-w-[520px] mx-auto">
            Hemos recibido tu solicitud. Nuestro equipo se pondrá en contacto contigo muy pronto para confirmar tu cita y guiarte en los siguientes pasos.
          </p>
          <div className="mt-8 inline-flex items-center justify-center gap-4 text-[13px] text-muted">
            <span className="eyebrow text-teal">Solicitud confirmada</span>
            <span className="w-px h-4 bg-line" />
            <span>Respuesta usualmente en menos de 24h</span>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={WA_URL} target="_blank" rel="noopener noreferrer"
               className="btn-primary uppercase tracking-[0.18em] text-[12px] font-medium px-6 py-3.5 inline-flex items-center gap-2">
              <WhatsAppIcon /> Escríbenos por WhatsApp
            </a>
            <button onClick={reset} className="btn-outline-teal uppercase tracking-[0.18em] text-[12px] font-medium px-6 py-3.5">
              Enviar otra solicitud
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-[1180px] grid md:grid-cols-12 gap-10">
      <div className="md:col-span-5">
        <div className="eyebrow text-teal mb-4">Agenda tu Cita</div>
        <h4 className="font-serif text-[28px] md:text-[36px] leading-tight text-ink max-w-[400px]">
          Reserva tu consulta con
          <span className="italic text-teal"> nuestro equipo.</span>
        </h4>
        <p className="mt-6 text-[15px] text-muted leading-relaxed max-w-[400px]">
          Cuéntanos un poco sobre lo que buscas. Te contactaremos para coordinar tu primera visita.
        </p>
        <div className="mt-10 pt-8 border-t border-line/70">
          <div className="eyebrow text-muted mb-3">¿Prefieres mensaje directo?</div>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-3 text-teal hover:text-teal-deep transition-colors">
            <WhatsAppIcon />
            <span className="text-[15px] font-medium">{CLINIC.phone.display}</span>
          </a>
        </div>
      </div>

      <div className="md:col-span-7">
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
          <Field label="Nombre completo" value={data.nombre} onChange={set('nombre')} error={errors.nombre} placeholder="Tu nombre" />
          <Field label="Correo electrónico" value={data.correo} onChange={set('correo')} error={errors.correo} placeholder="tu@correo.com" type="email" />
          <Field label="Teléfono" value={data.telefono} onChange={set('telefono')} error={errors.telefono} placeholder="+58 412-000-0000" />
          <Field label="Fecha preferida" value={data.fecha} onChange={set('fecha')} type="date" />
          <div className="sm:col-span-2">
            <div className="field-label">Especialidad de interés</div>
            <select value={data.especialidad} onChange={set('especialidad')} className="field">
              <option value="">Selecciona una especialidad…</option>
              {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.especialidad && <div className="text-[12px] text-red-500 mt-1">{errors.especialidad}</div>}
          </div>
          <div className="sm:col-span-2">
            <div className="field-label">Mensaje</div>
            <textarea value={data.mensaje} onChange={set('mensaje')} rows={3}
              placeholder="Cuéntanos brevemente lo que te gustaría tratar (opcional)…"
              className="field resize-none" />
          </div>
        </div>
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:justify-between">
          <div className="text-[12px] text-muted leading-relaxed max-w-[360px]">
            Al enviar, aceptas que un miembro de nuestro equipo te contacte para coordinar tu cita. Tus datos se manejan con confidencialidad.
          </div>
          <button type="button" onClick={submit}
            className="btn-primary uppercase tracking-[0.18em] text-[12px] font-medium px-7 py-4 inline-flex items-center gap-3">
            <CalendarIcon /> Enviar Solicitud
          </button>
        </div>
      </div>
    </div>
  )
}
