
'use client'

import { motion } from 'framer-motion'
import { 
  Upload, 
  Calendar, 
  Lock, 
  Gift,
  ArrowRight
} from 'lucide-react'

const steps = [
  {
    number: 1,
    icon: Upload,
    title: 'Upload Your Memories',
    description: 'Add photos, videos, audio recordings, and personal messages to create your digital time capsule.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    number: 2,
    icon: Calendar,
    title: 'Set Unlock Date',
    description: 'Choose when you want your capsule to unlock - it could be next year, in 5 years, or any special date.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    number: 3,
    icon: Lock,
    title: 'Secure & Wait',
    description: 'Your capsule is securely stored and locked until the unlock date. Watch the countdown timer build excitement.',
    color: 'from-orange-500 to-red-500'
  },
  {
    number: 4,
    icon: Gift,
    title: 'Unlock & Celebrate',
    description: 'When the time comes, your capsule unlocks with celebratory animations and your memories are revealed.',
    color: 'from-green-500 to-emerald-500'
  }
]

export function HowItWorksSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-muted/10 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It{' '}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Creating your digital time capsule is simple and intuitive. 
            Follow these easy steps to preserve your memories for the future.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative text-center"
              >
                {/* Step Number */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                  className={`relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${step.color} text-white font-bold text-lg mb-6 shadow-lg`}
                >
                  {step.number}
                  <step.icon className="absolute inset-0 m-auto h-6 w-6 opacity-20" />
                </motion.div>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-12 top-6">
                    <ArrowRight className="h-8 w-8 text-primary/30" />
                  </div>
                )}

                {/* Content */}
                <div className="space-y-4">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${step.color} mb-4`}>
                    <step.icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">
                    {step.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connecting line for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8">
                    <div className="w-0.5 h-12 bg-gradient-to-b from-primary/30 to-transparent" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
