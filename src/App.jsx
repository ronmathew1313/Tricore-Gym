import './index.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FacilityGallery from './components/FacilityGallery'
import PricingSection from './components/PricingSection'
import Transformations from './pages/Transformations'
import Contact from './pages/Contact'

function App() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FacilityGallery />
      <PricingSection />
      <Transformations />
      <Contact />
    </main>
  )
}

export default App
