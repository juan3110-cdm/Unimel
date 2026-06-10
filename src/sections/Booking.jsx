import { useState } from 'react'
import { WA_URL, CLINIC } from '../config'
import { SPECIALTIES } from '../data/treatments'
import { WhatsAppIcon, CalendarIcon, CheckIcon } from '../components/Icons'

function Field({ label, value, onChange, error, placeholder, type = 'text' }) {
  return (
    <div className="group">
      <div className={`field-label transition-colors duration-200 ${value ? 'text-teal/80' : ''}`}>{label}</div>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="field"
      />
      {error && <div className="text-[11.5px] text-red-500 mt-1.5 flex items-center gap-1.5">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
        {error}
      </div>}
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
      <div className="max-w-[720px] fade-up">
        <div className="rounded-2xl border border-teal/20 p-10 md:p-14 text-center" style={{
          background: 'linear-gradient(135deg, rgba(240,250,250,0.9) 0%, rgba(240,250,250,0.5) 100%)'
        }}>
          <div className="mx-auto w-14 h-14 rounded-full bg-teal text-white flex items-center justify-center mb-6 shadow-teal-md">
            <CheckIcon size={22} />
          </div>
          <h4 className="font-serif text-[26px] md:text-[32px] font-extrabold leading-tight text-ink tracking-[-0.02em]">
            ¡Gracias, <span className="text-teal font-bold">{data.nombre.split(' ')[0] || 'bienvenido'}</span>!
          </h4>
          <p className="mt-5 text-[14.5px] md:text-[15.5px] text-muted leading-[1.8] max-w-[480px] mx-auto">
            Hemos recibido tu solicitud. Nuestro equipo se pondrá en contacto contigo muy pronto para confirmar tu cita y guiarte en los siguientes pasos.
          </p>
          <div className="mt-7 inline-flex items-center justify-center gap-4 text-[11px]">
            <span className="eyebrow text-teal">Solicitud confirmada</span>
            <span className="w-px h-4 bg-line" />
            <span className="text-muted">Respuesta en menos de 24h</span>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={WA_URL} target="_blank" rel="noopener noreferrer"
               className="btn-primary uppercase tracking-[0.18em] text-[11.5px] font-medium px-6 py-3.5 inline-flex items-center gap-2">
              <WhatsAppIcon size={15} /> Escríbenos por WhatsApp
            </a>
            <button onClick={reset} className="btn-outline-teal uppercase tracking-[0.18em] text-[11.5px] font-medium px-6 py-3.5">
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
        <div className="eyebrow text-teal mb-4 flex items-center gap-3">
          <span className="w-5 h-px bg-teal/40" />
          Agenda tu Cita
        </div>
        <h4 className="font-serif text-[24px] md:text-[30px] font-extrabold leading-tight text-ink max-w-[380px] tracking-[-0.02em]">
          Reserva tu consulta con
          <span className="text-teal font-bold"> nuestro equipo.</span>
        </h4>
        <p className="mt-5 text-[14.5px] text-muted leading-[1.8] max-w-[380px]">
          Cuéntanos un poco sobre lo que buscas. Te contactaremos para coordinar tu primera visita.
        </p>
        <div className="mt-10 pt-7 border-t border-line/60">
          <div className="eyebrow text-muted/80 mb-3 text-[10px]">¿Prefieres mensaje directo?</div>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-3 text-teal hover:text-teal-deep transition-colors group">
            <div className="w-9 h-9 rounded-full bg-teal-soft border border-teal/20 flex items-center justify-center group-hover:bg-teal group-hover:text-white group-hover:border-teal transition-all duration-300">
              <WhatsAppIcon size={15} />
            </div>
            <span className="text-[14.5px] font-medium">{CLINIC.phone.display}</span>
          </a>
        </div>
      </div>

      <div className="md:col-span-7">
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1">
          <Field label="Nombre completo" value={data.nombre} onChange={set('nombre')} error={errors.nombre} placeholder="Tu nombre" />
          <Field label="Correo electrónico" value={data.correo} onChange={set('correo')} error={errors.correo} placeholder="tu@correo.com" type="email" />
          <Field label="Teléfono" value={data.telefono} onChange={set('telefono')} error={errors.telefono} placeholder="+58 412-000-0000" />
          <Field label="Fecha preferida" value={data.fecha} onChange={set('fecha')} type="date" />
          <div className="sm:col-span-2">
            <div className={`field-label transition-colors duration-200 ${data.especialidad ? 'text-teal/80' : ''}`}>Especialidad de interés</div>
            <select value={data.especialidad} onChange={set('especialidad')} className="field">
              <option value="">Selecciona una especialidad…</option>
              {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.especialidad && <div className="text-[11.5px] text-red-500 mt-1.5 flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
              {errors.especialidad}
            </div>}
          </div>
          <div className="sm:col-span-2">
            <div className="field-label">Mensaje</div>
            <textarea value={data.mensaje} onChange={set('mensaje')} rows={3}
              placeholder="Cuéntanos brevemente lo que te gustaría tratar (opcional)…"
              className="field resize-none" />
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:justify-between">
          <div className="text-[11.5px] text-muted leading-relaxed max-w-[340px]">
            Al enviar, aceptas que un miembro de nuestro equipo te contacte para coordinar tu cita. Tus datos se manejan con confidencialidad.
          </div>
          <button type="button" onClick={submit}
            className="btn-primary uppercase tracking-[0.18em] text-[11.5px] font-medium px-7 py-4 inline-flex items-center gap-2.5 shrink-0">
            <CalendarIcon size={16} /> Enviar Solicitud
          </button>
        </div>
      </div>
    </div>
  )
}
