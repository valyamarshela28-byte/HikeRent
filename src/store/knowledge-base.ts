export interface KnowledgeBase {
  id: string
  keywords: string[]
  response: string
  category: 'harga' | 'booking' | 'produk' | 'lokasi' | 'waktu' | 'pembayaran' | 'kebijakan' | 'tips' | 'umum' | 'promosi' | 'pengiriman' | 'perawatan'
}

export const knowledgeBase: KnowledgeBase[] = [
  // === HARGA ===
  {
    id: 'harga-tenda',
    keywords: ['harga', 'biaya', 'tarif', 'sewa', 'tenda', 'berapa'],
    response: 'Harga sewa peralatan kami bervariasi:\n\n🏕️ Tenda: Rp50.000 - Rp100.000/hari\n🎒 Carrier: Rp45.000/hari\n👢 Sepatu: Rp35.000/hari\n🥾 Sleeping Bag: Rp45.000/hari\n🔦 Headlamp: Rp15.000/hari\n🪢 Rope: Rp65.000/hari\n\nSemua harga sudah termasuk perawatan. Bisa nego untuk sewa mingguan!',
    category: 'harga',
  },
  {
    id: 'harga-murah',
    keywords: ['murah', 'promo', 'diskon', 'hemat', 'cashback', 'deal'],
    response: 'Kami punya beberapa promo seru loh! 🎉\n\n🔥 Sewa 3+ hari: diskon 10%\n🔥 Sewa 7+ hari: diskon 20%\n🔥 Paket hemat (tenda + carrier + sleeping bag): Rp150.000/hari (hemat Rp35.000!)\n\nCek Instagram @hikerent untuk promo terbaru setiap bulan!',
    category: 'promosi',
  },
  {
    id: 'deposit',
    keywords: ['deposit', 'jaminan', 'dp', 'uang jaminan', 'dp berapa'],
    response: 'Iya, kami meminta deposit/jaminan sebagai berikut:\n\n💳 Deposit wajib: 50% dari total biaya sewa\n💳 Pembayaran sisa saat pengambilan gear\n💳 Deposit akan dikembalikan jika gear dikembalikan dalam kondisi baik\n\nPembayaran bisa via transfer bank, e-wallet, atau cash ya!',
    category: 'pembayaran',
  },

  // === BOOKING ===
  {
    id: 'cara-booking',
    keywords: ['booking', 'pesan', 'order', 'cara', 'proses', 'sewa', 'rental'],
    response: 'Cara booking super gampang! 📋\n\n1️⃣ Pilih gear yang mau disewa di katalog\n2️⃣ Klik tombol "Sewa Sekarang"\n3️⃣ Isi form pemesanan (nama, tgl, alamat)\n4️⃣ Konfirmasi booking\n5️⃣ Tim kami hubungi via WhatsApp untuk konfirmasi\n\nTotal butuh waktu kurang dari 3 menit!',
    category: 'booking',
  },
  {
    id: 'batalkan-booking',
    keywords: ['batal', 'cancel', 'refund', 'kembali', 'gagal'],
    response: 'Kebijakan pembatalan booking:\n\n✅ Batalkan H-3: refund 100%\n✅ Batalkan H-1: refund 50%\n❌ Batalkan di hari-H: tidak ada refund\n\nHubungi kami via WhatsApp untuk proses pembatalan.',
    category: 'kebijakan',
  },
  {
    id: 'minimum-sewa',
    keywords: ['minimal', 'minimum', 'sewa berapa lama', '1 hari', 'sehari'],
    response: 'Sewa minimum adalah 1 hari ya! Tapi kalau sewa lebih lama, harganya jadi makin murah:\n\n📅 1 hari: harga normal\n📅 3+ hari: diskon 10%\n📅 7+ hari: diskon 20%\n📅 30+ hari: hubungi kami untuk harga spesial\n\nKami fleksibel, jadi tanyakan saja!',
    category: 'booking',
  },

  // === PRODUK ===
  {
    id: 'produk-tenda',
    keywords: ['tenda', 'dome', 'camping', 'shelter', 'flysheet'],
    response: 'Kami punya beberapa tipe tenda:\n\n⛺ Ultralight 2P - Rp65.000/hari\nBerat 1.8kg, waterproof 3000mm, cocok untuk 2 orang\n\n⛺ Family 4P - Rp85.000/hari\nBerat 3.5kg, waterproof 5000mm, muat 4 orang\n\nSemua tenda sudah termasuk tiang, pasak, dan flysheet ya!',
    category: 'produk',
  },
  {
    id: 'produk-carrier',
    keywords: ['carrier', 'tas', 'ransel', 'backpack', 'tas gunung'],
    response: 'Carrier yang tersedia:\n\n🎒 Carrier 60L Pro - Rp45.000/hari\nKapasitas 60L, berat 1.6kg, suspensi ergonomis, rain cover included\n\nCocok untuk pendakian 2-4 hari. Tersedia ukuran S, M, L.',
    category: 'produk',
  },
  {
    id: 'produk-sepatu',
    keywords: ['sepatu', 'boots', 'footwear', 'alas kaki'],
    response: 'Sepatu gunung yang tersedia:\n\n👢 Trail Pro - Rp35.000/hari\nWaterproof Gore-Tex, sol Vibram, tersedia size 39-46\n\nKami sarankan coba dulu di store sebelum sewa untuk memastikan ukuran pas!',
    category: 'produk',
  },
  {
    id: 'produk-sleeping-bag',
    keywords: ['sleeping bag', 'selimut', 'kantung tidur', 'sleeping'],
    response: 'Sleeping bag yang kami sediakan:\n\n🥾- Rp45.000/hari\nBerat 1.2kg, synthetic isofill, cocok hingga 3000mdpl\n\n🥾 Extreme -15°C - Rp65.000/hari\nBerat 1.8kg, down fill, cocok untuk gunung tinggi\n\nSemua sudah dicuci dan di-sanitize setelah pemakaian!',
    category: 'produk',
  },
  {
    id: 'produk-lain',
    keywords: ['headlamp', 'senter', 'matras', 'stove', 'kompor', 'trekking pole', 'cookset', 'perlengkapan'],
    response: 'Produk lainnya yang tersedia:\n\n🔦 Headlamp 1000 Lumen - Rp15.000/hari\n🛏️ Matras Ultralight - Rp25.000/hari\n🔥 Cooker Gas Portable - Rp40.000/hari\n🍳 Set Masak Outdoor - Rp50.000/hari\n🥾 Trekking Pole Carbon - Rp20.000/hari\n\nPaket hemat juga tersedia! Tanya saya untuk detailnya.',
    category: 'produk',
  },
  {
    id: 'paket',
    keywords: ['paket', 'bundle', 'set', 'komplit', 'lengkap'],
    response: 'Paket hemat kami:\n\n🎒 Paket Pendakian 2D1N - Rp150.000/hari\nIsi: Tenda 2P + Carrier 60L + Sleeping Bag\n\n🎒 Paket Pendakian 3D2N - Rp180.000/hari\nIsi: Tenda + Carrier + Sleeping Bag + Matras + Headlamp + Cooker\n\n🎒 Paket Climbing - Rp250.000/hari\nIsi: Harness + Helm + Rope + Carabiner\n\nHemat sampai 35% dibanding sewa satuan!',
    category: 'promosi',
  },

  // === LOKASI ===
  {
    id: 'lokasi',
    keywords: ['lokasi', 'alamat', 'dimana', 'tempat', 'store', 'toko'],
    response: 'Lokasi store kami:\n\n📍 HikeRent Store\n Kemadu Lor, Kec. Kutoarjo\nPurworejo, Jawa Tengah 54212\n\n🗺️ Google Maps: search "HikeRent Malang"\n🅿️ Area parkir tersedia untuk mobil & motor\n\nBuka dari Senin-Sabtu 08:00-20:00!',
    category: 'lokasi',
  },

  // === WAKTU ===
  {
    id: 'jam-operasional',
    keywords: ['jam', 'buka', 'tutup', 'operasional', 'waktu', 'hari'],
    response: 'Jam operasional HikeRent:\n\n🕒 Senin - Jumat: 08:00 - 20:00\n🕒 Sabtu: 08:00 - 20:00\n🕒 Minggu: 09:00 - 17:00\n\n🆘 Untuk keadaan darurat, bisa hubungi WhatsApp 24/7!',
    category: 'waktu',
  },
  {
    id: 'kapan-ambil',
    keywords: ['ambil', 'pickup', 'kapan', 'pengambilan'],
    response: 'Pengambilan gear bisa dilakukan:\n\n📋 H-1 atau di hari H sewa\n📋 Maksimal jam 18:00 (agar gear bisa dicek)\n📋 Pengembalian maksimal jam 20:00\n\nLewat dari waktu tersebut akan dikenakan biaya tambahan 1 hari ya.',
    category: 'waktu',
  },

  // === PEMBAYARAN ===
  {
    id: 'metode-bayar',
    keywords: ['bayar', 'payment', 'transfer', 'gopay', 'ovo', 'dana', 'ewallet', 'cash', 'metode bayar', 'bayar pakai', 'cara bayar', 'cara pembayaran', 'pembayaran'],
    response: 'Metode pembayaran yang kami terima:\n\n💳 Transfer Bank: BCA, Mandiri, BNI, BRI\n📱 E-Wallet: GoPay, OVO, DANA, ShopeePay\n💵 Cash: di store langsung\n\nUntuk booking online, kami minta DP 50% dulu ya!',
    category: 'pembayaran',
  },

  // === KEBIJAKAN ===
  {
    id: 'rusak',
    keywords: ['rusak', 'hilang', 'patah', 'retak', 'kehilangan', 'garansi'],
    response: 'Kebijakan kerusakan/kehilangan:\n\n🔧 Kerusakan ringan (noda, lecet): tidak dikenakan biaya\n🔧 Kerusakan sedang: biaya perbaikan sesuai kerusakan\n❌ Kerusakan berat/hilang: penggantian sesuai harga pasar\n\nSemua gear dicek bersama saat pengambilan & pengembalian untuk menghindari miskomunikasi.',
    category: 'kebijakan',
  },
  {
    id: 'bersih',
    keywords: ['bersih', 'cuci', 'kotor', 'wangi', 'sanitize'],
    response: 'Soal kebersihan, tenang saja! 🧼\n\n✅ Semua gear dicuci setelah setiap pemakaian\n✅ Sleeping bag di-sanitize dengan anti-bakteri\n✅ Sepatu di-semprot deodorizer\n✅ Tenda dibuka dan diangin-anginkan\n\nKami jamin kebersihan 100% untuk kenyamanan kamu!',
    category: 'perawatan',
  },
  {
    id: 'syarat',
    keywords: ['syarat', 'ketentuan', 'persyaratan', 'ktp', 'identitas', 'aturan'],
    response: 'Syarat menyewa di HikeRent:\n\n📋 Minimal usia 17 tahun\n📋 Menunjukkan KTP/SIM saat pengambilan gear\n📋 Mengisi form pemesanan\n📋 Membayar deposit 50%\n\nUntuk pelanggan repeat (sudah sewa 3x+), proses lebih simpel dan bisa skip KTP!',
    category: 'kebijakan',
  },

  // === TIPS ===
  {
    id: 'tips-pendaki',
    keywords: ['tips pendakian', 'tips hiking', 'tips naik gunung', 'saran pendaki', 'baru pertama', 'pertama kali naik', 'persiapan pendakian', 'persiapan hiking'],
    response: 'Tips untuk pendaki pemula! 🏔️\n\n1. Pilih gear yang ringan tapi tetap aman\n2. Selalu bawa raincoat meski cuaca cerah\n3. Pakai sepatu yang sudah terbiasa (jangan baru!)\n4. Bawa obat-obatan pribadi\n5. Jangan lupa sunscreen & lip balm\n6. Patuhi jam batas waktu pendakian\n7. Sampai puncak bukan tujuan utama, pulang dengan selamat!\n\nButuh rekomendasi gear untuk pendakian pertamamu?',
    category: 'tips',
  },
  {
    id: 'gunung-rekomendasi',
    keywords: ['gunung', 'naik gunung', 'gunung rekomendasi', 'rekomendasi gunung', 'jalur pendakian', 'track pendakian', 'gunung untuk pemula', 'gunung pemula', 'pendaki pemula', 'destinasi', 'wisata gunung'],
    response: 'Rekomendasi gunung untuk berbagai level:\n\n🟢 Pemula:\n• Gunung Bromo (Jawa Timur)\n• Gunung Boko (Jawa Timur)\n• Gunung Ijen (Jawa Timur)\n\n🟡 Menengah:\n• Gunung Semeru (Jawa Timur)\n• Gunung Rinjani (NTB)\n• Gunung Merbabu (Jawa Tengah)\n\n🔴 Expert:\n• Gunung Kerinci (Jambi)\n• Gunung Latimojong (Sulawesi)\n\nMau tahu gear yang cocok untuk gunung tertentu?',
    category: 'tips',
  },

  // === UMUM ===
  {
    id: 'halo',
    keywords: ['halo', 'hai', 'hello', 'hi', 'hey', 'selamat', 'pagi', 'siang', 'sore', 'malam'],
    response: 'Halo, ada yang bisa saya bantu? 😊\n\nKamu bisa tanya soal:\n📋 Daftar harga & promo\n📦 Ketersediaan produk\n📍 Lokasi & pengiriman\n📝 Cara booking\n🏔️ Tips pendakian\n\nAtau langsung ketik pertanyaanmu ya!',
    category: 'umum',
  },
  {
    id: 'terima-kasih',
    keywords: ['terima kasih', 'makasih', 'thanks', 'thx', 'trim', 'suwun'],
    response: 'Sama-sama! 🙏 Senang bisa membantu.\n\nKalau ada pertanyaan lain, jangan ragu tanya ya. Selalu happy hiking! 🏔️\n\nLihat Instagram kami @hikerent untuk info promo terbaru!',
    category: 'umum',
  },
  {
    id: ' tentang-hikerent',
    keywords: ['tentang', 'siapa', 'apa itu', 'hikerent', 'perusahaan'],
    response: 'HikeRent adalah platform rental peralatan hiking terpercaya di Purworejo. 🏔️\n\n📍 Berbasis di Kutoarjo, Purworejo\n🎯 Misi: membuat outdoor bisa diakses semua orang\n🛡️ 100+ unit gear berkualitas\n👥 300+ pelanggan puas\n⭐ Rating 4.8/5\n\nKami percaya setiap orang berhak menikmati alam tanpa khawatir soal biaya peralatan!',
    category: 'umum',
  },
  {
    id: 'owner',
    keywords: ['owner', 'pemilik', 'founder', 'ceo', 'bos'],
    response: 'HikeRent didirikan oleh tim yang sudah passionate tentang outdoor! 🧗\n\nFounder kami adalah mantan guide pendakian yang sudah mendaki 20+ gunung di Indonesia. Frustrasi dengan sulitnya mencari gear berkualitas untuk disewa, ia memutuskan membuat HikeRent.\n\nSekarang tim kami terdiri dari 15 orang yang semuanya pecinta alam! 🌿',
    category: 'umum',
  },
  {
    id: 'sosmed',
    keywords: ['instagram', 'ig', 'tiktok', 'twitter', 'facebook', 'media sosial', 'follow'],
    response: 'Ikuti kami di media sosial:\n\n📸 Instagram: @vlymrshela_\n🐦Di sana kami sering share tips pendakian, review gear, dan promo eksklusif!',
    category: 'umum',
  },
  {
    id: 'rekomendasi-gear',
    keywords: ['rekomendasi gear', 'gear cocok', 'saran gear', 'gear untuk', 'bawa apa', 'perlengkapan yang dibutuhkan', 'siapkan apa', 'daftar perlengkapan'],
    response: 'Tergantung kebutuhan pendakianmu, ini rekomendasinya:\n\n🟢 Pendakian 1 hari:\nTrekking pole + sepatu gunung + headlamp\n\n🟡 Pendakian 2-3 hari:\nTenda + carrier + sleeping bag + matras + cooker\n\n🔴 Climbing:\nHarness + helm + rope + carabiner\n\nMau tanya spesifik untuk gunung atau jalur tertentu?',
    category: 'tips',
  },
  {
    id: 'mau-sewa',
    keywords: ['mau sewa', 'saya mau', 'pengen', 'minat', 'order', 'interested'],
    response: 'Wah, mantap! 🎉 Yuk langsung sewa:\n\n1️⃣ Buka menu "Katalog" di atas\n2️⃣ Pilih gear yang kamu butuhkan\n3️⃣ Klik "Sewa Sekarang"\n4️⃣ Isi data dan konfirmasi!\n\nAtau kalau mau konsultasi dulu, hubungi kami via WhatsApp di 0812-3456-7890. Kami bisa bantu pilihkan gear yang paling cocok! 🏔️',
    category: 'booking',
  },
  {
    id: 'stok',
    keywords: ['stok', 'ready', 'tersedia', 'habis', 'kosong', 'available'],
    response: 'Untuk cek ketersediaan stok real-time:\n\n📋 Di katalog website kami, gear yang tersedia ditandai hijau "Tersedia"\n❌ Yang habis ditandai merah "Tidak tersedia"\n\nKalau gear yang kamu mau lagi habis, bisa join waiting list. Kami akan hubungi begitu gear sudah available!\n\nWA kami untuk cek stok cepat: 0812-3456-7890',
    category: 'produk',
  },
]

