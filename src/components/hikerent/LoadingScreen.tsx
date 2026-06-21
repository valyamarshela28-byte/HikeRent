'use client'

import { motion } from 'framer-motion'
import { Mountain } from 'lucide-react'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-4"
      >
        {/* Logo animation */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-16 h-16 bg-forest rounded-2xl flex items-center justify-center shadow-lg shadow-forest/20"
        >
          <Mountain className="h-9 w-9 text-white" />
        </motion.div>

        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold text-forest">
            Hike<span className="text-earth">Rent</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Loading your adventure...</p>
        </motion.div>

        {/* Loading bar */}
        <motion.div className="w-48 h-1 bg-tan rounded-full overflow-hidden mt-2">
          <motion.div
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1/2 h-full bg-forest rounded-full"
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
