import './index.css'
import Navbar from './components/layout/Navbar'
import HeroSection from './sections/HeroSection'
import FacilityGallery from './sections/FacilityGallery'
import PricingSection from './sections/PricingSection'
import Transformations from './sections/Transformations'
import ContactSection from './sections/ContactSection'
import Footer from './sections/Footer'

function App() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FacilityGallery />
      <PricingSection />
      <Transformations />
      <ContactSection />
      <Footer />
    </main>
  )
}

export default App
