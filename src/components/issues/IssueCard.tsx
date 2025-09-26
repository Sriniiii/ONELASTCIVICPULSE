import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { IssueWithDetails, IssuePriority, IssueStatus } from '@/types'
import { MapPin, Clock, ThumbsUp, MessageSquare } from 'lucide-react'

interface IssueCardProps {
  issue: IssueWithDetails
}

export const getStatusColor = (status: IssueStatus) => {
  const map: Record<IssueStatus, 'success' | 'warning' | 'primary' | 'danger'> = {
    Resolved: 'success',
    'In Progress': 'warning',
    Reported: 'primary',
    Rejected: 'danger',
  }
  return map[status]
}

export const getPriorityColor = (priority: IssuePriority) => {
  const map: Record<IssuePriority, 'danger' | 'warning' | 'success'> = {
    High: 'danger',
    Medium: 'warning',
    Low: 'success',
  }
  return map[priority]
}

export const IssueCard: React.FC<IssueCardProps> = ({ issue }) => {
  // A simple way to parse PostGIS point: "POINT(lng lat)"
  const locationString = issue.location as string || ''
  const parts = locationString.replace('POINT(', '').replace(')', '').split(' ')
  const address = `Location: ${parts[1]}, ${parts[0]}` // lat, lng

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -5 }}
    >
      <Link to={`/issue/${issue.id}`}>
        <Card variant={getStatusColor(issue.status)} hoverable className="p-0 overflow-hidden">
          <div className="flex">
            <img
              src={issue.image_urls?.[0] || 'https://img-wrapper.vercel.app/image?url=https://placehold.co/150x150'}
              alt={issue.title}
              className="w-1/3 h-48 object-cover"
            />
            <div className="p-4 flex-1 flex flex-col min-w-0">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold font-heading text-lg text-text-primary leading-tight truncate">
                  {issue.title}
                </h3>
                <Badge variant={getPriorityColor(issue.priority)} size="sm">{issue.priority}</Badge>
              </div>
              
              <div className="flex items-center text-sm text-text-secondary mb-3">
                <MapPin size={14} className="mr-2 flex-shrink-0" />
                <span className="truncate">{address}</span>
              </div>

              <div className="flex items-center text-sm text-text-secondary mb-4">
                <Clock size={14} className="mr-2" />
                <span>{new Date(issue.created_at).toLocaleDateString()}</span>
              </div>

              <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <span className="flex items-center">
                    <ThumbsUp size={14} className="mr-1.5 text-primary-500" /> {issue.upvotes?.[0]?.count || 0}
                  </span>
                  <span className="flex items-center">
                    <MessageSquare size={14} className="mr-1.5 text-secondary-500" /> {issue.comments?.[0]?.count || 0}
                  </span>
                </div>
                <Badge variant={getStatusColor(issue.status)}>{issue.status}</Badge>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}
