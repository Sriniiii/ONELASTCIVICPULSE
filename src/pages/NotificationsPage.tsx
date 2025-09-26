import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { CheckCheck, Settings } from 'lucide-react'
import { Link } from 'react-router-dom'

const notifications = [
  { id: 1, type: 'status_update', title: 'Issue Resolved: "Broken Streetlight"', time: '2 hours ago', read: false },
  { id: 2, type: 'new_comment', title: 'New comment on "Pothole on MG Road"', time: '5 hours ago', read: false },
  { id: 3, type: 'new_issue', title: 'New issue reported in your area: "Garbage Overflow"', time: '1 day ago', read: true },
  { id: 4, type: 'badge_unlocked', title: 'You unlocked the "Community Helper" badge!', time: '2 days ago', read: true },
]

const NotificationIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'status_update': return <Badge variant="success">✓</Badge>
    case 'new_comment': return <Badge variant="secondary">💬</Badge>
    case 'new_issue': return <Badge variant="primary">📍</Badge>
    case 'badge_unlocked': return <Badge variant="warning">🏆</Badge>
    default: return <Badge variant="neutral">🔔</Badge>
  }
}

const NotificationsPage: React.FC = () => {
  return (
    <div className="page-padding space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-heading text-text-primary">Notifications</h1>
          <p className="text-text-secondary">Your recent account activity.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <CheckCheck size={16} className="mr-2" />
              Mark all as read
            </Button>
            <Button asChild variant="ghost" size="sm">
                <Link to="/settings">
                    <Settings size={16} />
                </Link>
            </Button>
        </div>
      </motion.div>

      <Card className="p-0">
        <div className="divide-y divide-gray-100">
          {notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 flex items-start space-x-4 hover:bg-gray-50 ${!notification.read ? 'bg-primary-50' : ''}`}
            >
              <NotificationIcon type={notification.type} />
              <div className="flex-1">
                <p className="font-medium text-text-primary">{notification.title}</p>
                <p className="text-sm text-text-secondary">{notification.time}</p>
              </div>
              {!notification.read && <div className="w-2.5 h-2.5 bg-primary-500 rounded-full self-center" />}
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default NotificationsPage
