'use client'

import { Mountain, MapPin, Phone, Mail, Instagram } from 'lucide-react'
import { useNavigationStore } from '@/store/navigation'

export default function Footer() {
  const { navigateTo } = useNavigationStore()

  return (
    <footer className="bg-forest text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Mountain className="h-8 w-8 text-earth" />
              <span className="text-2xl font-bold tracking-tight">
                Hike<span className="text-earth">Rent</span>
              </span>
            </div>
            <p className="text-forest-200 text-sm leading-relaxed">
              Platform rental peralatan hiking terpercaya di Purworejo. Sewa gear outdoor berkualitas dengan harga terjangkau untuk petualangan kamu.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-earth">Menu</h3>
            <nav className="flex flex-col space-y-2">
              {[
                { label: 'Home', page: 'home' as const },
                { label: 'Katalog', page: 'catalog' as const },
                { label: 'Tentang Kami', page: 'about' as const },
                { label: 'Kontak', page: 'contact' as const },
              ].map((item) => (
                <button
                  key={item.page}
                  onClick={() => navigateTo(item.page)}
                  className="text-forest-200 hover:text-earth transition-colors text-sm text-left"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-earth">Kontak</h3>
            <div className="space-y-3 text-sm text-forest-200">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-earth flex-shrink-0" />
                <span> Kemadu Lor, Kutoarjo, Purworejo</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-earth flex-shrink-0" />
                <span>+62 812 2863 8440</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-earth flex-shrink-0" />
                <span>hello@hikerent.id</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-earth">Ikuti Kami</h3>
            <p className="text-sm text-forest-200">
              Dapatkan info terbaru tentang gear outdoor dan promo menarik.
            </p>
            <a
              href="https://instagram.com/vlymrshela_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all text-sm font-medium"
            >
              <Instagram className="h-4 w-4" />
              @vlymrshela_
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-forest-200">
            &copy; 2026 HikeRent. UAS-AI-VALYA
          </p>
        </div>
      </div>
    </footer>
  )
}
