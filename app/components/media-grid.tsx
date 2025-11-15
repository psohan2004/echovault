
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Download, 
  Expand, 
  FileText, 
  File,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  AlertTriangle,
  ImageIcon
} from 'lucide-react'
import { Media, CapsuleTheme } from '@/lib/types'
import { themeConfigs } from '@/lib/theme-config'
import Image from 'next/image'

interface MediaGridProps {
  media: Media[]
  isPreview?: boolean
  theme: CapsuleTheme
}

export function MediaGrid({ media, isPreview = false, theme }: MediaGridProps) {
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})
  const themeConfig = themeConfigs[theme]

  const handleImageError = (mediaId: string) => {
    setImageErrors(prev => ({ ...prev, [mediaId]: true }))
  }

  const openMedia = (mediaItem: Media, index: number) => {
    setSelectedMedia(mediaItem)
    setCurrentIndex(index)
  }

  const closeMedia = () => {
    setSelectedMedia(null)
    setIsPlaying(false)
  }

  const navigateMedia = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'prev' 
      ? (currentIndex - 1 + media.length) % media.length
      : (currentIndex + 1) % media.length
    
    setCurrentIndex(newIndex)
    setSelectedMedia(media[newIndex])
    setIsPlaying(false)
  }

  const getMediaIcon = (type: string) => {
    switch (type) {
      case 'VIDEO':
        return <Play className="h-8 w-8 text-white" />
      case 'AUDIO':
        return <Volume2 className="h-8 w-8 text-white" />
      case 'TEXT':
        return <FileText className="h-8 w-8 text-white" />
      case 'DOCUMENT':
        return <File className="h-8 w-8 text-white" />
      default:
        return <Expand className="h-8 w-8 text-white" />
    }
  }

  const renderMediaItem = (item: Media, index: number) => {
    const isImage = item.type === 'IMAGE'
    const isVideo = item.type === 'VIDEO'
    const isAudio = item.type === 'AUDIO'
    const isText = item.type === 'TEXT'
    const isDocument = item.type === 'DOCUMENT'

    return (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer"
        onClick={() => openMedia(item, index)}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 z-10" />
        
        {isImage && (
          <div className="relative w-full h-full">
            {imageErrors[item.id] ? (
              <div className="w-full h-full bg-gradient-to-br from-gray-500 to-gray-700 flex items-center justify-center">
                <div className="text-center">
                  <AlertTriangle className="h-12 w-12 text-white mx-auto mb-2" />
                  <p className="text-white text-sm">Image not found</p>
                  <p className="text-white text-xs mt-1 opacity-75">
                    {item.title || 'Media file missing'}
                  </p>
                </div>
              </div>
            ) : (
              <Image
                src={isPreview ? (item.blurUrl || item.url) : item.url}
                alt={item.title || 'Media'}
                fill
                className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                  isPreview ? 'blur-sm' : ''
                }`}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                onError={() => handleImageError(item.id)}
              />
            )}
          </div>
        )}
        
        {isVideo && (
          <div className="w-full h-full bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <Play className="h-12 w-12 text-white mx-auto mb-2" />
              <p className="text-white text-sm">Video</p>
            </div>
          </div>
        )}
        
        {isAudio && (
          <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <div className="text-center">
              <Volume2 className="h-12 w-12 text-white mx-auto mb-2" />
              <p className="text-white text-sm">Audio</p>
            </div>
          </div>
        )}
        
        {isText && (
          <div className="w-full h-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center p-4">
            <div className="text-center">
              <FileText className="h-12 w-12 text-white mx-auto mb-2" />
              <p className="text-white text-sm font-medium">Note</p>
              {!isPreview && (
                <p className="text-white text-xs mt-2 line-clamp-3">
                  {item.description}
                </p>
              )}
            </div>
          </div>
        )}
        
        {isDocument && (
          <div className="w-full h-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
            <div className="text-center">
              <File className="h-12 w-12 text-white mx-auto mb-2" />
              <p className="text-white text-sm">Document</p>
            </div>
          </div>
        )}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
          <div className="text-center">
            {getMediaIcon(item.type)}
            <p className="text-white text-sm mt-2">
              {isPreview ? 'Preview' : 'View'}
            </p>
          </div>
        </div>
        
        {/* Preview Badge */}
        {isPreview && (
          <div className="absolute top-2 right-2 z-30">
            <Badge className="bg-orange-500/90 text-white">
              Preview
            </Badge>
          </div>
        )}
        
        {/* Type Badge */}
        <div className="absolute top-2 left-2 z-30">
          <Badge variant="outline" className="bg-black/50 text-white border-white/20">
            {item.type}
          </Badge>
        </div>
      </motion.div>
    )
  }

  if (media.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">{themeConfig.icon}</div>
        <p className="text-lg text-muted-foreground">
          No media content in this capsule yet
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Media Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {media.map((item, index) => renderMediaItem(item, index))}
      </div>
      
      {/* Media Count */}
      <div className="text-center text-sm text-muted-foreground">
        {media.length} item{media.length !== 1 ? 's' : ''} in this capsule
      </div>

      {/* Full Screen Media Viewer */}
      <Dialog open={!!selectedMedia} onOpenChange={closeMedia}>
        <DialogContent className="max-w-4xl w-full h-[90vh] p-0">
          <div className="relative w-full h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={closeMedia}
                >
                  <X className="h-4 w-4" />
                </Button>
                <div>
                  <h3 className="font-semibold">
                    {selectedMedia?.title || 'Untitled'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedMedia?.type} • {currentIndex + 1} of {media.length}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigateMedia('prev')}
                  disabled={media.length <= 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigateMedia('next')}
                  disabled={media.length <= 1}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Media Content */}
            <div className="flex-1 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedMedia?.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-center p-4"
                >
                  {selectedMedia?.type === 'IMAGE' && (
                    <div className="relative w-full h-full">
                      {imageErrors[selectedMedia.id] ? (
                        <div className="w-full h-full flex items-center justify-center">
                          <Alert className="max-w-md">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription>
                              <div className="text-center">
                                <p className="font-medium">Image not found</p>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {selectedMedia.title || 'The media file could not be loaded'}
                                </p>
                              </div>
                            </AlertDescription>
                          </Alert>
                        </div>
                      ) : (
                        <Image
                          src={selectedMedia.url}
                          alt={selectedMedia.title || 'Image'}
                          fill
                          className="object-contain"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                          onError={() => handleImageError(selectedMedia.id)}
                        />
                      )}
                    </div>
                  )}
                  
                  {selectedMedia?.type === 'VIDEO' && (
                    <div className="w-full h-full flex items-center justify-center">
                      {selectedMedia.url ? (
                        <video
                          src={selectedMedia.url}
                          controls
                          className="max-w-full max-h-full"
                          autoPlay={isPlaying}
                          muted={isMuted}
                          onError={() => console.error('Video failed to load:', selectedMedia.url)}
                          onLoadStart={() => console.log('Video loading started')}
                        />
                      ) : (
                        <Alert className="max-w-md">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            <div className="text-center">
                              <p className="font-medium">Video not available</p>
                              <p className="text-sm text-muted-foreground mt-1">
                                {selectedMedia.title || 'The video file could not be loaded'}
                              </p>
                            </div>
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  )}
                  
                  {selectedMedia?.type === 'AUDIO' && (
                    <div className="text-center">
                      <div className="w-64 h-64 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6">
                        <Volume2 className="h-24 w-24 text-white" />
                      </div>
                      {selectedMedia.url ? (
                        <audio
                          src={selectedMedia.url}
                          controls
                          className="w-full max-w-md"
                          onError={() => console.error('Audio failed to load:', selectedMedia.url)}
                        />
                      ) : (
                        <Alert className="max-w-md">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            Audio file not available
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  )}
                  
                  {selectedMedia?.type === 'TEXT' && (
                    <div className="max-w-2xl mx-auto">
                      <Card>
                        <CardContent className="p-6">
                          <div className="prose prose-sm max-w-none">
                            <p className="whitespace-pre-wrap text-lg leading-relaxed">
                              {selectedMedia.description}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                  
                  {selectedMedia?.type === 'DOCUMENT' && (
                    <div className="text-center">
                      <File className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
                      <p className="text-lg font-semibold mb-2">
                        {selectedMedia.title}
                      </p>
                      {selectedMedia.url ? (
                        <Button asChild>
                          <a href={selectedMedia.url} download>
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </a>
                        </Button>
                      ) : (
                        <Alert className="max-w-md">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            Document file not available
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
