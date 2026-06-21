'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useNavigationStore, products } from '@/store/navigation'
import ProductCard from './ProductCard'

const categories = [
  { value: 'all', label: 'Semua' },
  { value: 'camping', label: 'Camping' },
  { value: 'hiking', label: 'Hiking' },
  { value: 'climbing', label: 'Climbing' },
]

export default function CatalogPage() {
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useNavigationStore()
  const [showFilters, setShowFilters] = useState(false)

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchCategory = selectedCategory === 'all' || p.category === selectedCategory
      return matchSearch && matchCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="min-h-screen bg-tan-light/30">
      {/* Header */}
      <section className="bg-forest pt-28 pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-earth font-medium text-sm uppercase tracking-wider">Katalog Produk</span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
              Sewa Gear Outdoor
            </h1>
            <p className="text-forest-200 text-lg max-w-2xl">
              Temukan peralatan hiking terbaik untuk petualanganmu. Semua gear berkualitas tinggi dan dirawat dengan baik.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="sticky top-16 md:top-20 z-30 bg-tan-light/80 backdrop-blur-md border-b border-forest-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Cari peralatan hiking..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-forest-50 focus:border-forest-300 focus:ring-2 focus:ring-forest-100 transition-all text-sm text-forest placeholder:text-muted-foreground outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-forest"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Filter toggle (mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden p-3 rounded-xl bg-white border border-forest-50 text-forest"
            >
              <SlidersHorizontal className="h-5 w-5" />
            </button>
          </div>

          {/* Category Pills */}
          <div className={`mt-3 flex items-center gap-2 overflow-x-auto pb-1 ${showFilters ? '' : 'hidden md:flex'}`}>
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === cat.value
                    ? 'bg-forest text-white shadow-md'
                    : 'bg-white text-slate hover:bg-forest-50 hover:text-forest border border-forest-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-muted-foreground">
            Menampilkan <span className="font-semibold text-forest">{filteredProducts.length}</span> produk
            {selectedCategory !== 'all' && (
              <span> dalam <span className="font-semibold text-forest">{selectedCategory}</span></span>
            )}
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <>
            {/* Desktop Grid */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>

            {/* Mobile Slider */}
            <div className="md:hidden flex gap-4 overflow-x-auto scroll-snap-x pb-4 -mx-4 px-4">
              {filteredProducts.map((product) => (
                <div key={product.id} className="flex-shrink-0 w-[280px]">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏔️</div>
            <h3 className="text-xl font-bold text-forest mb-2">Produk Tidak Ditemukan</h3>
            <p className="text-muted-foreground mb-6">Coba ubah kata kunci pencarian atau filter kategori.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all') }}
              className="px-6 py-2 bg-forest text-white rounded-full text-sm font-medium hover:bg-forest-light transition-colors"
            >
              Reset Filter
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
