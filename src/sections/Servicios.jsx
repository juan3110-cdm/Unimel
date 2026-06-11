import { Car, Heart, Home, Activity, Building2, Plane, ArrowRight } from 'lucide-react'

const SERVICES = [
  {
    Icon: Car,
    title: 'Seguro de Auto',
    desc: 'Protege tu vehículo ante cualquier imprevisto con la cobertura que mejor se adapta a tus necesidades.',
  },
  {
    Icon: Heart,
    title: 'Seguro de Vida',
    desc: 'Asegura el futuro de quienes más quieres con planes diseñados para tu completa tranquilidad.',
  },
  {
    Icon: Home,
    title: 'Seguro de Hogar',
    desc: 'Tu hogar merece la mejor protección. Cubre daños estructurales, robo y responsabilidad civil.',
  },
  {
    Icon: Activity,
    title: 'Seguro de Salud',
    desc: 'Atención médica sin preocupaciones, con acceso a las mejores clínicas y especialistas.',
  },
  {
    Icon: Building2,
    title: 'Seguro Empresarial',
    desc: 'Soluciones a medida para tu negocio. Protege tus activos, personal y continuidad operativa.',
  },
  {
    Icon: Plane,
    title: 'Seguro de Viaje',
    desc: 'Viaja con total tranquilidad. Cobertura médica, cancelaciones y asistencia en el exterior.',
  },
]

export default function Servicios() {
  return (
    <section id="servicios" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <p className="eyebrow text-sky mb-3">Nuestros Servicios</p>
          <h2 className="section-title">Protección para cada etapa de tu vida</h2>
          <p className="mt-4 text-muted text-[15px] max-w-xl mx-auto leading-relaxed">
            Ofrecemos una amplia gama de seguros personalizados para proteger lo que más te importa.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="group relative bg-white rounded-2xl border border-line p-7 hover:shadow-[0_12px_40px_-10px_rgba(27,43,94,0.18)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Navy top accent */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-navy rounded-t-2xl" />

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center mb-5 group-hover:bg-navy group-hover:scale-105 transition-all duration-300">
                <Icon size={22} className="text-navy group-hover:text-white transition-colors duration-300" />
              </div>

              <h3 className="font-display font-bold text-navy text-[17px] mb-2.5 leading-snug">
                {title}
              </h3>
              <p className="text-muted text-[13.5px] leading-relaxed mb-5">
                {desc}
              </p>

              <a
                href="#contacto"
                className="inline-flex items-center gap-1.5 text-navy font-semibold text-[13px] group-hover:gap-2.5 transition-all duration-200"
              >
                Más info
                <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
