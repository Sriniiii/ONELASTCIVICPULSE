import React, { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getIssueById, toggleUpvote } from '@/services/issueService'
import { IssueWithDetails } from '@/types'
import { useAuth } from '@/hooks/useAuth'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SkeletonLoader } from '@/components/ui/SkeletonLoader'
import { getStatusColor, getPriorityColor } from '@/components/issues/IssueCard'
import { CommentSection } from '@/components/issues/CommentSection'
import { ShareButtons } from '@/components/issues/ShareButtons'
import {
  MapPin, Clock, User, ThumbsUp, MessageSquare, Flag, ArrowLeft
} from 'lucide-react'

const StatusTimeline: React.FC<{ status: string }> = ({ status }) => {
  const statuses = ['Reported', 'In Progress', 'Resolved']
  const currentIndex = statuses.indexOf(status)

  return (
    <div className="flex justify-between items-center">
      {statuses.map((s, i) => (
        <React.Fragment key={s}>
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${i <= currentIndex ? 'bg-success-500 border-success-600 text-white' : 'bg-gray-200 border-gray-300'}`}>
              {i <= currentIndex && '✓'}
            </div>
            <p className={`mt-2 text-xs font-bold ${i <= currentIndex ? 'text-success-700' : 'text-text-secondary'}`}>{s}</p>
          </div>
          {i < statuses.length - 1 && (
            <div className={`flex-1 h-1 mx-2 ${i < currentIndex ? 'bg-success-500' : 'bg-gray-200'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

const IssueDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const [issue, setIssue] = useState<IssueWithDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchIssue = useCallback(async () => {
    if (!id) return
    const { data } = await getIssueById(id, user?.id)
    if (data) {
      setIssue(data)
    }
    setIsLoading(false)
  }, [id, user])

  useEffect(() => {
    fetchIssue()
  }, [fetchIssue])

  const handleUpvote = async () => {
    if (!id || !user || !issue) return
    
    // Optimistic update
    const originalIssue = { ...issue }
    setIssue(prev => {
      if (!prev) return null
      const newUpvoteCount = prev.currentUserHasUpvoted ? (prev.upvotes[0].count || 1) - 1 : (prev.upvotes[0].count || 0) + 1
      return {
        ...prev,
        currentUserHasUpvoted: !prev.currentUserHasUpvoted,
        upvotes: [{ count: newUpvoteCount }]
      }
    })

    await toggleUpvote(id, user.id)
    // Refetch to ensure consistency, or handle error by reverting optimistic update
  }

  if (isLoading) {
    return (
      <div className="page-padding">
        <SkeletonLoader height={400} />
      </div>
    )
  }

  if (!issue) {
    return (
      <div className="page-padding text-center">
        <h1 className="text-2xl font-bold">Issue not found</h1>
        <p className="text-text-secondary">The issue you are looking for does not exist.</p>
        <Button asChild className="mt-4">
          <Link to="/issues">Go to Issues List</Link>
        </Button>
      </div>
    )
  }
  
  const locationString = issue.location as string || ''
  const address = `Location: ${locationString.replace('POINT(', '').replace(')', '').split(' ').reverse().join(', ')}`

  return (
    <div className="page-padding space-y-6">
      <Link to="/issues" className="flex items-center text-primary-500 font-medium mb-4">
        <ArrowLeft size={18} className="mr-2" />
        Back to Issues
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="p-6">
          <div className="flex flex-col md:flex-row md:space-x-8">
            <div className="md:w-1/2">
              <motion.img
                src={issue.image_urls?.[0]}
                alt={issue.title}
                className="w-full h-auto rounded-2xl shadow-lg object-cover"
                layoutId={`issue-image-${issue.id}`}
              />
            </div>
            <div className="md:w-1/2 mt-6 md:mt-0">
              <div className="flex items-center justify-between mb-2">
                <Badge variant={getPriorityColor(issue.priority)} size="lg">{issue.priority} Priority</Badge>
                <Badge variant="secondary">{issue.category}</Badge>
              </div>
              <h1 className="text-3xl font-bold font-heading text-text-primary mb-4">{issue.title}</h1>
              <div className="flex items-center text-text-secondary mb-2">
                <MapPin size={16} className="mr-2" /> {address}
              </div>
              <div className="flex items-center text-text-secondary mb-4">
                <Clock size={16} className="mr-2" /> Reported on {new Date(issue.created_at).toLocaleDateString()}
              </div>
              <div className="flex items-center text-text-secondary mb-6">
                <User size={16} className="mr-2" /> Reported by {issue.reporter?.full_name || 'Anonymous'}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <Button onClick={handleUpvote} variant={issue.currentUserHasUpvoted ? 'primary' : 'outline'}>
                  <ThumbsUp size={16} className="mr-2" /> Upvote ({issue.upvotes?.[0]?.count || 0})
                </Button>
                <Button variant="secondary"><MessageSquare size={16} className="mr-2" /> Comment ({issue.comments?.[0]?.count || 0})</Button>
                <ShareButtons url={window.location.href} title={issue.title} />
                <Button variant="ghost" className="text-danger-500"><Flag size={16} /></Button>
              </div>

              <h3 className="font-bold text-lg mb-2">Status</h3>
              <StatusTimeline status={issue.status} />
            </div>
          </div>
          <div className="mt-8 pt-6 border-t">
            <h3 className="font-bold text-lg mb-2">Description</h3>
            <p className="text-text-secondary">{issue.description}</p>
          </div>
          <CommentSection issueId={issue.id} />
        </Card>
      </motion.div>
    </div>
  )
}

export default IssueDetailPage
