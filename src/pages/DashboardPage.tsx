import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SkeletonLoader } from '@/components/ui/SkeletonLoader'
import { IssueWithDetails } from '@/types'
import { getIssues, subscribeToAllIssues } from '@/services/issueService'
import { getStatusColor, getPriorityColor } from '@/components/issues/IssueCard'
import { 
  TrendingUp, 
  MapPin, 
  Clock, 
  Users, 
  CheckCircle,
  AlertTriangle,
  PlusCircle
} from 'lucide-react'

const DashboardPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [issues, setIssues] = useState<IssueWithDetails[]>([])

  useEffect(() => {
    const fetchAndSetIssues = async () => {
      const { data } = await getIssues()
      if (data) {
        setIssues(data)
      }
      setIsLoading(false)
    }
    fetchAndSetIssues()

    const channel = subscribeToAllIssues(() => {
      // Refetch on any change
      fetchAndSetIssues()
    })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const stats = [
    { 
      label: 'Total Reports', 
      value: issues.length, 
      icon: <PlusCircle size={24} />,
      color: 'primary' as const 
    },
    { 
      label: 'Resolved Issues', 
      value: issues.filter(i => i.status === 'Resolved').length, 
      icon: <CheckCircle size={24} />,
      color: 'success' as const 
    },
    { 
      label: 'Pending Issues', 
      value: issues.filter(i => i.status !== 'Resolved').length, 
      icon: <Clock size={24} />,
      color: 'warning' as const 
    },
    { 
      label: 'Active Users', 
      value: '5,678', // This would come from another query
      icon: <Users size={24} />,
      color: 'secondary' as const 
    },
  ]

  const recentIssues = issues.slice(0, 3)

  return (
    <div className="page-padding space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <h1 className="text-4xl font-heading font-bold text-gradient mb-2">
          Welcome to Civic Pulse
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Building better communities together. Report civic issues, track progress, and make a difference in your neighborhood.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card variant={stat.color} hoverable className="p-6">
              {isLoading ? (
                <SkeletonLoader lines={3} />
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-2xl bg-${stat.color}-100`}>
                      <div className={`text-${stat.color}-500`}>
                        {stat.icon}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-text-primary mb-1">
                    {stat.value}
                  </h3>
                  <p className="text-text-secondary font-medium">
                    {stat.label}
                  </p>
                </>
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-heading font-bold text-text-primary">
              Recent Issues
            </h2>
            <Badge variant="primary">Live Updates</Badge>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              <SkeletonLoader lines={3} />
            ) : recentIssues.map((issue, index) => (
              <motion.div
                key={issue.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center space-x-4 p-4 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-all duration-200 cursor-pointer"
              >
                <img 
                  src={issue.image_urls?.[0]} 
                  alt={issue.title}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-text-primary mb-1 truncate">
                    {issue.title}
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-text-secondary mb-2">
                    <MapPin size={14} />
                    <span className="truncate">{issue.location as string}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={getStatusColor(issue.status)} size="sm">
                      {issue.status}
                    </Badge>
                    <Badge variant={getPriorityColor(issue.priority)} size="sm">
                      {issue.priority}
                    </Badge>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center text-sm text-text-secondary">
                    <Clock size={14} className="mr-1" />
                    {new Date(issue.created_at).toLocaleDateString()}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <Card variant="primary" hoverable className="p-6 text-center">
          <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <PlusCircle size={32} className="text-primary-500" />
          </div>
          <h3 className="font-heading font-bold text-lg text-text-primary mb-2">
            Report an Issue
          </h3>
          <p className="text-text-secondary">
            Capture and report civic problems in your area
          </p>
        </Card>

        <Card variant="secondary" hoverable className="p-6 text-center">
          <div className="w-16 h-16 bg-secondary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <MapPin size={32} className="text-secondary-500" />
          </div>
          <h3 className="font-heading font-bold text-lg text-text-primary mb-2">
            Explore Map
          </h3>
          <p className="text-text-secondary">
            View issues around your neighborhood
          </p>
        </Card>

        <Card variant="success" hoverable className="p-6 text-center">
          <div className="w-16 h-16 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={32} className="text-success-500" />
          </div>
          <h3 className="font-heading font-bold text-lg text-text-primary mb-2">
            Track Progress
          </h3>
          <p className="text-text-secondary">
            Monitor resolution status of reported issues
          </p>
        </Card>
      </motion.div>
    </div>
  )
}

export default DashboardPage
