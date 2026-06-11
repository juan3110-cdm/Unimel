import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Servicios from './sections/Servicios'
import PorQueElegirnos from './sections/PorQueElegirnos'
import Aseguradoras from './sections/Aseguradoras'
import Nosotros from './sections/Nosotros'
import CtaBanner from './sections/CtaBanner'
import Contacto from './sections/Contacto'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <PorQueElegirnos />
        <Aseguradoras />
        <Nosotros />
        <CtaBanner />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
