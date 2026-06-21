'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Shield, Truck, Clock, Star } from 'lucide-react'
import { useNavigationStore, products } from '@/store/navigation'
import ProductCard from './ProductCard'

export default function HomePage() {
  const { navigateTo, selectProduct } = useNavigationStore()
  const featuredProducts = products.filter((p) => p.featured)

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1551632811-561732d1e306?w=1920&h=1080&fit=crop)',
          }}
        />
        <div className="hero-overlay absolute inset-0" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-earth/20 text-earth text-sm font-medium mb-6 backdrop-blur-sm border border-earth/30">
              Platform Rental Gear di Purworejo
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
          >
            Sewa Peralatan Hiking
            <br />
            <span className="text-earth">Mudah & Cepat</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Jelajahi alam tanpa khawatir soal peralatan. HikeRent menyediakan gear outdoor berkualitas tinggi dengan harga sewa terjangkau.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => navigateTo('catalog')}
              className="px-8 py-4 bg-earth hover:bg-earth-dark text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-earth/30 hover:shadow-xl hover:shadow-earth/40 flex items-center gap-2 group"
            >
              Jelajahi Sekarang
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white/60 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="bg-forest text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '100+', label: 'Gear Tersedia' },
              { number: '100+', label: 'Pelanggan Puas' },
              { number: '50+', label: 'Destinasi' },
              { number: '4.8', label: 'Rating', icon: Star },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-earth mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-forest-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-earth font-medium text-sm uppercase tracking-wider">Mengapa HikeRent?</span>
            <h2 className="text-3xl md:text-4xl font-bold text-forest mt-3">
              Keunggulan Kami
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Gear Berkualitas',
                desc: 'Semua peralatan kami terjaga kebersihannya dan dirawat secara berkala. Kami hanya gunakan brand terpercaya untuk keamanan perjalananmu.',
              },
              {
                icon: Clock,
                title: 'Proses Cepat',
                desc: 'Booking hanya butuh 3 menit. Tidak perlu ribet, pilih gear, tentukan tanggal, dan kami siapkan semuanya untukmu.',
              },
               {
                icon: Shield,
                title: 'Banyak Diskon',
                desc: 'Dapatkan potongan harga menarik disetiap transaksi.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-card rounded-2xl p-8 hover:shadow-xl hover:shadow-forest/5 transition-all duration-500 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-forest-50 flex items-center justify-center mb-5 group-hover:bg-forest group-hover:text-white transition-all duration-300">
                  <item.icon className="h-7 w-7 text-forest group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-forest mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-tan-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4"
          >
            <div>
              <span className="text-earth font-medium text-sm uppercase tracking-wider">Pilihan Terbaik</span>
              <h2 className="text-3xl md:text-4xl font-bold text-forest mt-2">
                Gear Populer
              </h2>
            </div>
            <button
              onClick={() => navigateTo('catalog')}
              className="flex items-center gap-2 text-forest font-semibold hover:text-earth transition-colors group"
            >
              Lihat Semua
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          {/* Mobile Slider */}
          <div className="md:hidden flex gap-4 overflow-x-auto scroll-snap-x pb-4 -mx-4 px-4">
            {featuredProducts.map((product) => (
              <div key={product.id} className="flex-shrink-0 w-[280px]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&h=600&fit=crop)',
          }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Siap Untuk Petualangan
              <br />
              <span className="text-earth">Berikutnya?</span>
            </h2>
            <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
              Bergabung dengan 100+ pendaki yang telah mempercayakan kebutuhan gear outdoor mereka kepada HikeRent.
            </p>
            <button
              onClick={() => navigateTo('catalog')}
              className="px-8 py-4 bg-earth hover:bg-earth-dark text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-earth/30 hover:shadow-xl hover:shadow-earth/40"
            >
              Mulai Sewa Sekarang
            </button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-earth font-medium text-sm uppercase tracking-wider">Testimoni</span>
            <h2 className="text-3xl md:text-4xl font-bold text-forest mt-3">
              Kata Mereka
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Andi Pratama',
                role: 'Pendaki Gunung',
                text: 'Gear-nya bersih dan terawat dengan baik. Tenda yang saya sewa waterproof banget meski hujan deras di puncak. Pasti sewa lagi di HikeRent!',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
              },
              {
                name: 'Sari Wulandari',
                role: 'Backpacker',
                text: 'Proses sewanya super mudah. Harga juga sangat terjangkau dibanding beli baru. Recommended banget!',
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
              },
              {
                name: 'Budi Santoso',
                role: 'Guide Pendakian',
                text: 'Sebagai guide, saya sering sewa peralatan untuk klien di sini. Kualitasnya konsisten bagus dan stok selalu tersedia. Top!',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-tan-light/50 rounded-2xl p-8 hover:shadow-lg transition-all duration-500"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-earth text-earth" />
                  ))}
                </div>
                <p className="text-slate leading-relaxed mb-6">{t.text}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-forest text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
