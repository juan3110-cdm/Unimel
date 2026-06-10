import { useState } from 'react'
import { TEAM } from '../data/team'

function DoctorCard({ doctor, index }) {
  const [imgError, setImgError] = useState(false)

  return (
    <article className="group rounded-2xl border border-line bg-white overflow-hidden transition-all duration-400 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_20px_48px_-16px_rgba(13,110,110,0.22)]">
      {/* Photo */}
      <div className="aspect-[4/5] w-full overflow-hidden relative">
        {doctor.photo && !imgError ? (
          <img
            src={doctor.photo}
            alt={doctor.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="doctor-avatar w-full h-full flex items-center justify-center">
            <span className="font-serif text-white text-[64px] tracking-wider opacity-90">{doctor.initials}</span>
          </div>
        )}
        {/* Bottom scrim */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/50 to-transparent" />
        {/* Number badge */}
        <div className="absolute top-3 left-3 eyebrow text-white/90 bg-black/25 backdrop-blur-sm rounded-full px-2.5 py-1 text-[9.5px]">
          {String(index + 1).padStart(2, '0')}
        </div>
        {/* Specialty on photo bottom */}
        <div className="absolute bottom-3 left-4 right-4">
          <div className="eyebrow text-white/80 text-[9.5px] truncate">{doctor.specialty}</div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h5 className="font-serif text-[18px] font-extrabold text-ink leading-tight tracking-[-0.01em]">{doctor.name}</h5>
        <p className="mt-1 text-[11px] text-teal/70 font-medium tracking-wide">{doctor.credentials}</p>
        <p className="mt-3 text-[12.5px] text-muted leading-[1.7] line-clamp-4">{doctor.bio}</p>
      </div>
    </article>
  )
}

export default function Team() {
  return (
    <div className="max-w-[1180px]">
      <div className="grid md:grid-cols-12 gap-6 mb-12">
        <div className="md:col-span-7">
          <div className="eyebrow text-teal mb-4 flex items-center gap-3">
            <span className="w-5 h-px bg-teal/40" />
            Nuestro Equipo
          </div>
          <h4 className="font-serif text-[26px] md:text-[32px] font-extrabold leading-tight text-ink max-w-[600px] tracking-[-0.02em]">
            Especialistas comprometidos con
            <span className="text-teal font-bold"> tu bienestar.</span>
          </h4>
        </div>
        <div className="md:col-span-5 text-muted text-[14px] leading-[1.8] self-end">
          Un equipo multidisciplinario que se reúne en cada caso para diseñar tu plan — dermatología,
          medicina estética, ginecología, medicina funcional y health coaching, bajo un mismo techo.
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TEAM.map((doctor, i) => (
          <DoctorCard key={doctor.name} doctor={doctor} index={i} />
        ))}
      </div>
    </div>
  )
}
