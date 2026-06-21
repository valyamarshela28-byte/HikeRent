'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.message) {
      toast.error('Mohon isi nama dan pesan')
      return
    }
    setSending(true)
    setTimeout(() => {
      toast.success('Pesan terkirim! Kami akan membalas dalam 1x24 jam.')
      setForm({ name: '', email: '', subject: '', message: '' })
      setSending(false)
    }, 1500)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat',
      details: ['Desa Kemadu Lor, Rt01/Rw01, Kutoarjo, Purworejo, Jawa Tengah'],
    },
    {
      icon: Phone,
      title: 'Telepon',
      details: ['+628 1228 6384 40']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['hello@hikerent.id'],
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      details: ['Sen - Sab: 08:00 - 20:00', 'Minggu: 09:00 - 17:00'],
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-forest pt-28 pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-earth font-medium text-sm uppercase tracking-wider">Hubungi Kami</span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
              Ada Pertanyaan?
            </h1>
            <p className="text-forest-200 text-lg max-w-2xl">
              Tim kami siap membantu kamu memilih gear yang tepat, menjawab pertanyaan seputar rental, atau sekadar sharing soal jalur pendakian terbaik.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-tan-light/30 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center mb-4">
                  <info.icon className="h-5 w-5 text-forest" />
                </div>
                <h3 className="font-semibold text-forest text-sm mb-2">{info.title}</h3>
                {info.details.map((d) => (
                  <p key={d} className="text-sm text-muted-foreground">{d}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-forest mb-6">Kirim Pesan</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-forest mb-1.5">Nama *</label>
                    <Input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Nama kamu"
                      className="rounded-xl border-forest-50 focus:border-forest-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest mb-1.5">Email</label>
                    <Input
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="email@contoh.com"
                      type="email"
                      className="rounded-xl border-forest-50 focus:border-forest-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest mb-1.5">Subjek</label>
                  <Input
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Topik pesan"
                    className="rounded-xl border-forest-50 focus:border-forest-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest mb-1.5">Pesan *</label>
                  <Textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tulis pesan kamu di sini..."
                    className="rounded-xl border-forest-50 focus:border-forest-300 min-h-[150px]"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-forest hover:bg-forest-light text-white rounded-xl py-6 font-semibold transition-all duration-300"
                >
                  {sending ? 'Mengirim...' : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Kirim Pesan
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Map placeholder / CTA */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden shadow-lg h-[300px] bg-forest-50 relative">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop"
                  alt="Map Area"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-forest/30 flex items-center justify-center">
                  <div className="bg-white rounded-2xl p-6 text-center shadow-xl max-w-xs">
                    <MapPin className="h-8 w-8 text-forest mx-auto mb-3" />
                    <h3 className="font-bold text-forest text-lg">HikeRent Store</h3>
                    <p className="text-sm text-muted-foreground"> Ds. Kemadu Lor, Kutoarjo, Purworejo</p>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-forest rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-3">Butuh Jawaban Cepat?</h3>
                <p className="text-forest-200 text-sm mb-6">
                  Chat langsung dengan tim kami via WhatsApp untuk respon tercepat.
                </p>
                <a
                  href="https://wa.me/6281228638440"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-earth hover:bg-earth-dark text-white rounded-full font-semibold transition-all duration-300"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
