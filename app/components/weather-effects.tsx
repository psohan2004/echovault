
'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Particle {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  speed: number
  drift: number
}

export function WeatherEffects() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    // Set initial window size
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    })

    // Handle window resize
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    // Generate initial particles
    const generateParticles = () => {
      const newParticles: Particle[] = []
      const particleCount = Math.min(50, Math.floor(windowSize.width / 30)) // Responsive particle count
      
      for (let i = 0; i < particleCount; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * windowSize.width,
          y: Math.random() * windowSize.height,
          size: Math.random() * 3 + 1, // 1-4px
          opacity: Math.random() * 0.3 + 0.1, // 0.1-0.4 opacity
          speed: Math.random() * 0.5 + 0.2, // Slow falling speed
          drift: (Math.random() - 0.5) * 0.3 // Gentle horizontal drift
        })
      }
      
      setParticles(newParticles)
    }

    if (windowSize.width > 0) {
      generateParticles()
    }
  }, [windowSize])

  useEffect(() => {
    // Animate particles
    const animateParticles = () => {
      setParticles(prevParticles => 
        prevParticles.map(particle => ({
          ...particle,
          y: particle.y + particle.speed,
          x: particle.x + particle.drift,
          // Reset particle when it goes off screen
          ...(particle.y > windowSize.height + 10 ? {
            y: -10,
            x: Math.random() * windowSize.width,
            opacity: Math.random() * 0.3 + 0.1
          } : {})
        }))
      )
    }

    const intervalId = setInterval(animateParticles, 50) // 20fps for smooth but performance-friendly animation
    return () => clearInterval(intervalId)
  }, [windowSize.height, windowSize.width])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Atmospheric mist layers */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 3 }}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-500/5 to-transparent"
          style={{
            background: 'radial-gradient(ellipse at center top, rgba(59, 130, 246, 0.03) 0%, transparent 70%)'
          }}
        />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 4, delay: 1 }}
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 30% 80%, rgba(168, 85, 247, 0.02) 0%, transparent 50%)'
          }}
        />
      </div>

      {/* Floating particles */}
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
            boxShadow: `0 0 ${particle.size * 2}px rgba(255, 255, 255, ${particle.opacity * 0.5})`
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Gentle wind streams */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
            style={{
              top: `${20 + i * 25}%`,
              left: '-20%',
              width: '140%',
              transform: `rotate(${-2 + i}deg)`
            }}
            initial={{ x: '-100%', opacity: 0 }}
            animate={{ 
              x: '100%',
              opacity: [0, 0.3, 0.3, 0]
            }}
            transition={{
              duration: 15 + i * 5,
              repeat: Infinity,
              ease: "linear",
              delay: i * 3
            }}
          />
        ))}
      </div>

      {/* Subtle aurora-like glow */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          background: 'radial-gradient(ellipse at 70% 20%, rgba(59, 130, 246, 0.03) 0%, transparent 60%)'
        }}
      />
    </div>
  )
}
