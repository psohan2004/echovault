
'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ReactionType } from '@/lib/types'

interface ReactionButtonProps {
  type: ReactionType
  count: number
  hasReacted: boolean
  onReact: () => void
  disabled?: boolean
}

const reactionEmojis = {
  HEART: '❤️',
  LAUGH: '😄',
  CRY: '😢',
  SURPRISED: '😲',
  THUMBS_UP: '👍',
  FIRE: '🔥'
}

export function ReactionButton({ 
  type, 
  count, 
  hasReacted, 
  onReact, 
  disabled = false 
}: ReactionButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button
        variant={hasReacted ? "default" : "outline"}
        size="sm"
        onClick={onReact}
        disabled={disabled}
        className={`w-full flex flex-col items-center space-y-1 h-auto py-2 ${
          hasReacted 
            ? 'bg-primary/20 border-primary text-primary' 
            : 'hover:bg-muted/50'
        }`}
      >
        <span className="text-lg">{reactionEmojis[type]}</span>
        <span className="text-xs">{count}</span>
      </Button>
    </motion.div>
  )
}
