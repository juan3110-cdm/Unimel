import { Users, Globe, Zap } from 'lucide-react'

const FEATURES = [
  {
    Icon: Users,
    title: 'Asesoría Personalizada',
    desc: 'Te acompañamos en cada paso del proceso, desde la elección del plan hasta la gestión de tu póliza.',
  },
  {
    Icon: Globe,
    title: 'Cobertura Internacional',
    desc: 'Operamos en Venezuela y el exterior, con alianzas estratégicas en los principales mercados globales.',
  },
  {
    Icon: Zap,
    title: 'Respuesta Rápida',
    desc: 'Atención inmediata vía WhatsApp. Tu tranquilidad no puede esperar, y nosotros lo sabemos.',
  },
]

export default function PorQueElegirnos() {
  return (
    <section className="py-20 lg:py-28 bg-navy-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <p className="eyebrow text-sky mb-3">¿Por qué Confia?</p>
          <h2 className="section-title">Razones para elegirnos</h2>
          <p className="mt-4 text-muted text-[15px] max-w-lg mx-auto leading-relaxed">
            Más de una década de experiencia respaldando cada decisión que tomamos.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 lg:gap-12">
          {FEATURES.map(({ Icon, title, desc }, i) => (
            <div key={title} className="flex flex-col items-center text-center px-2">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md"
                style={{ background: 'linear-gradient(140deg, #4A9FD5 0%, #6DC8E8 100%)' }}
              >
                <Icon size={28} className="text-white" strokeWidth={1.75} />
              </div>
              <h3 className="font-display font-bold text-navy text-[18px] mb-3 leading-snug">
                {title}
              </h3>
              <p className="text-muted text-[14px] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
