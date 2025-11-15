
'use client'

import { motion } from 'framer-motion'
import { CapsuleTheme } from '@/lib/types'
import { themeConfigs } from '@/lib/theme-config'
import { Unlock, Sparkles, Star } from 'lucide-react'
import { useEffect } from 'react'
import confetti from 'canvas-confetti'

interface UnlockAnimationProps {
  theme: CapsuleTheme
  onComplete: () => void
}

export function UnlockAnimation({ theme, onComplete }: UnlockAnimationProps) {
  const themeConfig = themeConfigs[theme]

  useEffect(() => {
    const themeColor = themeConfig.colors.primary

    // Initial confetti burst
    const initialConfetti = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: [themeColor, themeConfig.colors.secondary, themeConfig.colors.accent]
      })
    }, 500)

    // Second confetti burst from the sides
    const sideConfetti = setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: [themeColor, themeConfig.colors.secondary, themeConfig.colors.accent]
      })
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: [themeColor, themeConfig.colors.secondary, themeConfig.colors.accent]
      })
    }, 1200)

    // Final celebration burst
    const finalConfetti = setTimeout(() => {
      confetti({
        particleCount: 200,
        spread: 120,
        origin: { y: 0.5 },
        colors: [themeColor, themeConfig.colors.secondary, themeConfig.colors.accent],
        shapes: ['star', 'circle']
      })
    }, 1800)

    // Golden confetti shower
    const goldenShower = setTimeout(() => {
      const duration = 1000
      const animationEnd = Date.now() + duration
      const defaults = { 
        startVelocity: 30, 
        spread: 360, 
        ticks: 60, 
        zIndex: 0,
        colors: ['#FFD700', '#FFA500', '#FF6347', themeColor]
      }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          clearInterval(interval)
          return
        }

        const particleCount = 50 * (timeLeft / duration)
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        })
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        })
      }, 250)
    }, 2000)

    const timer = setTimeout(() => {
      onComplete()
    }, 3000)

    return () => {
      clearTimeout(timer)
      clearTimeout(initialConfetti)
      clearTimeout(sideConfetti)
      clearTimeout(finalConfetti)
      clearTimeout(goldenShower)
    }
  }, [onComplete, themeConfig])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <div className="text-center space-y-8">
        {/* Main Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          className="relative"
        >
          {/* Outer Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-32 h-32 border-4 border-primary/30 rounded-full"
          />
          
          {/* Inner Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 w-28 h-28 border-2 border-primary/50 rounded-full"
          />
          
          {/* Center Icon */}
          <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              <Unlock className="h-16 w-16 text-white" />
            </motion.div>
          </div>
          
          {/* Sparkles */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-primary"
              initial={{ 
                x: 0, 
                y: 0, 
                scale: 0, 
                opacity: 0 
              }}
              animate={{ 
                x: Math.cos(i * 45 * Math.PI / 180) * 100,
                y: Math.sin(i * 45 * Math.PI / 180) * 100,
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 1.5,
                delay: 0.8 + i * 0.1,
                repeat: Infinity,
                repeatDelay: 1
              }}
              style={{ 
                left: '50%', 
                top: '50%',
                transform: 'translate(-50%, -50%)'
              }}
            >
              <Sparkles className="h-6 w-6" />
            </motion.div>
          ))}
        </motion.div>

        {/* Text Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="space-y-4"
        >
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
            className="text-4xl md:text-6xl font-bold text-white"
          >
            🎉 It's Time! 🎉
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-xl text-white/80"
          >
            Your time capsule is now unlocked!
          </motion.p>
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.8 }}
            className="flex items-center justify-center space-x-2 text-white/60"
          >
            <span className="text-2xl">{themeConfig.icon}</span>
            <span className="text-lg">{themeConfig.name}</span>
          </motion.div>
        </motion.div>

        {/* Particle Effect */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: window.innerHeight,
                scale: 0
              }}
              animate={{ 
                y: -100,
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                delay: Math.random() * 2,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
