// ─── Datos del cliente — edita solo este archivo ───────────────────────────
export const CLINIC = {
  name: 'UNIMEL CARE',
  tagline: 'La piel es el reflejo de tus emociones.',
  phone: {
    display: '0412-283-2764',       // formato nacional — se muestra en el sitio
    waNumber: '584122832764',       // formato internacional — para wa.me
  },
  waMessage: 'Hola, me gustaría agendar una consulta.',
  instagram: '@unimelcare',
  instagramUrl: 'https://instagram.com/unimelcare',
  address: 'Terras Plaza, Avenida América, Caracas, Miranda, Venezuela',
  addressShort: 'Terras Plaza, Avenida América — Caracas',
  hours: {
    weekdays: 'Lunes a Viernes · 8:00am – 6:00pm',
    saturday: 'Sábados · 9:00am – 2:00pm',
  },
  founded: 2011,
}

export const WA_URL = `https://wa.me/${CLINIC.phone.waNumber}?text=${encodeURIComponent(CLINIC.waMessage)}`
