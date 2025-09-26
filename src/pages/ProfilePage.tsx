import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { User, Mail, Phone, Edit, LogOut, Shield, Award, Star, Zap } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const ProfilePage: React.FC = () => {
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    const { error } = await signOut()
    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Logged out successfully.')
      navigate('/login')
    }
  }

  const stats = {
    reports: 28,
    resolved: 22,
    upvotes: 450,
  }

  const badges = [
    { name: 'First Report', icon: <Star size={24} />, color: 'warning' },
    { name: 'Community Helper', icon: <Award size={24} />, color: 'primary' },
    { name: 'Power Reporter', icon: <Zap size={24} />, color: 'secondary' },
  ]

  return (
    <div className="page-padding space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-heading text-text-primary">My Profile</h1>
        <p className="text-text-secondary">Manage your account and view your activity.</p>
      </motion.div>

      <Card className="p-8">
        <div className="flex flex-col md:flex-row items-center md:space-x-8">
          <motion.div whileHover={{ scale: 1.1 }}>
            <img src={`https://i.pravatar.cc/150?u=${user?.email}`} alt={profile?.fullName} className="w-32 h-32 rounded-full shadow-lg border-4 border-primary-500" />
          </motion.div>
          <div className="mt-6 md:mt-0 text-center md:text-left">
            <h2 className="text-3xl font-bold text-text-primary">{profile?.fullName}</h2>
            <Badge variant="secondary" size="lg" className="mt-2">
              <Shield size={14} className="mr-2" />
              {profile?.role}
            </Badge>
            <div className="mt-4 flex flex-col md:flex-row md:space-x-6 text-text-secondary">
              <span className="flex items-center justify-center md:justify-start"><Mail size={16} className="mr-2" />{user?.email}</span>
              {user?.phone && <span className="flex items-center justify-center md:justify-start mt-2 md:mt-0"><Phone size={16} className="mr-2" />{user.phone}</span>}
            </div>
          </div>
          <div className="md:ml-auto mt-6 md:mt-0">
            <Button variant="outline"><Edit size={16} className="mr-2" /> Edit Profile</Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card variant="primary" className="p-6 text-center">
          <h3 className="text-4xl font-bold text-primary-600">{stats.reports}</h3>
          <p className="text-text-secondary font-medium">Reports Submitted</p>
        </Card>
        <Card variant="success" className="p-6 text-center">
          <h3 className="text-4xl font-bold text-success-600">{stats.resolved}</h3>
          <p className="text-text-secondary font-medium">Issues Resolved</p>
        </Card>
        <Card variant="warning" className="p-6 text-center">
          <h3 className="text-4xl font-bold text-warning-700">{stats.upvotes}</h3>
          <p className="text-text-secondary font-medium">Total Upvotes</p>
        </Card>
      </div>

      <Card>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4">My Badges</h3>
          <div className="flex flex-wrap gap-4">
            {badges.map(badge => (
              <div key={badge.name} className="text-center">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center bg-${badge.color}-100 text-${badge.color}-500`}>
                  {badge.icon}
                </div>
                <p className="mt-2 text-sm font-medium text-text-secondary">{badge.name}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
      
      <div className="text-center">
        <Button variant="danger" size="lg" onClick={handleSignOut}>
          <LogOut size={18} className="mr-2" />
          Log Out
        </Button>
      </div>
    </div>
  )
}

export default ProfilePage
