import { useState } from 'react'
import { TEAM } from '../data/team'

function DoctorCard({ doctor, index }) {
  const [imgError, setImgError] = useState(false)

  return (
    <article className="group rounded-2xl border border-line bg-white p-6 hover:border-teal/40 hover:bg-teal-soft/30 transition-all duration-500">
      <div className="aspect-[4/5] w-full rounded-xl overflow-hidden relative">
        {doctor.photo && !imgError ? (
          <img
            src={doctor.photo}
            alt={doctor.name}
            className="w-full h-full object-cover object-top"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="doctor-avatar w-full h-full flex items-center justify-center">
            <span className="font-serif text-white text-[64px] tracking-wider opacity-90">{doctor.initials}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-3 left-3 eyebrow text-white/80 bg-black/20 backdrop-blur rounded-full px-3 py-1">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>
      <div className="mt-5">
        <div className="eyebrow text-teal">{doctor.specialty}</div>
        <h5 className="font-serif text-[22px] text-ink leading-tight mt-2">{doctor.name}</h5>
        <p className="mt-1 text-[11px] text-muted/70 eyebrow normal-case tracking-wide">{doctor.credentials}</p>
        <p className="mt-3 text-[13px] text-muted leading-relaxed">{doctor.bio}</p>
      </div>
    </article>
  )
}

export default function Team() {
  return (
    <div className="max-w-[1180px]">
      <div className="grid md:grid-cols-12 gap-6 mb-12">
        <div className="md:col-span-7">
          <div className="eyebrow text-teal mb-4">Nuestro Equipo</div>
          <h4 className="font-serif text-[28px] md:text-[36px] leading-tight text-ink max-w-[640px]">
            Especialistas comprometidos con
            <span className="italic text-teal"> tu bienestar.</span>
          </h4>
        </div>
        <div className="md:col-span-5 text-muted text-[14.5px] leading-relaxed self-end">
          Un equipo multidisciplinario que se reúne en cada caso para diseñar tu plan — dermatología,
          medicina estética, ginecología, medicina funcional y health coaching, bajo un mismo techo.
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TEAM.map((doctor, i) => (
          <DoctorCard key={doctor.name} doctor={doctor} index={i} />
        ))}
      </div>
    </div>
  )
}
