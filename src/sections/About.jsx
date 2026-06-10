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
    <div className="rounded-xl border border-line bg-white p-5 hover:border-teal/30 hover:shadow-[0_8px_24px_-10px_rgba(13,110,110,0.15)] transition-all duration-300">
      <div className={`font-serif text-teal ${small ? 'text-[21px]' : 'text-[32px]'} leading-none`}>{value}</div>
      <div className="mt-2.5 eyebrow text-muted/80 text-[10px]">{label}</div>
    </div>
  )
}

export default function About() {
  return (
    <div className="grid md:grid-cols-12 gap-10 md:gap-14 max-w-[1180px]">
      <div className="md:col-span-7">
        <div className="eyebrow text-teal mb-6 flex items-center gap-3">
          <span className="w-5 h-px bg-teal/40" />
          Nuestra Filosofía
        </div>
        <p className="font-serif text-[24px] md:text-[32px] leading-[1.25] text-ink tracking-[-0.02em] font-bold">
          <span className="text-teal">"La piel es el reflejo de tus emociones."</span>
        </p>
        <div className="mt-8 space-y-5 text-[15px] md:text-[16px] leading-[1.80] text-muted max-w-[620px]">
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

        {/* Accent rule */}
        <div className="mt-10 pt-8 border-t border-line/60 flex items-center gap-4">
          <div className="w-2 h-2 rounded-full bg-teal" />
          <span className="eyebrow text-muted">Medicina estética con rigor clínico desde 2011</span>
        </div>
      </div>

      <div className="md:col-span-5 flex flex-col gap-5">
        {/* Year card */}
        <div className="rounded-2xl overflow-hidden relative border border-teal/15" style={{
          background: 'linear-gradient(135deg, rgba(13,110,110,0.08) 0%, rgba(42,183,202,0.06) 100%)'
        }}>
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-teal/5 -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
          <div className="relative p-7">
            <div className="eyebrow text-teal/70 mb-2">Fundada en</div>
            <div className="font-serif text-[64px] md:text-[76px] leading-none text-teal tabular-nums font-black">
              <YearCountdown from={2026} to={2011} />
            </div>
            <p className="mt-4 text-[13.5px] text-muted leading-relaxed max-w-[280px]">
              Más de una década perfeccionando un modelo de cuidado que combina rigor médico con experiencia humana.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Stat label="Especialidades médicas" value="8" />
          <Stat label="Especialistas certificados" value="8" />
          <Stat label="Tecnología láser" value="Primelase" small />
          <Stat label="Sede" value="Caracas" small />
        </div>
      </div>
    </div>
  )
}
