
'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useToast } from '@/hooks/use-toast'
import { 
  Plus, 
  Clock, 
  Lock, 
  Unlock, 
  Eye, 
  Share2, 
  Search,
  Filter,
  Calendar,
  Users,
  Heart,
  Star,
  Gift,
  Trophy,
  Camera,
  Sparkles,
  Copy,
  CheckCircle,
  Key,
  ExternalLink,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { Capsule, CapsuleTheme } from '@/lib/types'
import { themeConfigs } from '@/lib/theme-config'
import { formatDate, getRelativeTime, isUnlocked, isPreviewTime } from '@/lib/utils'

export function DashboardClient() {
  const { data: session } = useSession()
  const [capsules, setCapsules] = useState<Capsule[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterTheme, setFilterTheme] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [activeTab, setActiveTab] = useState('all')
  const [accessModalOpen, setAccessModalOpen] = useState(false)
  const [accessCode, setAccessCode] = useState('')
  const [accessLoading, setAccessLoading] = useState(false)
  const [accessError, setAccessError] = useState('')
  const { toast } = useToast()

  useEffect(() => {
    fetchCapsules()
  }, [])

  const fetchCapsules = async () => {
    try {
      const response = await fetch('/api/capsules')
      if (response.ok) {
        const data = await response.json()
        setCapsules(data.capsules || [])
      }
    } catch (error) {
      console.error('Error fetching capsules:', error)
    } finally {
      setLoading(false)
    }
  }

  const copyAccessCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      toast({
        title: "Access code copied!",
        description: "The access code has been copied to your clipboard.",
      })
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Failed to copy access code. Please try again.",
        variant: "destructive",
      })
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

  const handleAccessCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatAccessCode(e.target.value)
    setAccessCode(formatted)
  }

  const handleAccessCapsule = async (e: React.FormEvent) => {
    e.preventDefault()
    setAccessLoading(true)
    setAccessError('')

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
      // Close modal and redirect
      setAccessModalOpen(false)
      setAccessCode('')
      window.location.href = `/capsule/${capsule.id}`
    } catch (err: any) {
      setAccessError(err.message || 'Something went wrong')
    } finally {
      setAccessLoading(false)
    }
  }

  const filteredCapsules = capsules.filter(capsule => {
    const matchesSearch = capsule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         capsule.description?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTheme = filterTheme === 'all' || capsule.theme === filterTheme
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'locked' && !isUnlocked(capsule.unlockDate)) ||
                         (filterStatus === 'unlocked' && isUnlocked(capsule.unlockDate)) ||
                         (filterStatus === 'preview' && isPreviewTime(capsule.unlockDate))
    
    return matchesSearch && matchesTheme && matchesStatus
  })

  const upcomingCapsules = capsules.filter(capsule => !isUnlocked(capsule.unlockDate))
  const unlockedCapsules = capsules.filter(capsule => isUnlocked(capsule.unlockDate))
  const publicCapsules = capsules.filter(capsule => capsule.isPublic)

  const getStatusBadge = (capsule: Capsule) => {
    if (isUnlocked(capsule.unlockDate)) {
      return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Unlocked</Badge>
    }
    if (isPreviewTime(capsule.unlockDate)) {
      return <Badge className="bg-orange-500/10 text-orange-500 border-orange-500/20">Preview</Badge>
    }
    return <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">Locked</Badge>
  }

  const getThemeIcon = (theme: CapsuleTheme) => {
    const icons = {
      [CapsuleTheme.BIRTHDAY]: Gift,
      [CapsuleTheme.ANNIVERSARY]: Heart,
      [CapsuleTheme.LOVE]: Heart,
      [CapsuleTheme.FRIENDSHIP]: Users,
      [CapsuleTheme.PERSONAL_GROWTH]: Sparkles,
      [CapsuleTheme.CELEBRATION]: Star,
      [CapsuleTheme.MEMORIES]: Camera,
      [CapsuleTheme.ACHIEVEMENT]: Trophy
    }
    return icons[theme] || Clock
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/4 mb-4" />
            <div className="h-4 bg-muted rounded w-1/2 mb-8" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-48 bg-muted rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-8"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {session?.user?.name || 'Time Traveler'}!
            </h1>
            <p className="text-muted-foreground">
              Manage your digital time capsules and create new memories
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Dialog open={accessModalOpen} onOpenChange={setAccessModalOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="lg">
                  <Key className="mr-2 h-5 w-5" />
                  Access Capsule
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <Key className="h-5 w-5" />
                    <span>Access Time Capsule</span>
                  </DialogTitle>
                  <DialogDescription>
                    Enter a unique access code to view a shared capsule
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAccessCapsule} className="space-y-4">
                  {accessError && (
                    <Alert variant="destructive">
                      <AlertDescription>{accessError}</AlertDescription>
                    </Alert>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="accessCode">Access Code</Label>
                    <Input
                      id="accessCode"
                      type="text"
                      placeholder="XXXX-XXXX"
                      value={accessCode}
                      onChange={handleAccessCodeChange}
                      className="text-center text-lg tracking-widest font-mono"
                      maxLength={9}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Enter the 8-character code you received
                    </p>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setAccessModalOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={accessLoading || accessCode.length < 9}
                    >
                      {accessLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Accessing...
                        </>
                      ) : (
                        <>
                          Access
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
            <Link href="/create">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
              >
                <Plus className="mr-2 h-5 w-5" />
                Create New Capsule
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="bg-primary/10 rounded-full p-2">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{capsules.length}</p>
                  <p className="text-sm text-muted-foreground">Total Capsules</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="bg-orange-500/10 rounded-full p-2">
                  <Eye className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{upcomingCapsules.length}</p>
                  <p className="text-sm text-muted-foreground">Upcoming</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="bg-green-500/10 rounded-full p-2">
                  <Unlock className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{unlockedCapsules.length}</p>
                  <p className="text-sm text-muted-foreground">Unlocked</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="bg-blue-500/10 rounded-full p-2">
                  <Share2 className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{publicCapsules.length}</p>
                  <p className="text-sm text-muted-foreground">Shared</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search capsules..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterTheme} onValueChange={setFilterTheme}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Themes</SelectItem>
              {Object.entries(themeConfigs).map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  {config.icon} {config.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="locked">Locked</SelectItem>
              <SelectItem value="preview">Preview</SelectItem>
              <SelectItem value="unlocked">Unlocked</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Capsules</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="unlocked">Unlocked</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-4">
            <CapsuleGrid capsules={filteredCapsules} />
          </TabsContent>
          
          <TabsContent value="upcoming" className="space-y-4">
            <CapsuleGrid capsules={upcomingCapsules.filter(capsule => {
              const matchesSearch = capsule.title.toLowerCase().includes(searchTerm.toLowerCase())
              const matchesTheme = filterTheme === 'all' || capsule.theme === filterTheme
              return matchesSearch && matchesTheme
            })} />
          </TabsContent>
          
          <TabsContent value="unlocked" className="space-y-4">
            <CapsuleGrid capsules={unlockedCapsules.filter(capsule => {
              const matchesSearch = capsule.title.toLowerCase().includes(searchTerm.toLowerCase())
              const matchesTheme = filterTheme === 'all' || capsule.theme === filterTheme
              return matchesSearch && matchesTheme
            })} />
          </TabsContent>
          
          <TabsContent value="shared" className="space-y-4">
            <CapsuleGrid capsules={publicCapsules.filter(capsule => {
              const matchesSearch = capsule.title.toLowerCase().includes(searchTerm.toLowerCase())
              const matchesTheme = filterTheme === 'all' || capsule.theme === filterTheme
              return matchesSearch && matchesTheme
            })} />
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}

function CapsuleGrid({ capsules }: { capsules: Capsule[] }) {
  if (capsules.length === 0) {
    return (
      <div className="text-center py-12">
        <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No capsules found</h3>
        <p className="text-muted-foreground mb-4">
          Create your first time capsule to get started
        </p>
        <Link href="/create">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Capsule
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {capsules.map((capsule, index) => (
        <CapsuleCard key={capsule.id} capsule={capsule} index={index} />
      ))}
    </div>
  )
}

function CapsuleCard({ capsule, index }: { capsule: Capsule; index: number }) {
  const { toast } = useToast()
  const themeConfig = themeConfigs[capsule.theme]
  const getThemeIcon = (theme: CapsuleTheme) => {
    const icons = {
      [CapsuleTheme.BIRTHDAY]: Gift,
      [CapsuleTheme.ANNIVERSARY]: Heart,
      [CapsuleTheme.LOVE]: Heart,
      [CapsuleTheme.FRIENDSHIP]: Users,
      [CapsuleTheme.PERSONAL_GROWTH]: Sparkles,
      [CapsuleTheme.CELEBRATION]: Star,
      [CapsuleTheme.MEMORIES]: Camera,
      [CapsuleTheme.ACHIEVEMENT]: Trophy
    }
    return icons[theme] || Clock
  }
  const getStatusBadge = (capsule: Capsule) => {
    if (isUnlocked(capsule.unlockDate)) {
      return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Unlocked</Badge>
    }
    if (isPreviewTime(capsule.unlockDate)) {
      return <Badge className="bg-orange-500/10 text-orange-500 border-orange-500/20">Preview</Badge>
    }
    return <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">Locked</Badge>
  }

  const copyAccessCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      toast({
        title: "Access code copied!",
        description: "The access code has been copied to your clipboard.",
      })
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Failed to copy access code. Please try again.",
        variant: "destructive",
      })
    }
  }

  const ThemeIcon = getThemeIcon(capsule.theme)
  const isLocked = !isUnlocked(capsule.unlockDate)
  const inPreview = isPreviewTime(capsule.unlockDate)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/capsule/${capsule.id}`}>
        <Card
          className="h-full transition-all duration-300 hover:shadow-lg hover:scale-105"
          style={{ 
            background: `linear-gradient(135deg, ${themeConfig.colors.primary}05, ${themeConfig.colors.accent}05)`,
          }}
        >
          <div className="relative h-full">
            {/* Simple Theme Icon */}
            <div className="absolute -top-2 -right-2 z-10">
              <div className="w-8 h-8 bg-gradient-to-br from-primary/80 to-purple-500/80 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
                <div className="text-lg">{themeConfig.icon}</div>
              </div>
            </div>

            {/* Simple gradient top border */}
            <div 
              className="h-3 bg-gradient-to-r rounded-t-lg"
              style={{ 
                background: `linear-gradient(90deg, ${themeConfig.colors.primary}, ${themeConfig.colors.accent})` 
              }}
            />
            
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <div 
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: `${themeConfig.colors.primary}15` }}
                  >
                    <ThemeIcon 
                      className="h-6 w-6"
                      style={{ color: themeConfig.colors.primary }}
                    />
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  {getStatusBadge(capsule)}
                  {capsule.isPublic && (
                    <Badge variant="outline" className="text-xs backdrop-blur-sm">
                      <Share2 className="h-3 w-3 mr-1" />
                      Public
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-bold line-clamp-1 group-hover:text-primary transition-colors">
                  {capsule.title}
                </h3>
                <p className="text-muted-foreground line-clamp-2 text-sm">
                  {capsule.description || 'No description provided'}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Theme:</span>
                  <span className="font-medium">{themeConfig.name}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Unlock Date:</span>
                  <span className="font-medium">{formatDate(capsule.unlockDate)}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Time Left:</span>
                  <span className={`font-medium ${
                    isLocked ? 'text-blue-500' : 'text-green-500'
                  }`}>
                    {isLocked ? getRelativeTime(capsule.unlockDate) : 'Unlocked'}
                  </span>
                </div>
                
                {capsule.media && capsule.media.length > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Media:</span>
                    <span className="font-medium">
                      {capsule.media.length} items
                    </span>
                  </div>
                )}
                
                {capsule.isPublic && (
                  <div className="pt-3 border-t border-border/50">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Access Code:</span>
                      <div className="flex items-center space-x-2">
                        <code className="bg-gradient-to-r from-muted to-muted/80 px-3 py-1 rounded-lg text-xs font-mono border border-border/50">
                          {capsule.accessCode}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.preventDefault()
                            copyAccessCode(capsule.accessCode)
                          }}
                          className="h-8 w-8 p-0 rounded-full hover:bg-primary/10"
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Share this code with others to let them access your capsule
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}
