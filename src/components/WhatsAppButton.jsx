import { WA_URL } from '../config'
import { WhatsAppIcon } from './Icons'

export default function WhatsAppButton() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg wa-pulse hover:scale-110 transition-transform duration-200"
    >
      <WhatsAppIcon size={28} />
    </a>
  )
}
