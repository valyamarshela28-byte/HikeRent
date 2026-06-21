'use client'

import { motion } from 'framer-motion'
import { Mountain, Users, Shield, Leaf, Heart, Target, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-forest pt-28 pb-20 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-earth" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full bg-forest-500" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-earth font-medium text-sm uppercase tracking-wider">Tentang Kami</span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-6">
              Cerita Di Balik HikeRent
            </h1>
            <p className="text-forest-200 text-lg leading-relaxed">
              Didirikan oleh pendaki yang memahami betapa pentingnya peralatan berkualitas dalam setiap petualangan. HikeRent hadir untuk membuat outdoor lebih mudah diakses oleh semua orang.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://i.pinimg.com/736x/1b/b4/d9/1bb4d9cca84967f4ebc66658a4754033.jpg"
                  alt="Mountains"
                  className="w-full h-[350px] object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="text-earth font-medium text-sm uppercase tracking-wider">Perjalanan Kami</span>
              <h2 className="text-3xl font-bold text-forest">
                Bermula dari Passion untuk Alam
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                HikeRent berawal dari pengalaman pribadi ketika kami kesulitan menemukan peralatan hiking berkualitas untuk disewa. Banyak yang harus membeli gear mahal hanya untuk satu kali pemakaian, sementara yang lain terpaksa menggunakan peralatan yang kurang layak.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Kami percaya bahwa setiap orang berhak menikmati keindahan alam tanpa harus khawatir soal biaya peralatan. Dari sinilah HikeRent lahir — platform rental gear outdoor yang mengutamakan kualitas, keamanan, dan kemudahan.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-tan-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-earth font-medium text-sm uppercase tracking-wider">Nilai-Nilai Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold text-forest mt-3">
              Apa yang Kami Percaya
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Keselamatan Utama',
                desc: 'Setiap peralatan melewati inspeksi ketat sebelum dan setelah disewakan. Kami tidak pernah berkompromi dengan keselamatan pelanggan kami.',
              },
              {
                icon: Leaf,
                title: 'Ramah Lingkungan',
                desc: 'Model rental mengurangi limbah dari pembelian peralatan yang hanya dipakai sekali. Kami juga mendukung program konservasi alam.',
              },
              {
                icon: Heart,
                title: 'Komunitas',
                desc: 'Kami membangun komunitas pendaki Indonesia. Sharing pengalaman, tips, dan rekomendasi jalur pendakian melalui platform kami.',
              },
              {
                icon: Target,
                title: 'Kualitas Premium',
                desc: 'Hanya gear dari brand terpercaya yang ada di inventaris kami. Semua peralatan dirawat dan diganti secara berkala.',
              },
              {
                icon: Users,
                title: 'Pelayanan Terbaik',
                desc: 'Tim kami siap membantu 24/7. Dari konsultasi pemilihan gear hingga support di jalur pendakian, kami selalu ada.',
              },
              {
                icon: Award,
                title: 'Harga Terjangkau',
                desc: 'Outdoor untuk semua orang. Kami menawarkan harga sewa kompetitif tanpa mengorbankan kualitas peralatan.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-forest-50 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-forest" />
                </div>
                <h3 className="text-lg font-bold text-forest mb-2">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Numbers */}
      <section className="py-16 md:py-24 bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-earth font-medium text-sm uppercase tracking-wider">Pencapaian</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">HikeRent dalam Angka</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '2026', label: 'Tahun Berdiri' },
              { number: '100+', label: 'Unit Gear' },
              { number: '300+', label: 'Transaksi' },
              { number: '98%', label: 'Kepuasan' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-earth mb-2">{stat.number}</div>
                <div className="text-forest-200 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
