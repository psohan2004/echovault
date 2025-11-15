
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Session } from 'next-auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CountdownTimer } from '@/components/countdown-timer'
import { MediaGrid } from '@/components/media-grid'
import { ReactionButton } from '@/components/reaction-button'
import { CommentsSection } from '@/components/comments-section'
import { UnlockAnimation } from '@/components/unlock-animation'
import { 
  Calendar, 
  User, 
  Share2, 
  Copy, 
  Lock, 
  Eye,
  Sparkles,
  Heart,
  MessageCircle,
  Users,
  Clock,
  CheckCircle,
  ExternalLink
} from 'lucide-react'
import { Capsule, ReactionType } from '@/lib/types'
import { themeConfigs } from '@/lib/theme-config'
import { formatDate, isUnlocked, isPreviewTime } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'
import confetti from 'canvas-confetti'

interface CapsuleViewClientProps {
  capsuleId: string
  session: Session | null
}

export function CapsuleViewClient({ capsuleId, session }: CapsuleViewClientProps) {
  const [capsule, setCapsule] = useState<Capsule | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false)
  const [isUnlocking, setIsUnlocking] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchCapsule()
  }, [capsuleId])

  const fetchCapsule = async () => {
    try {
      const response = await fetch(`/api/capsules/${capsuleId}`)
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to fetch capsule')
      }
      
      const data = await response.json()
      setCapsule(data.capsule)
      
      // Check if capsule just unlocked
      if (data.capsule && isUnlocked(data.capsule.unlockDate) && !data.capsule.isUnlocked) {
        handleUnlock()
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load capsule')
    } finally {
      setLoading(false)
    }
  }

  const handleUnlock = async () => {
    if (!capsule || isUnlocking) return

    setIsUnlocking(true)
    
    try {
      const response = await fetch(`/api/capsules/${capsule.id}/unlock`, {
        method: 'POST'
      })

      if (response.ok) {
        const data = await response.json()
        setShowUnlockAnimation(true)
        
        // Trigger confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        })
        
        setTimeout(() => {
          setCapsule(data.capsule)
          setShowUnlockAnimation(false)
        }, 3000)
      }
    } catch (err) {
      console.error('Error unlocking capsule:', err)
    } finally {
      setIsUnlocking(false)
    }
  }

  const handleReaction = async (type: ReactionType) => {
    if (!capsule || !session) return

    try {
      const response = await fetch(`/api/capsules/${capsule.id}/reactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type })
      })

      if (response.ok) {
        fetchCapsule() // Refresh to get updated reactions
      }
    } catch (err) {
      console.error('Error adding reaction:', err)
    }
  }

  const handleCopyAccessCode = async () => {
    if (!capsule?.accessCode) return

    try {
      await navigator.clipboard.writeText(capsule.accessCode)
      toast({
        title: "Access code copied!",
        description: "You can now share this code with others."
      })
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the code manually.",
        variant: "destructive"
      })
    }
  }

  const handleShare = async () => {
    if (!capsule) return

    const shareData = {
      title: capsule.title,
      text: `Check out this time capsule: ${capsule.title}`,
      url: `${window.location.origin}/capsule/${capsule.id}`
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(shareData.url)
        toast({
          title: "Link copied!",
          description: "Share this link with others to view the capsule."
        })
      }
    } catch (err) {
      console.error('Error sharing:', err)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    )
  }

  if (!capsule) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert className="max-w-md">
          <AlertDescription>Capsule not found</AlertDescription>
        </Alert>
      </div>
    )
  }

  const themeConfig = themeConfigs[capsule.theme]
  const isOwner = session?.user?.id === capsule.creatorId
  const isLocked = !isUnlocked(capsule.unlockDate)
  const inPreview = isPreviewTime(capsule.unlockDate)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <AnimatePresence>
        {showUnlockAnimation && (
          <UnlockAnimation
            theme={capsule.theme}
            onComplete={() => setShowUnlockAnimation(false)}
          />
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2"
            >
              <div className="text-2xl">{themeConfig.icon}</div>
              <span className="text-sm font-medium text-primary">
                {themeConfig.name} Capsule
              </span>
            </motion.div>

            <h1 className="text-4xl font-bold">{capsule.title}</h1>
            
            {capsule.description && (
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {capsule.description}
              </p>
            )}

            {/* Status and Actions */}
            <div className="flex flex-wrap justify-center items-center gap-4">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  Created by {capsule.creator?.name || 'Unknown'}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  {formatDate(capsule.createdAt)}
                </span>
              </div>
              
              {capsule.isPublic && (
                <Badge variant="outline" className="flex items-center space-x-1">
                  <Share2 className="h-3 w-3" />
                  <span>Public</span>
                </Badge>
              )}
              
              {isLocked && (
                <Badge className="flex items-center space-x-1 bg-blue-500/10 text-blue-500 border-blue-500/20">
                  <Lock className="h-3 w-3" />
                  <span>Locked</span>
                </Badge>
              )}
              
              {inPreview && (
                <Badge className="flex items-center space-x-1 bg-orange-500/10 text-orange-500 border-orange-500/20">
                  <Eye className="h-3 w-3" />
                  <span>Preview</span>
                </Badge>
              )}
              
              {capsule.isUnlocked && (
                <Badge className="flex items-center space-x-1 bg-green-500/10 text-green-500 border-green-500/20">
                  <CheckCircle className="h-3 w-3" />
                  <span>Unlocked</span>
                </Badge>
              )}
            </div>

            {/* Share Actions */}
            {capsule.isPublic && (
              <div className="flex justify-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyAccessCode}
                  className="flex items-center space-x-2"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy Code: {capsule.accessCode}</span>
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShare}
                  className="flex items-center space-x-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Share</span>
                </Button>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="space-y-8">
            {/* Countdown or Unlock Status */}
            {isLocked && (
              <CountdownTimer
                unlockDate={capsule.unlockDate}
                onUnlock={handleUnlock}
              />
            )}

            {/* Media Content */}
            {(capsule.isUnlocked || inPreview) && capsule.media && capsule.media.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Sparkles className="h-5 w-5" />
                    <span>Memories</span>
                  </CardTitle>
                  <CardDescription>
                    {capsule.isUnlocked 
                      ? 'Your preserved memories are now revealed' 
                      : 'A preview of what\'s inside (full content unlocks soon)'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <MediaGrid
                    media={capsule.media}
                    isPreview={inPreview}
                    theme={capsule.theme}
                  />
                </CardContent>
              </Card>
            )}

            {/* Reactions and Comments (only when unlocked) */}
            {capsule.isUnlocked && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <CommentsSection
                    capsuleId={capsule.id}
                    comments={capsule.comments || []}
                    canComment={!!session}
                  />
                </div>
                
                <div className="space-y-6">
                  {/* Reactions */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Heart className="h-5 w-5" />
                        <span>Reactions</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-2">
                        {(['HEART', 'LAUGH', 'CRY', 'SURPRISED', 'THUMBS_UP', 'FIRE'] as ReactionType[]).map((type) => (
                          <ReactionButton
                            key={type}
                            type={type}
                            count={capsule.reactions?.filter(r => r.type === type).length || 0}
                            hasReacted={capsule.reactions?.some(r => r.type === type && r.userId === session?.user?.id) || false}
                            onReact={() => handleReaction(type)}
                            disabled={!session}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Collaborators */}
                  {capsule.collaborations && capsule.collaborations.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <Users className="h-5 w-5" />
                          <span>Collaborators</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {capsule.collaborations.map((collab) => (
                            <div key={collab.id} className="flex items-center space-x-2">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{collab.user?.name || 'Unknown'}</span>
                              <Badge variant="outline" className="text-xs">
                                {collab.role}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
