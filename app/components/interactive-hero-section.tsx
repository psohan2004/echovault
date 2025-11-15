
'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Clock, Heart, Star, Sparkles, Download, Zap } from 'lucide-react'
import Link from 'next/link'
import { colorPalette } from '@/lib/color-palette'

// Animated Counter Component
function AnimatedCounter({ value, duration = 2000, delay = 0 }: { value: string; duration?: number; delay?: number }) {
  const [count, setCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const numericValue = parseInt(value.replace(/\D/g, ''))
  const suffix = value.replace(/\d/g, '')

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(true)
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3)
        setCount(Math.floor(easeOut * numericValue))
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }, delay)

    return () => clearTimeout(timer)
  }, [numericValue, duration, delay])

  return (
    <span className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

// Interactive 3D Button Component
function Interactive3DButton({ 
  children, 
  href, 
  variant = 'primary',
  className = '',
  ...props 
}: { 
  children: React.ReactNode
  href: string
  variant?: 'primary' | 'secondary'
  className?: string
}) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const buttonRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height
    setMousePosition({ x, y })
  }

  const baseButtonClasses = variant === 'primary' 
    ? "group relative overflow-hidden text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300"
    : "group relative overflow-hidden backdrop-blur-sm text-white px-8 py-6 text-lg font-semibold rounded-xl border border-white/20 hover:border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300"

  return (
    <Link href={href}>
      <motion.div
        ref={buttonRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ 
          scale: 1.05,
          rotateX: mousePosition.y * 10,
          rotateY: mousePosition.x * 10,
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
        style={{ 
          transformStyle: 'preserve-3d',
        }}
        className="inline-block perspective-1000"
      >
        <Button
          size="lg"
          className={`${baseButtonClasses} ${className} transform-gpu`}
          style={{
            background: variant === 'primary' 
              ? `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.shadows} 100%)`
              : `linear-gradient(135deg, ${colorPalette.hover}80 0%, ${colorPalette.foregroundSoft}60 100%)`,
            boxShadow: isHovered 
              ? `0 20px 40px -10px ${variant === 'primary' ? colorPalette.accent : colorPalette.hover}60, 0 0 0 1px ${variant === 'primary' ? colorPalette.accent : colorPalette.hover}40`
              : `0 10px 20px -5px ${variant === 'primary' ? colorPalette.accent : colorPalette.hover}40`,
          }}
        >
          {/* Simplified Glow Effect */}
          <motion.div
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: variant === 'primary' 
                ? `radial-gradient(circle at center, ${colorPalette.foregroundSoft}30 0%, transparent 70%)`
                : `radial-gradient(circle at center, ${colorPalette.foreground}20 0%, transparent 70%)`,
              filter: 'blur(10px)',
            }}
          />
          
          {/* Subtle Ripple Effect */}
          <motion.div
            className="absolute inset-0 rounded-xl"
            initial={{ scale: 0, opacity: 0 }}
            whileTap={{ scale: 1.1, opacity: 0.2 }}
            transition={{ duration: 0.4 }}
            style={{
              background: `radial-gradient(circle, ${colorPalette.foreground}40 0%, transparent 70%)`,
            }}
          />
          
          {/* Button Content */}
          <span className="relative z-10 flex items-center space-x-2">
            {children}
          </span>
        </Button>
      </motion.div>
    </Link>
  )
}

