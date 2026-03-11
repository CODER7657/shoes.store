import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import BentoGrid from './components/BentoGrid'
import ProductCarousel from './components/ProductCarousel'
import SlidesSection from './components/SlidesSection'
import AccessoriesSection from './components/AccessoriesSection'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import { CartProvider } from './context/CartContext'

export default function App() {
  return (
    <CartProvider>
      <div className="bg-obsidian-950 min-h-screen">
        <Navigation />

        <main>
          <HeroSection />

          {/* Divider */}
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          </div>

          <BentoGrid />

          {/* Divider */}
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          </div>

          <ProductCarousel />
          
          {/* Divider */}
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          </div>

          <SlidesSection />

          {/* Divider */}
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          </div>

          <AccessoriesSection />
        </main>

        <Footer />
        <ProductModal />
        <CartDrawer />
      </div>
    </CartProvider>
  )
}
