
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
  Eye
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Upload,
    title: 'Multi-Media Upload',
    description: 'Upload photos, videos, audio recordings, and personal notes to create rich, memorable capsules.',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'rgba(59, 130, 246, 0.1)',
    iconColor: '#3b82f6'
  },
  {
    icon: Calendar,
    title: 'Future Scheduling',
    description: 'Set exact dates and times for your capsules to unlock, creating anticipation for special moments.',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'rgba(147, 51, 234, 0.1)',
    iconColor: '#9333ea'
  },
  {
    icon: Share,
    title: 'Easy Sharing',
    description: 'Share capsules with loved ones using unique access codes, making memories accessible to those who matter.',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'rgba(34, 197, 94, 0.1)',
    iconColor: '#22c55e'
  },
  {
    icon: Shield,
    title: 'Secure Storage',
    description: 'Your memories are safely encrypted and stored, ensuring they remain private until the unlock date.',
    color: 'from-orange-500 to-red-500',
    bgColor: 'rgba(249, 115, 22, 0.1)',
    iconColor: '#f97316'
  },
  {
    icon: Users,
    title: 'Collaborative Capsules',
    description: 'Invite friends and family to contribute to shared capsules, creating collective memories.',
    color: 'from-teal-500 to-blue-500',
    bgColor: 'rgba(20, 184, 166, 0.1)',
    iconColor: '#14b8a6'
  },
  {
    icon: Sparkles,
    title: 'Themed Experiences',
    description: 'Choose from multiple themes like birthdays, anniversaries, and achievements for personalized experiences.',
    color: 'from-indigo-500 to-purple-500',
    bgColor: 'rgba(99, 102, 241, 0.1)',
    iconColor: '#6366f1'
  },
  {
    icon: Clock,
    title: 'Countdown Timer',
    description: 'Watch the excitement build with animated countdown timers showing time until unlock.',
    color: 'from-yellow-500 to-orange-500',
    bgColor: 'rgba(234, 179, 8, 0.1)',
    iconColor: '#eab308'
  },
  {
    icon: Eye,
    title: 'Preview Mode',
    description: 'Get a sneak peek with blurred previews 5 days before unlock, building anticipation.',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'rgba(236, 72, 153, 0.1)',
    iconColor: '#ec4899'
  },
  {
    icon: Heart,
    title: 'Reactions & Comments',
    description: 'Express emotions and share thoughts with reactions and comments after capsules unlock.',
    color: 'from-red-500 to-pink-500',
    bgColor: 'rgba(239, 68, 68, 0.1)',
    iconColor: '#ef4444'
  }
]

export function FeaturesSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Simple background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-background" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Powerful Features for{' '}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Perfect Memories
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to create, share, and unlock meaningful digital time capsules 
            that preserve your most precious moments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              className="group"
            >
              <Card
                className="h-full transition-all duration-300 hover:shadow-lg hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${feature.bgColor}, transparent)`,
                }}
              >
                <div className="relative p-8 h-full">
                  {/* Icon */}
                  <div className="mb-6">
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} relative`}
                      style={{
                        boxShadow: `0 10px 30px ${feature.iconColor}40`,
                      }}
                    >
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
