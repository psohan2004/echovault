
'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Clock, Heart, Star, Sparkles } from 'lucide-react'
import Link from 'next/link'

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    
    setMousePosition({ x: x - 0.5, y: y - 0.5 })
  }

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
      }}
    >
      {/* Dark Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-slate-900/80 to-gray-900/90" />
      <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-primary/5 to-transparent" />
      
      {/* Simple background pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/20 to-purple-500/20 backdrop-blur-sm border border-primary/30 rounded-full px-6 py-3"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="h-5 w-5 text-primary" />
            </motion.div>
            <span className="text-base font-medium text-primary">
              Preserve Your Precious Memories
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white"
          >
            Create Digital{' '}
            <span className="bg-gradient-to-r from-primary via-purple-500 to-teal-500 bg-clip-text text-transparent">
              Time Capsules
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Store your memories, messages, and moments to be unlocked in the future. 
            Share special occasions with loved ones and celebrate life's milestones.
          </motion.p>

          {/* Action Buttons with Simple 3D Effect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link href="/auth/register">
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  rotateY: mousePosition.x * 3,
                  rotateX: -mousePosition.y * 3,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg"
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <span>Create Your First Capsule</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </motion.div>
            </Link>
            
            <Link href="/access">
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  rotateY: mousePosition.x * 2,
                  rotateX: -mousePosition.y * 2,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="group px-8 py-6 text-lg font-semibold rounded-xl border-2 hover:bg-primary/10 hover:border-primary/50 backdrop-blur-sm border-gray-600 text-gray-200 hover:text-primary"
                >
                  <span className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>Access a Capsule</span>
                  </span>
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Simple Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-8 justify-center items-center text-center mt-16"
          >
            {[
              { icon: Clock, value: '1000+', label: 'Capsules Created', color: 'text-primary' },
              { icon: Heart, value: '500+', label: 'Happy Memories', color: 'text-pink-500' },
              { icon: Star, value: '100+', label: 'Unlocked Today', color: 'text-yellow-500' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                className="flex items-center space-x-4 p-6 bg-gradient-to-r from-gray-800/80 to-gray-900/60 backdrop-blur-sm rounded-lg border border-gray-700/50 hover:border-primary/30 transition-colors"
              >
                <div className="bg-primary/10 rounded-full p-3 group-hover:bg-primary/20 transition-colors">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
