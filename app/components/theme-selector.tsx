
'use client'

import { CapsuleTheme } from '@/lib/types'
import { themeConfigs } from '@/lib/theme-config'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface ThemeSelectorProps {
  selectedTheme: CapsuleTheme
  onThemeChange: (theme: CapsuleTheme) => void
}

export function ThemeSelector({ selectedTheme, onThemeChange }: ThemeSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Object.entries(themeConfigs).map(([themeKey, config]) => {
        const theme = themeKey as CapsuleTheme
        const isSelected = selectedTheme === theme
        
        return (
          <motion.button
            key={theme}
            onClick={() => onThemeChange(theme)}
            className={`relative p-4 rounded-lg border-2 transition-all duration-200 ${
              isSelected
                ? 'border-primary bg-primary/10 ring-2 ring-primary/20'
                : 'border-border hover:border-primary/50 bg-card'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full p-1"
              >
                <Check className="h-4 w-4" />
              </motion.div>
            )}
            
            <div className="text-center">
              <div className="text-3xl mb-2">{config.icon}</div>
              <h3 className="font-semibold text-sm mb-1">{config.name}</h3>
              <p className="text-xs text-muted-foreground leading-tight">
                {config.description}
              </p>
            </div>
            
            {/* Theme preview */}
            <div className="mt-3 flex justify-center space-x-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: config.colors.primary }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: config.colors.accent }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: config.colors.secondary }}
              />
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}
