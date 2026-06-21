'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, Shield, Camera, User, Lock, Eye, EyeOff,
  ScanFace, CheckCircle2, XCircle, Loader2, Fingerprint,
  ChevronRight, Clock, Smartphone
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useNavigationStore } from '@/store/navigation'
import adminDatabase from '@/data/admin-database.json'

type LoginMethod = 'choose' | 'password' | 'face' | 'success'

export default function AdminLoginPage() {
  const { goBack } = useNavigationStore()
  const [method, setMethod] = useState<LoginMethod>('choose')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [faceStatus, setFaceStatus] = useState<'idle' | 'scanning' | 'detected' | 'verifying' | 'matched' | 'failed'>('idle')
  const [faceConfidence, setFaceConfidence] = useState(0)
  const [scanProgress, setScanProgress] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
  }, [])

  useEffect(() => {
    return () => stopCamera()
  }, [stopCamera])

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!username || !password) {
      toast.error('Mohon isi username dan password')
      return
    }
    setIsLoading(true)

    // Simulate login check against database
    await new Promise(r => setTimeout(r, 1500))

    const admin = adminDatabase.admins.find(
      (a) => a.username === username && a.is_active
    )

    if (admin) {
      // Demo: accept any password for admin users in the database
      setMethod('success')
      toast.success(`Selamat datang, ${admin.name}!`)
    } else {
      toast.error('Username atau password salah!')
    }
    setIsLoading(false)
  }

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

      // Simulate face scanning process
      const scanInterval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(scanInterval)
            return 100
          }
          return prev + 2
        })
      }, 50)

      // Simulate face detection after scanning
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
                  toast.success('Wajah terverifikasi! Login berhasil.')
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

  return (
    <div className="min-h-screen bg-forest">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-4 pt-24">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-forest-200 hover:text-white transition-colors text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Website
        </button>
      </div>

      <div className="max-w-lg mx-auto px-4 py-10">
        <AnimatePresence mode="wait">
          {/* === CHOOSE METHOD === */}
          {method === 'choose' && (
            <motion.div
              key="choose"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-earth/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Shield className="h-10 w-10 text-earth" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Admin Login</h1>
              <p className="text-forest-200 mb-10">Pilih metode untuk masuk ke panel admin HikeRent</p>

              <div className="space-y-4">
                {/* Password Login */}
                <button
                  onClick={() => setMethod('password')}
                  className="w-full glass-dark rounded-2xl p-6 text-left hover:bg-white/10 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-earth/20 rounded-xl flex items-center justify-center group-hover:bg-earth/30 transition-colors">
                      <Fingerprint className="h-6 w-6 text-earth" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold">Login dengan Password</h3>
                      <p className="text-forest-200 text-sm mt-1">Masukkan username dan password admin</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-forest-200 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                {/* Face Recognition */}
                <button
                  onClick={() => setMethod('face')}
                  className="w-full glass-dark rounded-2xl p-6 text-left hover:bg-white/10 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-earth/20 rounded-xl flex items-center justify-center group-hover:bg-earth/30 transition-colors">
                      <ScanFace className="h-6 w-6 text-earth" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold">Login dengan Wajah</h3>
                      <p className="text-forest-200 text-sm mt-1">Verifikasi menggunakan pengenalan wajah</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-forest-200 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>

              {/* Admin Preview */}
              <div className="mt-10 glass-dark rounded-2xl p-6">
                <h3 className="text-earth font-semibold text-sm mb-4">Admin Terdaftar</h3>
                <div className="space-y-3">
                  {adminDatabase.admins.map((admin) => (
                    <div key={admin.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-forest-500 flex items-center justify-center">
                        <User className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-white text-sm font-medium">{admin.name}</p>
                        <p className="text-forest-200 text-xs">@{admin.username} · {admin.role.replace('_', ' ')}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {admin.face_recognition.enabled ? (
                          <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">Face ID</span>
                        ) : (
                          <span className="px-2 py-0.5 bg-forest-200/20 text-forest-200 text-xs rounded-full">Password only</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* === PASSWORD LOGIN === */}
          {method === 'password' && (
            <motion.div
              key="password"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-dark rounded-2xl p-8"
            >
              <button
                onClick={() => setMethod('choose')}
                className="flex items-center gap-2 text-forest-200 hover:text-white text-sm mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali
              </button>

              <div className="text-center mb-8">
                <div className="w-14 h-14 bg-earth/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Fingerprint className="h-7 w-7 text-earth" />
                </div>
                <h2 className="text-xl font-bold text-white">Login dengan Password</h2>
                <p className="text-forest-200 text-sm mt-1">Masukkan kredensial admin</p>
              </div>

              <form onSubmit={handlePasswordLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-forest-200 mb-1.5">Username</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-200" />
                    <Input
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="admin"
                      className="pl-10 rounded-xl bg-white/10 border-white/10 text-white placeholder:text-forest-200 focus:border-earth focus:ring-earth/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-200 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-200" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan password"
                      className="pl-10 pr-10 rounded-xl bg-white/10 border-white/10 text-white placeholder:text-forest-200 focus:border-earth focus:ring-earth/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-forest-200 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-earth hover:bg-earth-dark text-white rounded-xl py-6 font-semibold transition-all"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Memverifikasi...
                    </>
                  ) : (
                    'Masuk'
                  )}
                </Button>
              </form>

              <div className="mt-6 p-3 rounded-xl bg-white/5 text-center">
                <p className="text-forest-200 text-xs">
                  Demo: username <span className="text-earth font-mono">admin</span> dengan password apapun
                </p>
              </div>
            </motion.div>
          )}

          {/* === FACE RECOGNITION === */}
          {method === 'face' && (
            <motion.div
              key="face"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-dark rounded-2xl p-8"
            >
              <button
                onClick={() => { cancelFaceScan(); setMethod('choose') }}
                className="flex items-center gap-2 text-forest-200 hover:text-white text-sm mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali
              </button>

              <div className="text-center mb-8">
                <div className="w-14 h-14 bg-earth/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <ScanFace className="h-7 w-7 text-earth" />
                </div>
                <h2 className="text-xl font-bold text-white">Login dengan Wajah</h2>
                <p className="text-forest-200 text-sm mt-1">Verifikasi identitas menggunakan pengenalan wajah</p>
              </div>

              {/* Camera / Face Scan Area */}
              <div className="relative w-64 h-48 mx-auto rounded-2xl overflow-hidden bg-black/50 mb-6">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover ${faceStatus === 'scanning' || faceStatus === 'detected' || faceStatus === 'verifying' ? 'block' : 'hidden'}`}
                />
                <canvas ref={canvasRef} className="hidden" />

                {/* Face frame overlay */}
                {(faceStatus === 'scanning' || faceStatus === 'detected' || faceStatus === 'verifying') && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-40 h-40 border-2 rounded-[50%] transition-all duration-500 ${
                      faceStatus === 'detected' ? 'border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.3)]' :
                      faceStatus === 'verifying' ? 'border-earth shadow-[0_0_20px_rgba(196,162,101,0.3)]' :
                      'border-white/50 animate-pulse'
                    }`} />
                  </div>
                )}

                {/* Idle state */}
                {faceStatus === 'idle' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <Camera className="h-12 w-12 text-forest-200 mb-3" />
                    <p className="text-forest-200 text-sm">Kamera belum aktif</p>
                  </div>
                )}

                {/* Matched */}
                {faceStatus === 'matched' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-green-500/10">
                    <CheckCircle2 className="h-16 w-16 text-green-400 mb-3" />
                    <p className="text-green-400 font-semibold">Wajah Terverifikasi</p>
                  </div>
                )}

                {/* Failed */}
                {faceStatus === 'failed' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-500/10">
                    <XCircle className="h-16 w-16 text-red-400 mb-3" />
                    <p className="text-red-400 font-semibold">Wajah Tidak Dikenali</p>
                  </div>
                )}

                {/* Progress overlay */}
                {(faceStatus === 'scanning' || faceStatus === 'verifying') && (
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-earth rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: `${faceStatus === 'verifying' ? Math.min(faceConfidence, 100) : scanProgress}%` }}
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

              {/* Status Text */}
              <div className="text-center mb-6">
                {faceStatus === 'idle' && (
                  <p className="text-forest-200 text-sm">
                    Klik tombol di bawah untuk memulai pemindaian wajah
                  </p>
                )}
                {faceStatus === 'scanning' && (
                  <p className="text-white text-sm">
                    Arahkan wajah ke kamera. Pastikan pencahayaan cukup terang.
                  </p>
                )}
                {faceStatus === 'detected' && (
                  <p className="text-green-400 text-sm font-medium">
                    Wajah terdeteksi! Memulai pencocokan...
                  </p>
                )}
                {faceStatus === 'verifying' && (
                  <p className="text-earth text-sm font-medium">
                    Mencocokkan dengan database wajah admin...
                  </p>
                )}
                {faceStatus === 'matched' && (
                  <p className="text-green-400 text-sm font-medium">
                    Wajah cocok! Selamat datang, Admin.
                  </p>
                )}
                {faceStatus === 'failed' && (
                  <p className="text-red-400 text-sm font-medium">
                    Wajah tidak cocok. Coba lagi atau gunakan login password.
                  </p>
                )}
              </div>

              {/* Actions */}
              {faceStatus === 'idle' && (
                <Button
                  onClick={startFaceScan}
                  className="w-full bg-earth hover:bg-earth-dark text-white rounded-xl py-6 font-semibold transition-all"
                >
                  <Camera className="h-5 w-5 mr-2" />
                  Mulai Pemindaian Wajah
                </Button>
              )}

              {(faceStatus === 'scanning' || faceStatus === 'detected' || faceStatus === 'verifying') && (
                <Button
                  onClick={cancelFaceScan}
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/10 rounded-xl"
                >
                  Batalkan
                </Button>
              )}

              {faceStatus === 'matched' && (
                <Button
                  onClick={() => setMethod('success')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl py-6 font-semibold"
                >
                  <CheckCircle2 className="h-5 w-5 mr-2" />
                  Masuk ke Dashboard
                </Button>
              )}

              {faceStatus === 'failed' && (
                <div className="space-y-3">
                  <Button
                    onClick={startFaceScan}
                    className="w-full bg-earth hover:bg-earth-dark text-white rounded-xl font-semibold"
                  >
                    Coba Lagi
                  </Button>
                  <Button
                    onClick={() => { cancelFaceScan(); setMethod('password') }}
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 rounded-xl"
                  >
                    Gunakan Password
                  </Button>
                </div>
              )}

              {/* Face Recognition Info */}
              <div className="mt-6 space-y-2">
                <h4 className="text-earth font-semibold text-xs uppercase tracking-wider">Info Pengenalan Wajah</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Camera, label: 'Model v1.2' },
                    { icon: Fingerprint, label: 'Min. 85% confidence' },
                    { icon: Smartphone, label: 'Liveness check' },
                    { icon: Clock, label: '~5 detik proses' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2 p-2 rounded-lg bg-white/5">
                      <item.icon className="h-3.5 w-3.5 text-forest-200" />
                      <span className="text-forest-200 text-xs">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* === SUCCESS / DASHBOARD === */}
          {method === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-4"
            >
              {/* Success Header */}
              <div className="glass-dark rounded-2xl p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle2 className="h-10 w-10 text-green-400" />
                </motion.div>
                <h2 className="text-2xl font-bold text-white mb-1">Login Berhasil!</h2>
                <p className="text-forest-200">Selamat datang di Admin Dashboard HikeRent</p>
              </div>

              {/* Dashboard Cards */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Pesanan Hari Ini', value: '5', color: 'bg-earth/20 text-earth' },
                  { label: 'Gear Disewa', value: '24', color: 'bg-blue-500/20 text-blue-400' },
                  { label: 'Pendapatan', value: 'Rp1.9jt', color: 'bg-green-500/20 text-green-400' },
                  { label: 'Stok Tersedia', value: '95', color: 'bg-purple-500/20 text-purple-400' },
                ].map((stat) => (
                  <div key={stat.label} className="glass-dark rounded-xl p-4">
                    <p className="text-forest-200 text-xs">{stat.label}</p>
                    <p className="text-white text-xl font-bold mt-1">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="glass-dark rounded-xl p-6">
                <h3 className="text-earth font-semibold text-sm mb-4">Aktivitas Terbaru</h3>
                <div className="space-y-3">
                  {adminDatabase.audit_log.map((log, i) => {
                    const admin = adminDatabase.admins.find(a => a.id === log.admin_id)
                    return (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-forest-500 flex items-center justify-center flex-shrink-0">
                          <User className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium truncate">{admin?.name || log.admin_id}</p>
                          <p className="text-forest-200 text-xs">
                            Login via {log.method === 'face_recognition' ? 'Face ID' : 'Password'} · {new Date(log.timestamp).toLocaleString('id-ID')}
                          </p>
                        </div>
                        <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">Success</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Face Recognition Status */}
              <div className="glass-dark rounded-xl p-6">
                <h3 className="text-earth font-semibold text-sm mb-4">Status Pengenalan Wajah</h3>
                <div className="space-y-3">
                  {adminDatabase.admins.filter(a => a.face_recognition.enabled).map((admin) => (
                    <div key={admin.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-earth/20 flex items-center justify-center">
                        <ScanFace className="h-4 w-4 text-earth" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white text-sm font-medium">{admin.name}</p>
                        <p className="text-forest-200 text-xs">
                          {admin.face_recognition.reference_photos.length} foto referensi ·
                          Terakhir verifikasi: {admin.face_recognition.last_verified
                            ? new Date(admin.face_recognition.last_verified).toLocaleDateString('id-ID')
                            : 'Belum'}
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                        <span className="text-green-400 text-xs font-bold">
                          {admin.face_recognition.confidence_threshold * 100}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Logout */}
              <Button
                onClick={() => { setMethod('choose'); setUsername(''); setPassword('') }}
                variant="outline"
                className="w-full border-white/20 text-white hover:bg-white/10 rounded-xl"
              >
                Logout
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
