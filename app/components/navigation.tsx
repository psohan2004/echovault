
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { 
  Menu, 
  X, 
  Clock, 
  User, 
  LogOut,
  Plus,
  Sparkles,
  Archive
} from 'lucide-react'
import { colorPalette } from '@/lib/color-palette'

export function Navigation() {
  const { data: session } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' })
  }

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg border-b border-white/10" style={{
      background: `linear-gradient(135deg, ${colorPalette.background}95 0%, ${colorPalette.backgroundAlt}90 100%)`
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Enhanced Unique Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.2 }}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl"
              style={{
                background: `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.hover} 100%)`
              }}
            >
              <Archive className="h-5 w-5 text-white relative z-10" />
              <motion.div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at center, ${colorPalette.accent}40 0%, transparent 70%)`,
                  filter: 'blur(8px)'
                }}
              />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${colorPalette.foreground} 0%, ${colorPalette.foregroundSoft} 100%)`
                }}
              >
                EchoVault
              </span>
              <span className="text-xs opacity-60" style={{ color: colorPalette.foregroundSoft }}>
                Time Capsules
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {session ? (
              <>
                <Link href="/dashboard" className="relative group transition-colors duration-200" style={{ color: colorPalette.foregroundSoft }}>
                  <span className="hover:text-white">Dashboard</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: colorPalette.accent }} />
                </Link>
                <Link href="/create" className="relative group transition-colors duration-200" style={{ color: colorPalette.foregroundSoft }}>
                  <span className="hover:text-white">Create Capsule</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: colorPalette.accent }} />
                </Link>
                <Link href="/access" className="relative group transition-colors duration-200" style={{ color: colorPalette.foregroundSoft }}>
                  <span className="hover:text-white">Access Capsule</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: colorPalette.accent }} />
                </Link>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSignOut}
                    className="flex items-center space-x-2 border-white/20 hover:border-white/40 transition-colors"
                    style={{ 
                      color: colorPalette.foregroundSoft,
                      borderColor: `${colorPalette.shadows}60`,
                      backgroundColor: 'transparent'
                    }}
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </Button>
                  <div className="flex items-center space-x-2 text-sm rounded-full px-3 py-1 backdrop-blur-sm border border-white/10"
                    style={{ 
                      color: colorPalette.foregroundSoft,
                      background: `${colorPalette.shadows}80`
                    }}
                  >
                    <User className="h-4 w-4" />
                    <span>{session.user?.name || session.user?.email}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/access" className="relative group transition-colors duration-200" style={{ color: colorPalette.foregroundSoft }}>
                  <span className="hover:text-white">Access Capsule</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: colorPalette.accent }} />
                </Link>
                <Link href="/auth/login">
                  <Button variant="outline" size="sm" className="border-white/20 hover:border-white/40 transition-colors"
                    style={{ 
                      color: colorPalette.foregroundSoft,
                      borderColor: `${colorPalette.shadows}60`,
                      backgroundColor: 'transparent'
                    }}
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button size="sm" className="hover:opacity-90 transition-opacity"
                    style={{ 
                      backgroundColor: colorPalette.accent,
                      color: colorPalette.foreground
                    }}
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ color: colorPalette.foregroundSoft }}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden py-4 space-y-2"
            style={{ borderTop: `1px solid ${colorPalette.shadows}40` }}
          >
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="block px-3 py-2 transition-colors hover:text-white"
                  style={{ color: colorPalette.foregroundSoft }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  href="/create"
                  className="block px-3 py-2 transition-colors hover:text-white"
                  style={{ color: colorPalette.foregroundSoft }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Create Capsule
                </Link>
                <Link
                  href="/access"
                  className="block px-3 py-2 transition-colors hover:text-white"
                  style={{ color: colorPalette.foregroundSoft }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Access Capsule
                </Link>
                <div className="px-3 py-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSignOut}
                    className="w-full justify-start border-white/20 hover:border-white/40"
                    style={{ 
                      color: colorPalette.foregroundSoft,
                      borderColor: `${colorPalette.shadows}60`,
                      backgroundColor: 'transparent'
                    }}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/access"
                  className="block px-3 py-2 transition-colors hover:text-white"
                  style={{ color: colorPalette.foregroundSoft }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Access Capsule
                </Link>
                <div className="px-3 py-2 space-y-2">
                  <Link href="/auth/login" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" size="sm" className="w-full border-white/20 hover:border-white/40"
                      style={{ 
                        color: colorPalette.foregroundSoft,
                        borderColor: `${colorPalette.shadows}60`,
                        backgroundColor: 'transparent'
                      }}
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/auth/register" onClick={() => setIsMenuOpen(false)}>
                    <Button size="sm" className="w-full hover:opacity-90 transition-opacity"
                      style={{ 
                        backgroundColor: colorPalette.accent,
                        color: colorPalette.foreground
                      }}
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        )}
      </div>

      {/* Enhanced floating action button for create capsule */}
      {session && (
        <Link href="/create">
          <motion.div
            className="fixed bottom-6 right-6 z-40"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <Button
              size="icon"
              className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
              style={{
                background: `linear-gradient(135deg, ${colorPalette.accent} 0%, ${colorPalette.hover} 100%)`,
                color: colorPalette.foreground
              }}
            >
              <Plus className="h-6 w-6" />
            </Button>
          </motion.div>
        </Link>
      )}
    </nav>
  )
}
