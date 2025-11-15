
import { CapsuleTheme, ThemeConfig } from './types';

export const themeConfigs: Record<CapsuleTheme, ThemeConfig> = {
  [CapsuleTheme.BIRTHDAY]: {
    name: 'Birthday',
    colors: {
      primary: '#FF6B9D',
      secondary: '#FFE5EC',
      accent: '#FF9149',
      background: 'from-pink-100 to-orange-100',
      text: '#8B5A3C'
    },
    icon: '🎂',
    description: 'Celebrate special birthdays with joy and memories'
  },
  [CapsuleTheme.ANNIVERSARY]: {
    name: 'Anniversary',
    colors: {
      primary: '#D4AF37',
      secondary: '#FFF8DC',
      accent: '#B8860B',
      background: 'from-yellow-100 to-amber-100',
      text: '#8B6914'
    },
    icon: '💍',
    description: 'Commemorate special milestones and anniversaries'
  },
  [CapsuleTheme.LOVE]: {
    name: 'Love',
    colors: {
      primary: '#FF6B6B',
      secondary: '#FFE5E5',
      accent: '#FF4757',
      background: 'from-red-100 to-pink-100',
      text: '#8B2635'
    },
    icon: '💕',
    description: 'Express love and affection with heartfelt messages'
  },
  [CapsuleTheme.FRIENDSHIP]: {
    name: 'Friendship',
    colors: {
      primary: '#4ECDC4',
      secondary: '#E8F8F7',
      accent: '#26D0CE',
      background: 'from-teal-100 to-cyan-100',
      text: '#2C7A7B'
    },
    icon: '👫',
    description: 'Celebrate friendship bonds and shared memories'
  },
  [CapsuleTheme.PERSONAL_GROWTH]: {
    name: 'Personal Growth',
    colors: {
      primary: '#9B59B6',
      secondary: '#F4E9F7',
      accent: '#8E44AD',
      background: 'from-purple-100 to-indigo-100',
      text: '#5B2C6F'
    },
    icon: '🌱',
    description: 'Document your personal journey and growth'
  },
  [CapsuleTheme.CELEBRATION]: {
    name: 'Celebration',
    colors: {
      primary: '#F39C12',
      secondary: '#FEF5E7',
      accent: '#E67E22',
      background: 'from-orange-100 to-yellow-100',
      text: '#8B4513'
    },
    icon: '🎉',
    description: 'Celebrate achievements and special moments'
  },
  [CapsuleTheme.MEMORIES]: {
    name: 'Memories',
    colors: {
      primary: '#5DADE2',
      secondary: '#EBF5FB',
      accent: '#3498DB',
      background: 'from-blue-100 to-sky-100',
      text: '#2E86AB'
    },
    icon: '📸',
    description: 'Preserve precious memories for the future'
  },
  [CapsuleTheme.ACHIEVEMENT]: {
    name: 'Achievement',
    colors: {
      primary: '#27AE60',
      secondary: '#E8F8F5',
      accent: '#2ECC71',
      background: 'from-green-100 to-emerald-100',
      text: '#196F3D'
    },
    icon: '🏆',
    description: 'Commemorate accomplishments and milestones'
  }
};
