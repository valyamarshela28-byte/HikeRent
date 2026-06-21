'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, Trash2, CreditCard, MapPin, CalendarCheck, CheckCircle2,
  Wallet, Building2, Banknote, ScanFace, Camera, Lock,
  ChevronRight, Loader2, XCircle, ShieldCheck, Smartphone, CircleDot,
  Minus, Plus
} from 'lucide-react'
import { useNavigationStore } from '@/store/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

type CheckoutStep = 'info' | 'payment' | 'verification' | 'success'
type PaymentMethod = 'gopay' | 'ovo' | 'dana' | 'bank_transfer' | 'cash'
type VerificationMethod = 'pin' | 'face'
type FaceStatus = 'idle' | 'scanning' | 'detected' | 'verifying' | 'matched' | 'failed'

const PAYMENT_METHODS: { id: PaymentMethod; name: string; icon: typeof Wallet; desc: string; color: string }[] = [
  { id: 'gopay', name: 'GoPay', icon: Wallet, desc: 'Bayar lewat aplikasi Gojek', color: 'bg-green-500/10 text-green-600 border-green-200' },
  { id: 'ovo', name: 'OVO', icon: Smartphone, desc: 'Bayar lewat aplikasi OVO', color: 'bg-purple-500/10 text-purple-600 border-purple-200' },
  { id: 'dana', name: 'DANA', icon: CircleDot, desc: 'Bayar lewat aplikasi DANA', color: 'bg-blue-500/10 text-blue-600 border-blue-200' },
  { id: 'bank_transfer', name: 'Transfer Bank', icon: Building2, desc: 'BCA, BNI, BRI, Mandiri', color: 'bg-amber-500/10 text-amber-600 border-amber-200' },
  { id: 'cash', name: 'Bayar di Tempat', icon: Banknote, desc: 'Bayar saat pengambilan gear', color: 'bg-forest/10 text-forest border-forest-200' },
]

