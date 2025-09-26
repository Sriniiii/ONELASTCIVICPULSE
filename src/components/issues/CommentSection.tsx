import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/hooks/useAuth'
import { addComment, getCommentsByIssueId, subscribeToComments } from '@/services/issueService'
import { CommentWithProfile } from '@/types'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Send } from 'lucide-react'
import { SkeletonLoader } from '../ui/SkeletonLoader'

interface CommentSectionProps {
  issueId: string
}

export const CommentSection: React.FC<CommentSectionProps> = ({ issueId }) => {
  const [comments, setComments] = useState<CommentWithProfile[]>([])
  const [newComment, setNewComment] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isPosting, setIsPosting] = useState(false)
  const { user, profile } = useAuth()

  useEffect(() => {
    const fetchComments = async () => {
      setIsLoading(true)
      const { data } = await getCommentsByIssueId(issueId)
      if (data) {
        setComments(data)
      }
      setIsLoading(false)
    }
    fetchComments()

    const channel = subscribeToComments(issueId, (payload) => {
      if (payload.eventType === 'INSERT') {
        const newCommentPayload = payload.new as Tables<'comments'>
        // To show the profile, we'd ideally get it from the payload or refetch.
        // For now, let's optimistically add it with the current user's profile.
        const optimisticComment: CommentWithProfile = {
          ...newCommentPayload,
          profiles: {
            full_name: profile?.fullName || 'You',
            avatar_url: profile?.avatarUrl || `https://i.pravatar.cc/150?u=${user?.id}`
          }
        }
        setComments(prev => [...prev, optimisticComment])
      }
    })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [issueId, profile, user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !user) return
    
    setIsPosting(true)
    await addComment({
      issue_id: issueId,
      user_id: user.id,
      content: newComment,
    })
    setNewComment('')
    setIsPosting(false)
  }

  return (
    <div className="mt-8 pt-6 border-t">
      <h3 className="font-bold text-lg mb-4">Comments ({comments.length})</h3>
      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {isLoading ? (
          <SkeletonLoader lines={3} />
        ) : (
          <AnimatePresence>
            {comments.map((comment, index) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start space-x-3"
              >
                <img
                  src={comment.profiles?.avatar_url || `https://i.pravatar.cc/150?u=${comment.user_id}`}
                  alt={comment.profiles?.full_name || 'User'}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1 bg-gray-100 rounded-xl p-3">
                  <p className="font-semibold text-sm text-text-primary">{comment.profiles?.full_name}</p>
                  <p className="text-text-secondary">{comment.content}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="mt-6 flex space-x-3">
        <Input
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          disabled={isPosting}
        />
        <Button type="submit" isLoading={isPosting} disabled={!newComment.trim()}>
          <Send size={16} />
        </Button>
      </form>
    </div>
  )
}
