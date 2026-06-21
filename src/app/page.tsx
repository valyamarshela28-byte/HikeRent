'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigationStore } from '@/store/navigation'
import Navbar from '@/components/hikerent/Navbar'
import Footer from '@/components/hikerent/Footer'
import HomePage from '@/components/hikerent/HomePage'
import CatalogPage from '@/components/hikerent/CatalogPage'
import ProductDetailPage from '@/components/hikerent/ProductDetailPage'
import CheckoutPage from '@/components/hikerent/CheckoutPage'
import AboutPage from '@/components/hikerent/AboutPage'
import ContactPage from '@/components/hikerent/ContactPage'
import AdminLoginPage from '@/components/hikerent/AdminLoginPage'
import Chatbot from '@/components/hikerent/Chatbot'
import WhatsAppButton from '@/components/hikerent/WhatsAppButton'
import BackButton from '@/components/hikerent/BackButton'
import LoadingScreen from '@/components/hikerent/LoadingScreen'

export default function Home() {
  const { currentPage } = useNavigationStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentPage])

  if (loading) return <LoadingScreen />

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'catalog':
        return <CatalogPage />
      case 'product-detail':
        return <ProductDetailPage />
      case 'checkout':
        return <CheckoutPage />
      case 'about':
        return <AboutPage />
      case 'contact':
        return <ContactPage />
      case 'admin':
        return <AdminLoginPage />
      default:
        return <HomePage />
    }
  }

  const isAdmin = currentPage === 'admin'

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!isAdmin && <Navbar />}
      <BackButton />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {!isAdmin && <Footer />}
      {!isAdmin && <Chatbot />}
      {!isAdmin && <WhatsAppButton />}
    </div>
  )
}
