import './App.css'
import CollectionSection from './components/CollectionSection'
import Footer from './components/Footer'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import KidsCollection from './components/KidsCollections'
import Seller from './components/Seller'
import SustainabilitySection from './components/SustainabilitySection'

function App() {
 
  return (
    <>
      <Header />
      <HeroSection />
      <Seller />
      <KidsCollection />
      <CollectionSection />
      <SustainabilitySection />
      <Footer />
    </>
  )
}

export default App