export const quickReplies = [
  'Harga sewa gear?',
  'Cara booking?',
  'Lokasi store?',
  'Paket hemat?',
  'Jam operasional?',
  'Gunung untuk pemula?',
]

export function findResponse(input: string): string {
  const lower = input.toLowerCase().trim()

  // Direct match
  for (const item of knowledgeBase) {
    for (const kw of item.keywords) {
      if (lower === kw) {
        return item.response
      }
    }
  }

  // Keyword scoring
  let bestMatch: KnowledgeBase | null = null
  let bestScore = 0

  for (const item of knowledgeBase) {
    let score = 0
    for (const kw of item.keywords) {
      if (lower.includes(kw)) {
        score += kw.length
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestMatch = item
    }
  }

  if (bestMatch && bestScore >= 2) {
    return bestMatch.response
  }

  // Fallback
  const fallbacks = [
    'Hmm, saya belum paham pertanyaannya nih 😅\n\nBisa coba tanya dengan kata kunci seperti: harga, booking, lokasi, paket, atau jam operasional?\n\nAtau hubungi kami via WhatsApp 0812-3456-7890 untuk bantuan langsung! 📱',
    'Maaf, saya belum bisa menjawab pertanyaan itu 😔\n\nCoba tanya tentang:\n📋 Harga & promo\n📦 Produk yang tersedia\n📍 Lokasi & pengiriman\n📝 Cara booking\n\nAtau chat langsung ke WhatsApp kami ya!',
    'Oke, pertanyaan yang menarik! Tapi saya belum punya jawabannya 🤔\n\nSilakan hubungi tim HikeRent di WhatsApp 0812-3456-7890 untuk jawaban yang lebih detail. Terima kasih! 🏔️',
  ]

  return fallbacks[Math.floor(Math.random() * fallbacks.length)]
}
