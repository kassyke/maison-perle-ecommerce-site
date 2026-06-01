import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { CartProvider } from './contexts/CartContext'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import HeroSection from './components/HeroSection'
import PrestigeBar from './components/PrestigeBar'
import MaisonStorySection from './components/MaisonStorySection'
import CollectionsSection from './components/CollectionsSection'
import FeaturedProductsSection from './components/FeaturedProductsSection'
import CraftSection from './components/CraftSection'
import TestimonialsSection from './components/TestimonialsSection'
import ClosingCTASection from './components/ClosingCTASection'
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'
import AuthCallback from './pages/auth/AuthCallback'
import CheckoutSuccessPage from './pages/checkout/CheckoutSuccessPage'
import AIConcierge from './components/AIConcierge'
import AdminPage from './pages/admin/AdminPage'

function HomePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <HeroSection />
      <PrestigeBar />
      <MaisonStorySection />
      <CollectionsSection />
      <FeaturedProductsSection />
      <CraftSection />
      <TestimonialsSection />
      <ClosingCTASection />
      <AIConcierge />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="overflow-visible" style={{ background: 'hsl(220,34%,6%)' }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/auth/login" element={<LoginPage />} />
              <Route path="/auth/signup" element={<SignupPage />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
