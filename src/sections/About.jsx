import { useRef, useState, useEffect } from 'react'

function YearCountdown({ from, to, duration = 1800 }) {
  const [value, setValue] = useState(from)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - t, 3)
            setValue(Math.round(from + (to - from) * eased))
            if (t < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          io.disconnect()
        }
      })
    }, { threshold: 0.4 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [from, to, duration])

  return <span ref={ref}>{value}</span>
}

function Stat({ label, value, small }) {
  return (
    <div className="rounded-xl border border-line bg-white p-5">
      <div className={`font-serif text-teal ${small ? 'text-[22px]' : 'text-[34px]'} leading-none`}>{value}</div>
      <div className="mt-3 eyebrow text-muted">{label}</div>
    </div>
  )
}

export default function About() {
  return (
    <div className="grid md:grid-cols-12 gap-10 md:gap-14 max-w-[1180px]">
      <div className="md:col-span-7">
        <div className="eyebrow text-teal mb-6">Nuestra Filosofía</div>
        <p className="font-serif text-[26px] md:text-[34px] leading-[1.2] text-ink tracking-[-0.01em]">
          <em className="text-teal">"La piel es el reflejo de tus emociones."</em>
        </p>
        <div className="mt-8 space-y-5 text-[15px] md:text-[16px] leading-[1.75] text-muted max-w-[640px]">
          <p>
            Fundado en 2011, UNIMEL CARE nació con una convicción clara: la medicina estética
            debe ser, ante todo, medicina. Hoy somos referentes en depilación láser y estética
            integral en Caracas, ubicados en el corazón de la ciudad — Terras Plaza, Avenida América.
          </p>
          <p>
            Nuestro enfoque integra la ciencia clínica con el arte de la estética: tratamos
            la piel desde adentro, escuchamos su historia y diseñamos planes que devuelven
            equilibrio antes que apariencia.
          </p>
        </div>
      </div>

      <div className="md:col-span-5 flex flex-col gap-6">
        <div className="rounded-2xl bg-teal-soft/60 p-7 border border-teal/10">
          <div className="eyebrow text-teal/80 mb-3">Desde</div>
          <div className="font-serif text-[64px] md:text-[80px] leading-none text-teal tabular-nums">
            <YearCountdown from={2026} to={2011} />
          </div>
          <p className="mt-4 text-[14px] text-muted leading-relaxed">
            Más de una década perfeccionando un modelo de cuidado que combina rigor médico con experiencia humana.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Especialidades médicas" value="8" />
          <Stat label="Especialistas certificados" value="8" />
          <Stat label="Tecnología láser" value="Primelase" small />
          <Stat label="Sede" value="Caracas" small />
        </div>
      </div>
    </div>
  )
}
