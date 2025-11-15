
'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Clock, Heart, Star, Sparkles, Zap } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { colorPalette } from '@/lib/color-palette'

export function EnhancedCTASection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setMousePosition({ x: x - 0.5, y: y - 0.5 })
  }

  return (
    <section 
      className="py-32 relative overflow-hidden"
      style={{ background: colorPalette.background }}
      onMouseMove={handleMouseMove}
    >
      {/* Simplified Background */}
      <div className="absolute inset-0" style={{
        background: `linear-gradient(135deg, ${colorPalette.background} 0%, ${colorPalette.accent}08 50%, ${colorPalette.background} 100%)`
      }} />
      
      {/* Subtle Dynamic Background Elements */}
      <motion.div
        className="absolute top-20 left-20 w-80 h-80 rounded-full blur-3xl"
        style={{ background: `${colorPalette.hover}06` }}
        animate={{
          x: mousePosition.x * 30,
          y: mousePosition.y * 30,
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-64 h-64 rounded-full blur-3xl"
        style={{ background: `${colorPalette.foregroundSoft}04` }}
        animate={{
          x: mousePosition.x * -20,
          y: mousePosition.y * -20,
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl"
        style={{ background: `${colorPalette.shadows}05` }}
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Reduced Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `linear-gradient(135deg, ${colorPalette.hover}60 0%, ${colorPalette.foregroundSoft}40 100%)`
          }}
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut"
          }}
        />
      ))}

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Elegant Icon Cluster */}
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", stiffness: 150, damping: 20 }}
            className="flex justify-center space-x-6 mb-12"
          >
            {[
              { icon: Clock, gradient: `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.shadows} 100%)`, delay: 0 },
              { icon: Heart, gradient: `linear-gradient(135deg, ${colorPalette.hover} 0%, ${colorPalette.foregroundSoft} 100%)`, delay: 0.1 },
              { icon: Star, gradient: `linear-gradient(135deg, ${colorPalette.shadows} 0%, ${colorPalette.hover} 100%)`, delay: 0.2 },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + item.delay, duration: 0.6 }}
                whileHover={{ 
                  scale: 1.15, 
                  rotate: 180,
                  y: -8
                }}
                className="rounded-full p-6 shadow-xl backdrop-blur-xl border border-white/20"
                style={{ background: item.gradient }}
              >
                <item.icon className="h-8 w-8 text-white" />
              </motion.div>
            ))}
          </motion.div>

          {/* Enhanced Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="block mb-2" style={{ color: colorPalette.foreground }}>Ready to Create Your</span>
              <motion.span 
                className="block bg-gradient-to-r bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.hover} 50%, ${colorPalette.foreground} 100%)`,
                  backgroundSize: '200% 200%'
                }}
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Digital Time Capsule?
              </motion.span>
            </h2>
          </motion.div>

          {/* Enhanced Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed"
            style={{ color: colorPalette.foregroundSoft }}
          >
            Start preserving your precious memories today. Create meaningful connections 
            with your future self and loved ones through the magic of time.
          </motion.p>

          {/* Enhanced CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-8 justify-center items-center"
          >
            <Link href="/auth/register">
              <motion.div
                whileHover={{ 
                  scale: 1.03,
                  y: -2
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden text-white px-10 py-7 text-xl font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-0"
                  style={{
                    background: `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.shadows} 100%)`,
                    boxShadow: `0 20px 40px -10px ${colorPalette.accent}40, 0 0 0 1px ${colorPalette.accent}20`,
                  }}
                >
                  {/* Subtle Glow */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at center, ${colorPalette.foregroundSoft}20 0%, transparent 70%)`,
                      filter: 'blur(15px)'
                    }}
                  />
                  
                  {/* Gentle Ripple Effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${colorPalette.foreground}10 0%, transparent 100%)`,
                    }}
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  
                  <span className="relative z-10 flex items-center space-x-3">
                    <Sparkles className="h-6 w-6 group-hover:rotate-180 transition-transform duration-500" />
                    <span>Get Started Free</span>
                    <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </Button>
              </motion.div>
            </Link>
            
            <Link href="/access">
              <motion.div
                whileHover={{ 
                  scale: 1.03,
                  y: -2
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="group relative overflow-hidden backdrop-blur-xl text-white px-10 py-7 text-xl font-bold rounded-2xl border-2 shadow-xl hover:shadow-2xl transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${colorPalette.hover}80 0%, ${colorPalette.foregroundSoft}60 100%)`,
                    borderColor: `${colorPalette.foregroundSoft}60`,
                    boxShadow: `0 20px 40px -10px ${colorPalette.hover}30, 0 0 0 1px ${colorPalette.hover}20`,
                  }}
                >
                  {/* Subtle Border Animation */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(45deg, transparent 30%, ${colorPalette.foreground}15 50%, transparent 70%)`,
                    }}
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  
                  <span className="relative z-10 flex items-center space-x-3">
                    <Clock className="h-6 w-6 group-hover:rotate-45 transition-transform duration-300" />
                    <span>Access Existing Capsule</span>
                  </span>
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Enhanced Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-wrap justify-center items-center gap-8 text-base mt-16"
          >
            {[
              { color: colorPalette.hover, text: '100% Free Forever' },
              { color: colorPalette.foregroundSoft, text: 'Secure & Private' },
              { color: colorPalette.shadows, text: 'No Ads, No Tracking' },
            ].map((badge, index) => (
              <motion.div
                key={badge.text}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -3 }}
                className="flex items-center space-x-3 backdrop-blur-xl rounded-full px-6 py-3 border border-white/10"
                style={{
                  background: `linear-gradient(135deg, ${colorPalette.shadows}20 0%, ${colorPalette.hover}10 100%)`,
                  color: colorPalette.foregroundSoft
                }}
              >
                <motion.div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: badge.color }}
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <span className="font-medium">{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
