
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Send, MessageCircle, User, Clock } from 'lucide-react'
import { Comment } from '@/lib/types'
import { formatDate } from '@/lib/utils'

interface CommentsSectionProps {
  capsuleId: string
  comments: Comment[]
  canComment: boolean
}

export function CommentsSection({ 
  capsuleId, 
  comments, 
  canComment 
}: CommentsSectionProps) {
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(false)
  const [commentsData, setCommentsData] = useState(comments)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || loading) return

    setLoading(true)
    
    try {
      const response = await fetch(`/api/capsules/${capsuleId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newComment.trim() })
      })

      if (response.ok) {
        const { comment } = await response.json()
        setCommentsData([comment, ...commentsData])
        setNewComment('')
      }
    } catch (error) {
      console.error('Error posting comment:', error)
    } finally {
      setLoading(false)
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MessageCircle className="h-5 w-5" />
          <span>Comments</span>
          <Badge variant="outline">{commentsData.length}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add Comment Form */}
        {canComment && (
          <form onSubmit={handleSubmit} className="space-y-3">
            <Textarea
              placeholder="Share your thoughts about this capsule..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-20"
              disabled={loading}
            />
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={!newComment.trim() || loading}
                size="sm"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span className="ml-2">Post Comment</span>
              </Button>
            </div>
          </form>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          {commentsData.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No comments yet</p>
              {canComment && (
                <p className="text-sm">Be the first to share your thoughts!</p>
              )}
            </div>
          ) : (
            commentsData.map((comment, index) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex space-x-3"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src="" alt={comment.user?.name || 'User'} />
                  <AvatarFallback className="text-xs">
                    {getInitials(comment.user?.name || 'U')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-sm">
                      {comment.user?.name || 'Anonymous'}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="text-sm whitespace-pre-wrap">
                      {comment.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
