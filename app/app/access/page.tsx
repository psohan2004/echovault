
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, Key, Clock, Search, ArrowRight } from 'lucide-react'

export default function AccessPage() {
  const router = useRouter()
  const [accessCode, setAccessCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/guest-access', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ accessCode: accessCode.trim() })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Access failed')
      }

      const { capsule } = await response.json()
      router.push(`/capsule/${capsule.id}`)
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const formatAccessCode = (value: string) => {
    // Remove all non-alphanumeric characters and convert to uppercase
    const cleaned = value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
    
    // Add hyphen after 4 characters
    if (cleaned.length > 4) {
      return cleaned.slice(0, 4) + '-' + cleaned.slice(4, 8)
    }
    
    return cleaned
  }

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatAccessCode(e.target.value)
    setAccessCode(formatted)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-teal-900/20 p-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex items-center justify-center space-x-2 mb-4"
            >
              <Clock className="h-10 w-10 text-primary" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                EchoVault
              </span>
            </motion.div>
            <h1 className="text-3xl font-bold mb-2">Access Time Capsule</h1>
            <p className="text-muted-foreground">
              Enter your unique access code to view a shared capsule
            </p>
          </div>

          {/* Access Form */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl text-center flex items-center justify-center space-x-2">
                <Key className="h-6 w-6" />
                <span>Enter Access Code</span>
              </CardTitle>
              <CardDescription className="text-center">
                Access codes are in the format: XXXX-XXXX
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="accessCode">Access Code</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="accessCode"
                      type="text"
                      placeholder="XXXX-XXXX"
                      value={accessCode}
                      onChange={handleCodeChange}
                      className="pl-10 text-center text-lg tracking-widest font-mono"
                      maxLength={9}
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Enter the 8-character code you received
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading || accessCode.length < 9}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Accessing...
                    </>
                  ) : (
                    <>
                      Access Capsule
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm">
                <p className="text-muted-foreground mb-2">
                  Don't have an access code?
                </p>
                <div className="space-y-2">
                  <Button variant="outline" asChild className="w-full">
                    <a href="/auth/register">Create Your Own Capsule</a>
                  </Button>
                  <Button variant="ghost" asChild className="w-full">
                    <a href="/auth/login">Sign In to Your Account</a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="grid grid-cols-1 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-lg p-4"
            >
              <h3 className="font-semibold mb-2 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-primary" />
                How it works
              </h3>
              <p className="text-sm text-muted-foreground">
                Access codes are unique identifiers that allow you to view shared time capsules. 
                Each capsule has its own code that can be shared with friends and family.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-lg p-4"
            >
              <h3 className="font-semibold mb-2 flex items-center">
                <Key className="h-5 w-5 mr-2 text-primary" />
                Need help?
              </h3>
              <p className="text-sm text-muted-foreground">
                If you're having trouble accessing a capsule, make sure you've entered the code correctly. 
                Contact the person who shared it with you if you continue to have issues.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
