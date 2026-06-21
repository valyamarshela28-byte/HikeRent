'use client'

import { motion } from 'framer-motion'
import { Star, ArrowRight } from 'lucide-react'
import { useNavigationStore, type Product } from '@/store/navigation'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { selectProduct, addToCart, setLoading } = useNavigationStore()

  const handleRent = (e: React.MouseEvent) => {
    e.stopPropagation()
    addToCart({
      product,
      quantity: 1,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    })
    toast.success(`${product.name} ditambahkan ke keranjang!`, {
      description: `Harga sewa: Rp${product.price.toLocaleString('id-ID')}/hari`,
    })
  }

  return (
    <div
      onClick={() => selectProduct(product)}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-forest/10 transition-all duration-500 cursor-pointer border border-forest-50 hover:border-forest-100"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md ${
            product.category === 'camping'
              ? 'bg-forest/80 text-white'
              : product.category === 'hiking'
              ? 'bg-earth/80 text-white'
              : 'bg-slate/80 text-white'
          }`}>
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </span>
        </div>
        {/* Rating */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-forest">
          <Star className="h-3 w-3 fill-earth text-earth" />
          {product.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-5">
        <h3 className="font-bold text-forest text-sm md:text-base mb-2 group-hover:text-forest-500 transition-colors line-clamp-1">
          {product.name}
        </h3>

        <div className="flex items-end justify-between mb-3">
          <div>
            <span className="text-xs text-muted-foreground">Mulai dari</span>
            <div className="text-lg font-bold text-forest">
              Rp{product.price.toLocaleString('id-ID')}
              <span className="text-xs font-normal text-muted-foreground">/hari</span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            {product.reviews} reviews
          </div>
        </div>

        <Button
          onClick={handleRent}
          className="w-full bg-forest hover:bg-forest-light text-white rounded-xl transition-all duration-300 group-hover:shadow-md"
          size="sm"
        >
          Sewa Sekarang
          <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
        </Button>
      </div>
    </div>
  )
}
