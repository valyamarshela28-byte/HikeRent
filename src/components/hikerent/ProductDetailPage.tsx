'use client'

import { motion } from 'framer-motion'
import { Star, ArrowLeft, Check, CalendarDays, ShoppingCart } from 'lucide-react'
import { useNavigationStore } from '@/store/navigation'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export default function ProductDetailPage() {
  const { selectedProduct, addToCart, navigateTo, goBack, setLoading } = useNavigationStore()

  if (!selectedProduct) {
    navigateTo('catalog')
    return null
  }

  const product = selectedProduct

  const handleAddToCart = () => {
    addToCart({
      product,
      quantity: 1,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    })
    toast.success(`${product.name} ditambahkan ke keranjang!`, {
      action: {
        label: 'Lihat Keranjang',
        onClick: () => navigateTo('checkout'),
      },
    })
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="bg-forest pt-24 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-forest-200 hover:text-white transition-colors text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[300px] md:h-[500px] object-cover"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Category & Rating */}
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                product.category === 'camping'
                  ? 'bg-forest-50 text-forest'
                  : product.category === 'hiking'
                  ? 'bg-earth/10 text-earth-dark'
                  : 'bg-slate-light/10 text-slate'
              }`}>
                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </span>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-earth text-earth" />
                <span className="text-sm font-medium text-forest">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-4xl font-bold text-forest">{product.name}</h1>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-forest">
                Rp{product.price.toLocaleString('id-ID')}
              </span>
              <span className="text-muted-foreground">/hari</span>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>

            {/* Specs */}
            <div className="space-y-3">
              <h3 className="font-semibold text-forest text-lg">Spesifikasi</h3>
              <div className="grid grid-cols-1 gap-2">
                {product.specs.map((spec) => (
                  <div key={spec} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-forest-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className={`flex items-center gap-2 px-4 py-3 rounded-xl ${
              product.available ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                product.available ? 'bg-green-500' : 'bg-red-500'
              }`} />
              <span className="text-sm font-medium">
                {product.available ? 'Tersedia untuk disewa' : 'Sedang tidak tersedia'}
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1 bg-forest hover:bg-forest-light text-white rounded-xl text-base font-semibold transition-all duration-300"
              >
                <CalendarDays className="h-5 w-5 mr-2" />
                Sewa Sekarang
              </Button>
              <Button
                onClick={() => {
                  handleAddToCart()
                  navigateTo('checkout')
                }}
                size="lg"
                variant="outline"
                className="flex-1 border-forest text-forest hover:bg-forest hover:text-white rounded-xl text-base font-semibold transition-all duration-300"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Langsung Checkout
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
