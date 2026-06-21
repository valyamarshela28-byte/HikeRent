import { create } from 'zustand'

export type PageType = 'home' | 'catalog' | 'product-detail' | 'checkout' | 'about' | 'contact' | 'admin'

export interface Product {
  id: string
  name: string
  category: 'camping' | 'hiking' | 'climbing'
  price: number
  priceUnit: string
  image: string
  rating: number
  reviews: number
  description: string
  specs: string[]
  available: boolean
  featured: boolean
}

export interface CartItem {
  product: Product
  quantity: number
  startDate: string
  endDate: string
}

interface NavigationState {
  currentPage: PageType
  previousPage: PageType | null
  selectedProduct: Product | null
  searchQuery: string
  selectedCategory: string
  cart: CartItem[]
  isLoading: boolean
  navigateTo: (page: PageType) => void
  goBack: () => void
  selectProduct: (product: Product) => void
  setSearchQuery: (query: string) => void
  setSelectedCategory: (category: string) => void
  addToCart: (item: CartItem) => void
  removeFromCart: (productId: string) => void
  updateCartQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  setLoading: (loading: boolean) => void
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Tenda Ultralight 2P',
    category: 'camping',
    price: 50000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/1200x/d4/51/f0/d451f0080cb773e5e0f01cac4bdf4d6c.jpg',
    rating: 4.8,
    reviews: 124,
    specs: ['Kapasitas: 2 orang', 'Berat: 1.8 kg', 'Material: Nylon 20D Sil-Nylon', 'Waterproof: 3000mm', 'Dimensi: 210 x 130 x 100 cm'],
    available: true,
    featured: true,
    description: ''
  },
  {
    id: '2',
    name: 'Carrier 60L Pro',
    category: 'hiking',
    price: 45000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/1200x/aa/a4/cf/aaa4cf5a003b07ff88d2caa7ce98b14a.jpg',
    rating: 4.7,
    reviews: 89,
    specs: ['Kapasitas: 60 Liter', 'Berat: 1.6 kg', 'Material: Cordura 500D', 'Sistem: Airscape', 'Fitur: Rain cover, hip belt, sternum strap'],
    available: true,
    featured: true,
    description: ''
  },
  {
    id: '3',
    name: 'Sepatu Gunung Trail Pro',
    category: 'hiking',
    price: 35000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/736x/66/83/4e/66834ee09317b43f381aab774c450e8f.jpg',
    rating: 4.6,
    reviews: 67,
    description: 'Sepatu gunung waterproof dengan sol Vibram untuk grip maksimal di segala medan. Upper leather sintetis yang breathable dan tahan lama.',
    specs: ['Upper: Leather Sintetis + Mesh', 'Sol: Vibram Megagrip', 'Waterproof: Ya (Gore-Tex)', 'Berat: 650g/pasang', 'Tersedia: Size 39-46'],
    available: true,
    featured: true,
  },
  {
    id: '4',
    name: 'Sleeping Bag',
    category: 'camping',
    price: 45000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/1200x/c1/d2/0d/c1d20df527491a391a755670fb988d26.jpg',
    rating: 4.5,
    reviews: 53,
    description: 'Sleeping bag comfort rating , menggunakan isogen synthetic fill yang ringan dan hangat. Cocok untuk camping di dataran tinggi hingga 3000mdpl.',
    specs: ['Comfort: -5°C', 'Extreme: -15°C', 'Isi: Synthetic Isofill', 'Berat: 1.2 kg', 'Dimensi Pack: 20 x 38 cm'],
    available: true,
    featured: false,
  },
  {
    id: '5',
    name: 'Matras Lipat Ultralight',
    category: 'camping',
    price: 25000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/736x/0a/2f/8d/0a2f8d095c18e3e6a332506f3d078151.jpg',
    rating: 4.5,
    reviews: 41,
    description: 'Matras lipat self-inflating dengan insulasi R-value 3.5. Nyaman untuk digunakan sebagai alas tidur saat camping atau mendaki gunung.',
    specs: ['R-Value: 3.5', 'Ketebalan: 3.5 cm', 'Berat: 450g', 'Dimensi: 183 x 51 cm', 'Material: 75D Polyester'],
    available: true,
    featured: false,
  },
  {
    id: '6',
    name: 'Headlamp 1000 Lumen',
    category: 'hiking',
    price: 15000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/1200x/2e/12/15/2e1215eacc9d25d5841969b3b52e5847.jpg',
    rating: 4.4,
    reviews: 38,
    description: 'Headlamp LED 1000 lumen dengan baterai rechargeable. Mode cahaya: high, medium, low, SOS. Waterproof IPX4 untuk segala kondisi cuaca.',
    specs: ['Lumen: 1000 max', 'Baterai: 18650 Rechargeable', 'Runtime: 8-48 jam', 'Waterproof: IPX4', 'Berat: 85g (tanpa baterai)'],
    available: true,
    featured: false,
  },
  {
    id: '7',
    name: 'Harness Climbing Pro',
    category: 'climbing',
    price: 45000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/1200x/5d/82/0c/5d820c95f97774e5e9f3a2ab0dbee97f.jpg',
    rating: 4.9,
    reviews: 29,
    description: 'Harness climbing profesional dengan 4 gear loop dan 2 haul loop. Nyaman digunakan untuk panjat tebing, via ferrata, atau canyoning.',
    specs: ['Tipe: Seat Harness', 'Gear Loop: 4 buah', 'Haul Loop: 2 buah', 'Material: Nylon & Foam', 'Sertifikasi: CE EN 12277'],
    available: true,
    featured: true,
  },
  {
    id: '8',
    name: 'Set Peralatan Memasak Outdoor',
    category: 'camping',
    price: 35000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/736x/51/3d/a0/513da0c6ac2eb3119f899dbf9f00c017.jpg',
    rating: 4.6,
    reviews: 44,
    description: 'Set lengkap untuk memasak outdoor termasuk panci, wajan, piring, gelas, dan sendok/garpu. Material titanium ultralight.',
    specs: ['Material: Titanium', 'Kapasitas Panci: 1.5L', 'Isi: 4 pcs set', 'Berat total: 280g', 'Termasuk: Pouch penyimpanan'],
    available: true,
    featured: false,
  },
  {
    id: '9',
    name: 'Trekking Pole Carbon',
    category: 'hiking',
    price: 30000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/1200x/73/92/c4/7392c44a066fa8f3ccf494f6ec799e86.jpg',
    rating: 4.5,
    reviews: 36,
    description: 'Tongkat trekking carbon fiber ultralight dengan sistem lock yang cepat. Membantu mengurangi beban lutut hingga 30% saat turun gunung.',
    specs: ['Material: Carbon Fiber', 'Berat: 195g/batang', 'Panjang: 65-135 cm', 'Sistem: FlickLock Pro', 'Grip: Cork + EVA Foam'],
    available: true,
    featured: false,
  },
  {
    id: '10',
    name: 'Rope Dynamic 60m',
    category: 'climbing',
    price: 65000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/736x/3f/c1/a8/3fc1a8cd9b9bbc74b15aa6755f03c28b.jpg',
    rating: 4.8,
    reviews: 22,
    description: 'Tali climbing dynamic 60m diameter 9.8mm. Cocok untuk sport climbing dan multi-pitch. Sertifikasi UIAA dan CE.',
    specs: ['Panjang: 60 meter', 'Diameter: 9.8mm', 'Berat: 61g/m', 'Fall Rating: 7 falls', 'Sertifikasi: UIAA, CE'],
    available: true,
    featured: false,
  },
  {
    id: '11',
    name: 'Cooker Gas Portable',
    category: 'camping',
    price: 40000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/1200x/62/6b/14/626b14610c55f1b83aed40eac9bc4141.jpg',
    rating: 4.4,
    reviews: 57,
    description: 'Kompor gas portable ultralight dengan piezo ignition. Output 3500W.',
    specs: ['Output: 3500W', 'Berat: 90g', 'Ignition: Piezo elektrik', 'Fuel: Cartirdge standar', 'Windshield: Terintegrasi'],
    available: true,
    featured: false,
  },
  {
    id: '12',
    name: 'Helm Climbing Safety',
    category: 'climbing',
    price: 35000,
    priceUnit: '/hari',
    image: 'https://i.pinimg.com/736x/75/fd/ac/75fdacf3c8002391cfb0232a9f1fd757.jpg',
    rating: 4.7,
    reviews: 31,
    description: 'Helm climbing ringan dengan ventilasi optimal. Shell polycarbonate yang kuat dan foam EPS untuk perlindungan maksimal.',
    specs: ['Material: PC Shell + EPS Foam', 'Berat: 280g', 'Ventilasi: 6 buah', 'Sertifikasi: CE EN 12492', 'Ukuran: Adjustable 52-61 cm'],
    available: true,
    featured: false,
  },
]

export const useNavigationStore = create<NavigationState>((set) => ({
  currentPage: 'home',
  previousPage: null,
  selectedProduct: null,
  searchQuery: '',
  selectedCategory: 'all',
  cart: [],
  isLoading: false,
  navigateTo: (page) => set((state) => ({ currentPage: page, previousPage: state.currentPage })),
  goBack: () => set((state) => ({
    currentPage: state.previousPage || 'home',
    previousPage: null,
  })),
  selectProduct: (product) => set({ selectedProduct: product, currentPage: 'product-detail' }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  addToCart: (item) => set((state) => ({ cart: [...state.cart, item] })),
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter((c) => c.product.id !== productId),
  })),
    updateCartQuantity: (productId, quantity) => set((state) => ({
    cart: quantity <= 0
      ? state.cart.filter((c) => c.product.id !== productId)
      : state.cart.map((c) => c.product.id === productId ? { ...c, quantity } : c),
  })),
  clearCart: () => set({ cart: [] }),
  setLoading: (loading) => set({ isLoading: loading }),
}))
