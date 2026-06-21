'use client'

import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useNavigationStore } from '@/store/navigation'

export default function BackButton() {
  const { currentPage, goBack, previousPage } = useNavigationStore()

  if (currentPage === 'home' || !previousPage) return null

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      onClick={goBack}
      className="fixed top-20 md:top-24 left-4 z-40 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full shadow-md hover:shadow-lg flex items-center justify-center text-forest hover:bg-white transition-all duration-300 border border-forest-50"
    >
      <ArrowLeft className="h-5 w-5" />
    </motion.button>
  )
}