export default function CheckoutPage() {
  const { cart, removeFromCart, updateCartQuantity, clearCart, navigateTo } = useNavigationStore()

  // Steps
  const [step, setStep] = useState<CheckoutStep>('info')

  // Form data
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  })

  // Payment
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null)

  // Verification
  const [verificationMethod, setVerificationMethod] = useState<VerificationMethod>('pin')
  const [pin, setPin] = useState(['', '', '', '', '', ''])
  const [isPinVerified, setIsPinVerified] = useState(false)
  const [isPinVerifying, setIsPinVerifying] = useState(false)

  // Face
  const [faceStatus, setFaceStatus] = useState<FaceStatus>('idle')
  const [faceConfidence, setFaceConfidence] = useState(0)
  const [scanProgress, setScanProgress] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const pinRefs = useRef<(HTMLInputElement | null)[]>([])

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const [finalTotal, setFinalTotal] = useState(0)

  // Camera controls
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
  }, [])

  useEffect(() => {
    return () => stopCamera()
  }, [stopCamera])

  // Step 1: Validate info form
  const goToPayment = () => {
    if (!formData.name || !formData.phone) {
      toast.error('Mohon isi nama dan nomor telepon')
      return
    }
    if (cart.length === 0) {
      toast.error('Keranjang masih kosong')
      return
    }
    setStep('payment')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Step 2: Confirm payment method
  const goToVerification = () => {
    if (!selectedPayment) {
      toast.error('Pilih metode pembayaran terlebih dahulu')
      return
    }
    setStep('verification')
    setPin(['', '', '', '', '', ''])
    setIsPinVerified(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // PIN handlers
  const handlePinChange = (index: number, value: string) => {
    if (value.length > 1) value = value[value.length - 1]
    if (!/^\d*$/.test(value)) return

    const newPin = [...pin]
    newPin[index] = value
    setPin(newPin)

    if (value && index < 5) {
      pinRefs.current[index + 1]?.focus()
    }

    // Auto-verify when all filled
    if (newPin.every(d => d !== '') && index === 5) {
      verifyPin(newPin)
    }
  }

  const handlePinKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      pinRefs.current[index - 1]?.focus()
    }
  }

  const verifyPin = async (pinArr: string[]) => {
    setIsPinVerifying(true)
    await new Promise(r => setTimeout(r, 1500))

    // Demo: accept any 6-digit PIN
    setIsPinVerified(true)
    setIsPinVerifying(false)
    toast.success('PIN terverifikasi!')

    // Auto proceed to success
    setTimeout(() => {
      completeBooking()
    }, 1000)
  }

  // Face scan
  const startFaceScan = async () => {
    setFaceStatus('scanning')
    setScanProgress(0)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 320, height: 240 }
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }

      const scanInterval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(scanInterval)
            return 100
          }
          return prev + 3
        })
      }, 50)

      setTimeout(() => {
        setFaceStatus('detected')
        setTimeout(() => {
          setFaceStatus('verifying')
          setFaceConfidence(0)
          const confInterval = setInterval(() => {
            setFaceConfidence(prev => {
              if (prev >= 96) {
                clearInterval(confInterval)
                setTimeout(() => {
                  stopCamera()
                  setFaceStatus('matched')
                  toast.success('Wajah terverifikasi!')
                  setTimeout(() => {
                    completeBooking()
                  }, 1200)
                }, 500)
                return 96
              }
              return prev + Math.random() * 12
            })
          }, 100)
        }, 800)
      }, 2500)
    } catch {
      toast.error('Tidak bisa mengakses kamera. Pastikan izin kamera diaktifkan.')
      setFaceStatus('idle')
      stopCamera()
    }
  }

  const cancelFaceScan = () => {
    stopCamera()
    setFaceStatus('idle')
    setScanProgress(0)
    setFaceConfidence(0)
  }

  // Complete booking
  const completeBooking = () => {
    setFinalTotal(subtotal) // Save total BEFORE clearing cart
    setStep('success')
    clearCart()
    stopCamera()
  }

  // Back to payment from verification
  const backToPayment = () => {
    cancelFaceScan()
    setVerificationMethod('pin')
    setPin(['', '', '', '', '', ''])
    setIsPinVerified(false)
    setStep('payment')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Get payment method info
  const getPayInfo = () => PAYMENT_METHODS.find(p => p.id === selectedPayment)

  // Steps indicator
  const steps = [
    { id: 'info', label: 'Info', icon: MapPin },
    { id: 'payment', label: 'Bayar', icon: CreditCard },
    { id: 'verification', label: 'Verifikasi', icon: ShieldCheck },
  ]

  // ===== SUCCESS SCREEN =====
  if (step === 'success') {
    return (
      <div className="min-h-screen bg-tan-light/30 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-10 text-center max-w-md mx-auto shadow-xl"
        >
          <div className="w-24 h-24 bg-forest-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12 text-forest" />
          </div>
          <h2 className="text-2xl font-bold text-forest mb-2">Pembayaran Berhasil!</h2>
          <p className="text-muted-foreground mb-2">
            Terima kasih {formData.name}!
          </p>
          <p className="text-muted-foreground mb-6">
            Kami akan menghubungi kamu via WhatsApp di {formData.phone} untuk konfirmasi lebih lanjut.
          </p>

          {/* Total Amount Highlight */}
          <div className="bg-forest rounded-2xl p-5 mb-6">
            <p className="text-forest-200 text-sm mb-1">Total Pembayaran</p>
            <p className="text-white text-3xl font-bold">Rp{finalTotal.toLocaleString('id-ID')}</p>
          </div>

          {/* Payment summary */}
          <div className="bg-tan-light/50 rounded-2xl p-4 mb-6 text-left">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Metode Pembayaran</p>
                <p className="font-semibold text-forest">{getPayInfo()?.name}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground mb-1">Verifikasi</p>
                <p className="font-semibold text-forest">{verificationMethod === 'pin' ? 'PIN 6 Digit' : 'Pengenalan Wajah'}</p>
              </div>
            </div>
          </div>

          <Button
            onClick={() => {
              setStep('info')
              setFormData({ name: '', phone: '', address: '' })
              setSelectedPayment(null)
              setVerificationMethod('pin')
              setPin(['', '', '', '', '', ''])
              setIsPinVerified(false)
              navigateTo('home')
            }}
            className="bg-forest hover:bg-forest-light text-white rounded-xl"
          >
            Kembali ke Beranda
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-tan-light/30">
      {/* Header */}
      <section className="bg-forest pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <button
              onClick={() => {
                if (step === 'payment') { setStep('info'); }
                else if (step === 'verification') { backToPayment(); }
                else { navigateTo('catalog'); }
              }}
              className="flex items-center gap-2 text-forest-200 hover:text-white transition-colors text-sm font-medium mb-4"
            >
              <ArrowLeft className="h-4 w-4" />
              {step === 'info' ? 'Lanjut Belanja' : 'Kembali'}
            </button>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Checkout</h1>
          </motion.div>
        </div>
      </section>

      {/* Step Indicator */}
      <div className="bg-white border-b border-forest-50 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-center gap-0">
            {steps.map((s, i) => {
              const stepIndex = steps.findIndex(st => st.id === step)
              const isActive = steps.findIndex(st => st.id === step) >= i
              return (
                <div key={s.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      step === s.id
                        ? 'bg-earth text-white shadow-lg shadow-earth/30'
                        : isActive
                        ? 'bg-forest text-white'
                        : 'bg-forest-50 text-forest/40'
                    }`}>
                      {step === s.id ? (
                        <s.icon className="h-5 w-5" />
                      ) : isActive ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <span className="text-sm font-medium">{i + 1}</span>
                      )}
                    </div>
                    <span className={`text-xs mt-1.5 font-medium ${
                      step === s.id ? 'text-earth' : isActive ? 'text-forest' : 'text-muted-foreground'
                    }`}>
                      {s.label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`w-16 md:w-24 h-0.5 mx-2 mt-[-16px] transition-all duration-300 ${
                      isActive ? 'bg-forest' : 'bg-forest-50'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-forest-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CreditCard className="h-10 w-10 text-forest" />
            </div>
            <h3 className="text-xl font-bold text-forest mb-2">Keranjang Masih Kosong</h3>
            <p className="text-muted-foreground mb-6">Tambahkan peralatan hiking untuk mulai booking.</p>
            <Button
              onClick={() => navigateTo('catalog')}
              className="bg-forest hover:bg-forest-light text-white rounded-xl"
            >
              Jelajahi Katalog
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-6">

              <AnimatePresence mode="wait">
                {/* ===== STEP 1: INFO ===== */}
                {step === 'info' && (
                  <motion.div
                    key="info"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6"
                  >
                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
                      <h2 className="text-lg font-bold text-forest mb-6 flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-earth" />
                        Informasi Pemesan
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-forest mb-1.5">Nama Lengkap *</label>
                          <Input
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Masukkan nama lengkap"
                            className="rounded-xl border-forest-50 focus:border-forest-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-forest mb-1.5">No. WhatsApp *</label>
                          <Input
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="08xxxxxxxxxx"
                            className="rounded-xl border-forest-50 focus:border-forest-300"
                          />
                        </div>
                      </div>
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-forest mb-1.5">Alamat Pengambilan</label>
                        <textarea
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          placeholder="Masukkan alamat lengkap untuk pengambilan/pengantaran gear"
                          className="w-full rounded-xl border border-forest-50 focus:border-forest-300 px-4 py-3 text-sm min-h-[80px] resize-none outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button
                        onClick={goToPayment}
                        className="bg-forest hover:bg-forest-light text-white rounded-xl text-base font-semibold px-8 py-5 transition-all duration-300 flex items-center gap-2"
                      >
                        Lanjut ke Pembayaran
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* ===== STEP 2: PAYMENT METHOD ===== */}
                {step === 'payment' && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
                      <h2 className="text-lg font-bold text-forest mb-2 flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-earth" />
                        Pilih Metode Pembayaran
                      </h2>
                      <p className="text-sm text-muted-foreground mb-6">Pilih cara pembayaran yang paling nyaman untukmu</p>

                      <div className="space-y-3">
                        {PAYMENT_METHODS.map((method) => {
                          const isSelected = selectedPayment === method.id
                          return (
                            <button
                              key={method.id}
                              onClick={() => setSelectedPayment(method.id)}
                              className={`w-full rounded-2xl p-4 md:p-5 text-left transition-all duration-300 border-2 flex items-center gap-4 ${
                                isSelected
                                  ? 'border-forest bg-forest/5 shadow-md shadow-forest/10'
                                  : 'border-forest-50 hover:border-forest/20 hover:bg-forest/5'
                              }`}
                            >
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                                isSelected
                                  ? 'bg-forest text-white'
                                  : method.color
                              }`}>
                                <method.icon className="h-6 w-6" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className={`font-semibold ${isSelected ? 'text-forest' : 'text-forest'}`}>
                                  {method.name}
                                </h3>
                                <p className="text-sm text-muted-foreground mt-0.5">{method.desc}</p>
                              </div>
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                isSelected
                                  ? 'border-forest bg-forest'
                                  : 'border-forest/30'
                              }`}>
                                {isSelected && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-2.5 h-2.5 bg-white rounded-full"
                                  />
                                )}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="flex justify-end gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setStep('info')}
                        className="border-forest text-forest rounded-xl"
                      >
                        Kembali
                      </Button>
                      <Button
                        onClick={goToVerification}
                        className="bg-forest hover:bg-forest-light text-white rounded-xl text-base font-semibold px-8 py-5 transition-all duration-300 flex items-center gap-2"
                      >
                        Lanjut ke Verifikasi
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* ===== STEP 3: VERIFICATION ===== */}
                {step === 'verification' && (
                  <motion.div
                    key="verification"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
                      <h2 className="text-lg font-bold text-forest mb-2 flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5 text-earth" />
                        Verifikasi Pembayaran
                      </h2>
                      <p className="text-sm text-muted-foreground mb-6">
                        Verifikasi identitasmu untuk menyelesaikan pembayaran
                      </p>

                      {/* Verification Method Tabs */}
                      <div className="flex gap-3 mb-8">
                        <button
                          onClick={() => { setVerificationMethod('pin'); cancelFaceScan() }}
                          className={`flex-1 rounded-xl p-4 flex items-center justify-center gap-2 transition-all duration-300 border-2 ${
                            verificationMethod === 'pin'
                              ? 'border-forest bg-forest/5 text-forest'
                              : 'border-forest-50 text-muted-foreground hover:border-forest/20'
                          }`}
                        >
                          <Lock className="h-5 w-5" />
                          <span className="font-semibold">Masukkan PIN</span>
                        </button>
                        <button
                          onClick={() => { setVerificationMethod('face'); }}
                          className={`flex-1 rounded-xl p-4 flex items-center justify-center gap-2 transition-all duration-300 border-2 ${
                            verificationMethod === 'face'
                              ? 'border-forest bg-forest/5 text-forest'
                              : 'border-forest-50 text-muted-foreground hover:border-forest/20'
                          }`}
                        >
                          <ScanFace className="h-5 w-5" />
                          <span className="font-semibold">Pengenalan Wajah</span>
                        </button>
                      </div>

                      {/* === PIN Entry === */}
                      {verificationMethod === 'pin' && (
                        <div className="text-center">
                          <div className="w-16 h-16 bg-forest/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Lock className="h-8 w-8 text-forest" />
                          </div>
                          <h3 className="text-xl font-bold text-forest mb-1">Masukkan PIN 6 Digit</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            Masukkan PIN {getPayInfo()?.name} kamu untuk verifikasi
                          </p>
                          {/* Amount to pay */}
                          <div className="bg-forest rounded-xl p-3 mb-8 inline-block">
                            <p className="text-forest-200 text-xs">Nominal Pembayaran</p>
                            <p className="text-white text-xl font-bold">Rp{subtotal.toLocaleString('id-ID')}</p>
                          </div>

                          {/* PIN Dots */}
                          <div className="flex justify-center gap-3 mb-8">
                            {pin.map((digit, i) => (
                              <div key={i} className="relative">
                                <input
                                  ref={(el) => { pinRefs.current[i] = el }}
                                  type="password"
                                  inputMode="numeric"
                                  maxLength={1}
                                  value={digit}
                                  onChange={(e) => handlePinChange(i, e.target.value)}
                                  onKeyDown={(e) => handlePinKeyDown(i, e)}
                                  className={`w-12 h-14 text-center text-2xl font-bold rounded-xl border-2 outline-none transition-all duration-300 ${
                                    isPinVerified
                                      ? 'border-green-400 bg-green-50 text-green-600'
                                      : digit
                                      ? 'border-forest bg-forest/5 text-forest'
                                      : 'border-forest/20 focus:border-forest'
                                  }`}
                                  disabled={isPinVerified || isPinVerifying}
                                />
                                {isPinVerified && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
                                  >
                                    <CheckCircle2 className="h-3 w-3 text-white" />
                                  </motion.div>
                                )}
                              </div>
                            ))}
                          </div>

                          {/* PIN Status */}
                          {isPinVerifying && (
                            <div className="flex items-center justify-center gap-2 text-muted-foreground">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              <span className="text-sm">Memverifikasi PIN...</span>
                            </div>
                          )}
                          {isPinVerified && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="flex items-center justify-center gap-2 text-green-600"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              <span className="text-sm font-medium">PIN terverifikasi!</span>
                            </motion.div>
                          )}

                          <p className="text-xs text-muted-foreground mt-6">
                            Demo: masukkan 6 angka apapun untuk melanjutkan
                          </p>
                        </div>
                      )}

                      {/* === Face Recognition === */}
                      {verificationMethod === 'face' && (
                        <div className="text-center">
                          <div className="w-16 h-16 bg-forest/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <ScanFace className="h-8 w-8 text-forest" />
                          </div>
                          <h3 className="text-xl font-bold text-forest mb-1">Pengenalan Wajah</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            Arahkan wajah ke kamera untuk verifikasi pembayaran
                          </p>
                          {/* Amount to pay */}
                          <div className="bg-forest rounded-xl p-3 mb-6 inline-block">
                            <p className="text-forest-200 text-xs">Nominal Pembayaran</p>
                            <p className="text-white text-xl font-bold">Rp{subtotal.toLocaleString('id-ID')}</p>
                          </div>

                          {/* Camera Area */}
                          <div className="relative w-72 h-52 mx-auto rounded-2xl overflow-hidden bg-gray-900 mb-6 shadow-xl">
                            <video
                              ref={videoRef}
                              autoPlay
                              playsInline
                              muted
                              className={`w-full h-full object-cover ${
                                faceStatus === 'scanning' || faceStatus === 'detected' || faceStatus === 'verifying' ? 'block' : 'hidden'
                              }`}
                            />
                            <canvas ref={canvasRef} className="hidden" />

                            {/* Face frame overlay */}
                            {(faceStatus === 'scanning' || faceStatus === 'detected' || faceStatus === 'verifying') && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className={`w-44 h-44 border-2 rounded-[50%] transition-all duration-500 ${
                                  faceStatus === 'detected' ? 'border-green-400 shadow-[0_0_25px_rgba(74,222,128,0.4)]' :
                                  faceStatus === 'verifying' ? 'border-earth shadow-[0_0_25px_rgba(196,162,101,0.4)]' :
                                  'border-white/50 animate-pulse'
                                }`} />
                              </div>
                            )}

                            {/* Corner brackets */}
                            {(faceStatus === 'scanning' || faceStatus === 'detected' || faceStatus === 'verifying') && (
                              <>
                                <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-white/70 rounded-tl-lg" />
                                <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-white/70 rounded-tr-lg" />
                                <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-white/70 rounded-bl-lg" />
                                <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-white/70 rounded-br-lg" />
                              </>
                            )}

                            {/* Idle state */}
                            {faceStatus === 'idle' && (
                              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800">
                                <Camera className="h-14 w-14 text-gray-500 mb-3" />
                                <p className="text-gray-400 text-sm">Kamera belum aktif</p>
                              </div>
                            )}

                            {/* Matched */}
                            {faceStatus === 'matched' && (
                              <div className="absolute inset-0 flex flex-col items-center justify-center bg-green-500/10">
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: 'spring', damping: 10 }}
                                >
                                  <CheckCircle2 className="h-16 w-16 text-green-400 mb-3" />
                                </motion.div>
                                <p className="text-green-400 font-bold text-lg">Wajah Terverifikasi</p>
                                <p className="text-green-400/70 text-sm">Memproses pembayaran...</p>
                              </div>
                            )}

                            {/* Failed */}
                            {faceStatus === 'failed' && (
                              <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-500/10">
                                <XCircle className="h-16 w-16 text-red-400 mb-3" />
                                <p className="text-red-400 font-semibold">Wajah Tidak Dikenali</p>
                              </div>
                            )}

                            {/* Progress bar */}
                            {(faceStatus === 'scanning' || faceStatus === 'verifying') && (
                              <div className="absolute bottom-3 left-3 right-3">
                                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                  <motion.div
                                    className="h-full bg-earth rounded-full"
                                    initial={{ width: '0%' }}
                                    animate={{
                                      width: `${faceStatus === 'verifying'
                                        ? Math.min(faceConfidence, 100)
                                        : Math.min(scanProgress, 100)
                                      }%`
                                    }}
                                    transition={{ duration: 0.2 }}
                                  />
                                </div>
                                <p className="text-white/70 text-xs mt-1">
                                  {faceStatus === 'scanning'
                                    ? `Memindai wajah... ${Math.min(scanProgress, 100)}%`
                                    : `Mencocokkan... ${Math.min(Math.round(faceConfidence), 100)}%`}
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Scan Button */}
                          {(faceStatus === 'idle' || faceStatus === 'failed') && (
                            <Button
                              onClick={startFaceScan}
                              className="bg-forest hover:bg-forest-light text-white rounded-xl px-8 py-5 font-semibold transition-all duration-300"
                            >
                              <Camera className="h-5 w-5 mr-2" />
                              {faceStatus === 'failed' ? 'Coba Lagi' : 'Mulai Pemindaian Wajah'}
                            </Button>
                          )}

                          {faceStatus === 'scanning' && (
                            <p className="text-sm text-muted-foreground animate-pulse">
                              Menunggu deteksi wajah...
                            </p>
                          )}

                          {(faceStatus === 'detected' || faceStatus === 'verifying') && (
                            <p className="text-sm text-muted-foreground animate-pulse">
                              {faceStatus === 'detected' ? 'Wajah terdeteksi! Sedang mencocokkan...' : 'Memverifikasi wajah...'}
                            </p>
                          )}

                          {faceStatus === 'matched' && (
                            <p className="text-sm text-green-600 font-medium">
                              Pembayaran sedang diproses...
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Back button */}
                    <div className="flex justify-end">
                      <Button
                        variant="outline"
                        onClick={backToPayment}
                        className="border-forest text-forest rounded-xl"
                      >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Kembali ke Pembayaran
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ===== ORDER SUMMARY SIDEBAR ===== */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl p-6 shadow-sm sticky top-36"
              >
                <h2 className="text-lg font-bold text-forest mb-4 flex items-center gap-2">
                  <CalendarCheck className="h-5 w-5 text-earth" />
                  Ringkasan Pesanan
                </h2>

                <div className="space-y-3 mb-6">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-3 p-3 bg-tan-light/50 rounded-xl">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-forest truncate">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Rp{item.product.price.toLocaleString('id-ID')}/hari
                        </p>
                      </div>
                      {/* Quantity +/- */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-lg bg-forest/10 hover:bg-forest/20 text-forest flex items-center justify-center transition-colors"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-bold text-forest">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-lg bg-forest/10 hover:bg-forest/20 text-forest flex items-center justify-center transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-forest-50 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium text-forest">Rp{subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-forest-50">
                    <span className="text-forest">Total</span>
                    <span className="text-forest">Rp{subtotal.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                {/* Payment method badge */}
                {selectedPayment && step !== 'info' && (
                  <div className="mt-4 p-3 bg-tan-light/50 rounded-xl">
                    <p className="text-xs text-muted-foreground">Metode Pembayaran</p>
                    <div className="flex items-center gap-2 mt-1">
                      {(() => {
                        const pm = getPayInfo()
                        if (!pm) return null
                        return (
                          <>
                            <pm.icon className="h-4 w-4 text-forest" />
                            <span className="font-semibold text-forest text-sm">{pm.name}</span>
                          </>
                        )
                      })()}
                    </div>
                  </div>
                )}

                {!selectedPayment && step !== 'info' && (
                  <div className="mt-4 p-3 bg-amber-50 rounded-xl">
                    <p className="text-xs text-amber-600">Pilih metode pembayaran terlebih dahulu</p>
                  </div>
                )}

                <div className="text-xs text-muted-foreground text-center mt-4">
                  {step === 'info' && 'Pembayaran aman & terenkripsi'}
                  {step === 'payment' && 'Pilih metode lalu verifikasi identitas'}
                  {step === 'verification' && 'Hampir selesai! Verifikasi untuk konfirmasi'}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
