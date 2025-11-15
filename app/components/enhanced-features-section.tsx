
'use client'

import { motion } from 'framer-motion'
import { 
  Upload, 
  Calendar, 
  Share, 
  Shield, 
  Users, 
  Sparkles,
  Clock,
  Heart,
  Eye,
  Zap,
  Star,
  Lock,
  ArrowRight
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { useState } from 'react'
import { colorPalette } from '@/lib/color-palette'

const features = [
  {
    icon: Upload,
    title: 'Multi-Media Upload',
    description: 'Upload photos, videos, audio recordings, and personal notes to create rich, memorable capsules.',
    gradient: `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.shadows} 100%)`,
    bgColor: `${colorPalette.shadows}30`,
    glowColor: colorPalette.accent
  },
  {
    icon: Calendar,
    title: 'Future Scheduling',
    description: 'Set exact dates and times for your capsules to unlock, creating anticipation for special moments.',
    gradient: `linear-gradient(135deg, ${colorPalette.hover} 0%, ${colorPalette.foregroundSoft} 100%)`,
    bgColor: `${colorPalette.hover}25`,
    glowColor: colorPalette.foregroundSoft
  },
  {
    icon: Share,
    title: 'Easy Sharing',
    description: 'Share capsules with loved ones using unique access codes, making memories accessible to those who matter.',
    gradient: `linear-gradient(135deg, ${colorPalette.shadows} 0%, ${colorPalette.hover} 100%)`,
    bgColor: `${colorPalette.shadows}35`,
    glowColor: colorPalette.hover
  },
  {
    icon: Shield,
    title: 'Secure Storage',
    description: 'Your memories are safely encrypted and stored, ensuring they remain private until the unlock date.',
    gradient: `linear-gradient(135deg, ${colorPalette.hover} 0%, ${colorPalette.foregroundSoft} 100%)`,
    bgColor: `${colorPalette.hover}28`,
    glowColor: colorPalette.foregroundSoft
  },
  {
    icon: Users,
    title: 'Collaborative Capsules',
    description: 'Invite friends and family to contribute to shared capsules, creating collective memories.',
    gradient: `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.hover} 100%)`,
    bgColor: `${colorPalette.accent}40`,
    glowColor: colorPalette.hover
  },
  {
    icon: Sparkles,
    title: 'Themed Experiences',
    description: 'Choose from multiple themes like birthdays, anniversaries, and achievements for personalized experiences.',
    gradient: `linear-gradient(135deg, ${colorPalette.hover} 0%, ${colorPalette.foregroundSoft} 100%)`,
    bgColor: `${colorPalette.hover}32`,
    glowColor: colorPalette.foregroundSoft
  }
]

export function EnhancedFeaturesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-32 relative overflow-hidden" style={{ background: colorPalette.background }}>
      {/* Simplified Background */}
      <div className="absolute inset-0" style={{
        background: `linear-gradient(135deg, ${colorPalette.background} 0%, ${colorPalette.accent}15 50%, ${colorPalette.background} 100%)`
      }} />
      
      {/* Subtle Animated Background Elements */}
      <motion.div
        className="absolute top-20 left-20 w-64 h-64 rounded-full blur-3xl"
        style={{ background: `${colorPalette.hover}08` }}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-72 h-72 rounded-full blur-3xl"
        style={{ background: `${colorPalette.foregroundSoft}06` }}
        animate={{
          x: [0, -60, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            style={{
              background: `linear-gradient(135deg, ${colorPalette.foreground} 0%, ${colorPalette.foregroundSoft} 50%, ${colorPalette.hover} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Powerful Features for{' '}
            <span className="block mt-2 bg-gradient-to-r bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.hover} 100%)`
              }}
            >
              Perfect Memories
            </span>
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed"
            style={{ color: colorPalette.foregroundSoft }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Everything you need to create, share, and unlock meaningful digital time capsules 
            that preserve your most precious moments.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ 
                scale: 1.02,
                y: -5
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group h-full"
            >
              <Card
                className="h-full transition-all duration-300 hover:shadow-xl border-0 overflow-hidden relative backdrop-blur-xl border border-white/10"
                style={{
                  background: feature.bgColor,
                  boxShadow: hoveredIndex === index 
                    ? `0 20px 40px -10px ${feature.glowColor}25, 0 0 0 1px ${feature.glowColor}15`
                    : `0 10px 20px -5px ${colorPalette.background}50`,
                }}
              >
                {/* Subtle Glow Effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at center, ${feature.glowColor}10 0%, transparent 70%)`,
                    filter: 'blur(15px)',
                  }}
                />

                <CardContent className="p-8 h-full flex flex-col relative z-10">
                  {/* Simplified Icon */}
                  <motion.div
                    className="mb-8"
                    whileHover={{ scale: 1.05, rotateY: 15 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div
                      className="inline-flex items-center justify-center w-20 h-20 rounded-2xl shadow-xl relative overflow-hidden"
                      style={{
                        background: feature.gradient,
                        boxShadow: `0 15px 30px -10px ${feature.glowColor}30`,
                      }}
                    >
                      {/* Subtle Icon Background Animation */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: `linear-gradient(135deg, ${colorPalette.foreground}10 0%, transparent 100%)`
                        }}
                      />
                      <feature.icon className="h-10 w-10 text-white relative z-10" />
                    </div>
                  </motion.div>
                  
                  {/* Content */}
                  <div className="flex-1 space-y-4">
                    <h3 className="text-2xl font-bold transition-colors duration-300" 
                        style={{ 
                          color: hoveredIndex === index ? colorPalette.foregroundSoft : colorPalette.foreground 
                        }}>
                      {feature.title}
                    </h3>
                    
                    <p className="leading-relaxed text-lg" style={{ color: colorPalette.foregroundSoft }}>
                      {feature.description}
                    </p>
                  </div>

                  {/* Subtle Hover Indicator */}
                  <motion.div
                    className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-6"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                    style={{ color: colorPalette.hover }}
                  >
                    <span className="text-sm font-medium">Learn more</span>
                    <motion.div
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