// Simplified Floating Particle Component
function FloatingParticle({ delay = 0, duration = 25 }: { delay?: number; duration?: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full"
      style={{
        background: `linear-gradient(135deg, ${colorPalette.hover}60 0%, ${colorPalette.foregroundSoft}40 100%)`
      }}
      initial={{ 
        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
        y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 100,
        opacity: 0
      }}
      animate={{
        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
        y: -100,
        opacity: [0, 0.6, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  )
}

// Enhanced Interactive Hero Section
export function InteractiveHeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isInView, setIsInView] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    
    setMousePosition({ x: x - 0.5, y: y - 0.5 })
    mouseX.set(x - 0.5)
    mouseY.set(y - 0.5)
  }

  // Parallax transforms
  const transform1 = useTransform(mouseX, [-0.5, 0.5], [-20, 20])
  const transform2 = useTransform(mouseY, [-0.5, 0.5], [-20, 20])

  const stats = [
    { 
      icon: Clock, 
      value: '1000+', 
      label: 'Capsules Created', 
      color: colorPalette.foregroundSoft,
      bgColor: `${colorPalette.shadows}40`,
      glowColor: colorPalette.accent
    },
    { 
      icon: Heart, 
      value: '500+', 
      label: 'Happy Memories', 
      color: colorPalette.foregroundSoft,
      bgColor: `${colorPalette.hover}30`,
      glowColor: colorPalette.foregroundSoft
    },
    { 
      icon: Star, 
      value: '100+', 
      label: 'Unlocked Today', 
      color: colorPalette.foregroundSoft,
      bgColor: `${colorPalette.accent}50`,
      glowColor: colorPalette.hover
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    )
    
    if (containerRef.current) {
      observer.observe(containerRef.current)
    }
    
    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Reduced Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <FloatingParticle key={i} delay={i * 0.8} duration={20 + Math.random() * 8} />
      ))}

      {/* Simplified Interactive Background Elements */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 70%, ${colorPalette.hover}08 0%, transparent 50%)`,
          transform: useTransform(mouseX, [-0.5, 0.5], ['translateX(-8px)', 'translateX(8px)']),
        }}
      />
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 70% 30%, ${colorPalette.foregroundSoft}06 0%, transparent 50%)`,
          transform: useTransform(mouseY, [-0.5, 0.5], ['translateY(-8px)', 'translateY(8px)']),
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-12"
        >
          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center space-x-3 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 shadow-xl"
            style={{
              background: `linear-gradient(135deg, ${colorPalette.shadows}40 0%, ${colorPalette.hover}20 100%)`
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="h-5 w-5" style={{ color: colorPalette.foregroundSoft }} />
            </motion.div>
            <span className="text-base font-medium bg-gradient-to-r bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(135deg, ${colorPalette.foreground} 0%, ${colorPalette.foregroundSoft} 100%)`
              }}
            >
              Preserve Your Precious Memories
            </span>
          </motion.div>

          {/* Main Heading with Elegant Typography */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight">
              <span className="block mb-4" style={{ color: colorPalette.foreground }}>Create Digital</span>
              <motion.span 
                className="block bg-gradient-to-r bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.hover} 50%, ${colorPalette.foreground} 100%)`,
                  backgroundSize: '200% 200%',
                }}
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Time Capsules
              </motion.span>
            </h1>
          </motion.div>

          {/* Enhanced Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl lg:text-3xl max-w-4xl mx-auto leading-relaxed font-light"
            style={{ color: colorPalette.foregroundSoft }}
          >
            Store your memories, messages, and moments to be unlocked in the future. 
            <br className="hidden md:block" />
            <span style={{ color: colorPalette.hover }}>Share special occasions with loved ones and celebrate life's milestones.</span>
          </motion.p>

          {/* Interactive Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-8 justify-center items-center"
          >
            <Interactive3DButton href="/auth/register" variant="primary">
              <span>Create Your First Capsule</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Interactive3DButton>
            
            <Interactive3DButton href="/access" variant="secondary">
              <Clock className="h-5 w-5" />
              <span>Access a Capsule</span>
            </Interactive3DButton>
          </motion.div>

          {/* Interactive Animated Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ delay: 1.2 + index * 0.15, duration: 0.6 }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  z: 50
                }}
                className="group relative"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Elegant Glassmorphism Card */}
                <div 
                  className="relative p-8 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl transform-gpu transition-all duration-500 group-hover:shadow-2xl"
                  style={{
                    background: stat.bgColor,
                    boxShadow: `0 20px 40px -10px ${stat.glowColor}30, 0 0 0 1px ${stat.glowColor}20`,
                  }}
                >
                  {/* Simplified Glow Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at center, ${stat.glowColor}15 0%, transparent 70%)`,
                      filter: 'blur(15px)',
                    }}
                  />
                  
                  {/* Icon */}
                  <motion.div
                    className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-xl backdrop-blur-sm"
                    style={{
                      background: `linear-gradient(135deg, ${colorPalette.hover}40 0%, ${colorPalette.foregroundSoft}20 100%)`
                    }}
                    whileHover={{ rotateY: 180, scale: 1.05 }}
                    transition={{ duration: 0.8 }}
                  >
                    <stat.icon className="h-8 w-8" style={{ color: stat.color }} />
                  </motion.div>
                  
                  {/* Animated Counter */}
                  <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color: colorPalette.foreground }}>
                    {isInView && <AnimatedCounter value={stat.value} delay={1400 + index * 200} />}
                  </div>
                  
                  <p className="text-lg font-medium" style={{ color: colorPalette.foregroundSoft }}>
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Floating Call-to-Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="mt-16 text-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center space-x-2 transition-colors cursor-pointer hover:text-opacity-80"
              style={{ 
                color: colorPalette.hover
              }}
            >
              <span className="text-sm font-medium">Scroll to explore more</span>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight className="h-4 w-4 rotate-90" />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
