'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Mountain, User, ShoppingBag } from 'lucide-react'
import { useNavigationStore, type PageType } from '@/store/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function Navbar() {
  const { currentPage, navigateTo, cart } = useNavigationStore()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems: { label: string; page: PageType }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Katalog', page: 'catalog' },
    { label: 'Tentang', page: 'about' },
    { label: 'Kontak', page: 'contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-lg shadow-forest/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 group"
          >
            <Mountain className={`h-7 w-7 transition-colors ${scrolled ? 'text-forest' : 'text-white'}`} />
            <span className={`text-xl font-bold tracking-tight transition-colors ${scrolled ? 'text-forest' : 'text-white'}`}>
              Hike<span className="text-earth">Rent</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => navigateTo(item.page)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  currentPage === item.page
                    ? scrolled
                      ? 'bg-forest text-white shadow-md'
                      : 'bg-white/20 text-white backdrop-blur-sm'
                    : scrolled
                    ? 'text-slate hover:bg-forest-50 hover:text-forest'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <button
              onClick={() => navigateTo('checkout')}
              className={`relative p-2 rounded-full transition-all duration-300 ${
                scrolled ? 'text-slate hover:bg-forest-50' : 'text-white hover:bg-white/10'
              }`}
            >
              <ShoppingBag className="h-5 w-5" />
              {cart.length > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-earth text-white text-[10px] font-bold rounded-full">
                  {cart.length}
                </Badge>
              )}
            </button>

            {/* User / Admin */}
            <button
              onClick={() => navigateTo('admin')}
              className={`p-2 rounded-full transition-all duration-300 ${
                scrolled ? 'text-slate hover:bg-forest-50' : 'text-white hover:bg-white/10'
              }`}
              title="Admin Login"
            >
              <User className="h-5 w-5" />
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-all ${
                scrolled ? 'text-slate' : 'text-white'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => {
                    navigateTo(item.page)
                    setIsOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    currentPage === item.page
                      ? 'bg-forest text-white'
                      : 'text-slate hover:bg-forest-50 hover:text-forest'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
