export const COMPANY = {
  name: 'Confia',
  fullName: 'Confia - Asesores de Seguros',
  tagline: 'Tu tranquilidad, nuestra misión.',
  phone: {
    display: '+58 414-365-0645',
    waNumber: '584143650645',
  },
  waMessage: 'Hola, me gustaría cotizar un seguro con Confia',
  address: 'Caracas, Venezuela',
}

export const WA_URL = `https://wa.me/${COMPANY.phone.waNumber}?text=${encodeURIComponent(COMPANY.waMessage)}`
