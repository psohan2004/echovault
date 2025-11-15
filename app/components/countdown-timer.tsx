
'use client'

import { useState, useEffect } from 'react'
import { formatCountdown, isPreviewTime, isUnlocked } from '@/lib/utils'
import { motion } from 'framer-motion'
import { Clock, Eye, Unlock } from 'lucide-react'

interface CountdownTimerProps {
  unlockDate: Date
  onUnlock?: () => void
  className?: string
}

export function CountdownTimer({ unlockDate, onUnlock, className = '' }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(formatCountdown(unlockDate))
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setInterval(() => {
      const newTimeLeft = formatCountdown(unlockDate)
      setTimeLeft(newTimeLeft)
      
      if (newTimeLeft.isExpired && onUnlock) {
        onUnlock()
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [unlockDate, onUnlock])

  if (!mounted) {
    return <div className="animate-pulse bg-muted h-24 rounded-lg" />
  }

  const isPreview = isPreviewTime(unlockDate)
  const isUnlockedNow = isUnlocked(unlockDate)

  if (isUnlockedNow) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`text-center p-6 rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 ${className}`}
      >
        <motion.div
          initial={{ rotate: -180 }}
          animate={{ rotate: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Unlock className="h-12 w-12 text-green-500 mx-auto mb-2" />
        </motion.div>
        <h2 className="text-2xl font-bold text-green-500 mb-2">
          🎉 It's Time! 🎉
        </h2>
        <p className="text-green-400">
          Your time capsule is now unlocked!
        </p>
      </motion.div>
    )
  }

  if (isPreview) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`text-center p-6 rounded-lg bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border border-orange-500/20 ${className}`}
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Eye className="h-12 w-12 text-orange-500 mx-auto mb-2" />
        </motion.div>
        <h2 className="text-2xl font-bold text-orange-500 mb-2">
          Preview Mode
        </h2>
        <p className="text-orange-400 mb-4">
          Your time capsule unlocks soon! Here's a sneak peek...
        </p>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div className="bg-background/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-orange-500">{timeLeft.days}</div>
            <div className="text-xs text-orange-400">Days</div>
          </div>
          <div className="bg-background/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-orange-500">{timeLeft.hours}</div>
            <div className="text-xs text-orange-400">Hours</div>
          </div>
          <div className="bg-background/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-orange-500">{timeLeft.minutes}</div>
            <div className="text-xs text-orange-400">Minutes</div>
          </div>
          <div className="bg-background/50 rounded-lg p-3">
            <div className="text-2xl font-bold text-orange-500">{timeLeft.seconds}</div>
            <div className="text-xs text-orange-400">Seconds</div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`text-center p-6 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 ${className}`}
    >
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
      >
        <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
      </motion.div>
      <h2 className="text-2xl font-bold text-primary mb-2">
        Time Until Unlock
      </h2>
      <p className="text-muted-foreground mb-6">
        Your memories are safely stored and waiting...
      </p>
      <div className="grid grid-cols-4 gap-4 text-center">
        <motion.div
          className="bg-background/50 rounded-lg p-4"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <motion.div
            className="text-3xl font-bold text-primary"
            key={timeLeft.days}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {timeLeft.days}
          </motion.div>
          <div className="text-sm text-muted-foreground">Days</div>
        </motion.div>
        <motion.div
          className="bg-background/50 rounded-lg p-4"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <motion.div
            className="text-3xl font-bold text-primary"
            key={timeLeft.hours}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {timeLeft.hours}
          </motion.div>
          <div className="text-sm text-muted-foreground">Hours</div>
        </motion.div>
        <motion.div
          className="bg-background/50 rounded-lg p-4"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <motion.div
            className="text-3xl font-bold text-primary"
            key={timeLeft.minutes}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {timeLeft.minutes}
          </motion.div>
          <div className="text-sm text-muted-foreground">Minutes</div>
        </motion.div>
        <motion.div
          className="bg-background/50 rounded-lg p-4"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <motion.div
            className="text-3xl font-bold text-primary"
            key={timeLeft.seconds}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {timeLeft.seconds}
          </motion.div>
          <div className="text-sm text-muted-foreground">Seconds</div>
        </motion.div>
      </div>
    </motion.div>
  )
}
