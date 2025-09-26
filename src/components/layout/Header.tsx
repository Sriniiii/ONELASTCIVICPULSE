import React from 'react'
import { motion } from 'framer-motion'
import { Bell, User, Menu } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

interface HeaderProps {
  onMenuClick?: () => void
  notificationCount?: number
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, notificationCount = 3 }) => {
  const { profile } = useAuth()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-white shadow-lg border-b-4 border-primary-500 sticky top-0 z-40"
    >
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onMenuClick}
              className="lg:hidden"
            >
              <Menu size={20} />
            </Button>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <Link to="/dashboard" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">CP</span>
                </div>
                <div>
                  <h1 className="font-heading font-bold text-xl text-text-primary">
                    Civic Pulse
                  </h1>
                  <p className="text-xs text-text-secondary hidden sm:block">
                    Building Better Communities
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-2">
            {/* Notifications */}
            <motion.div className="relative">
              <Button asChild variant="ghost" size="sm" className="relative">
                <Link to="/notifications">
                  <Bell size={20} />
                  {notificationCount > 0 && (
                    <Badge
                      variant="danger"
                      size="sm"
                      className="absolute -top-1 -right-1 min-w-[20px] h-5 rounded-full flex items-center justify-center p-0"
                    >
                      {notificationCount > 99 ? '99+' : notificationCount}
                    </Badge>
                  )}
                </Link>
              </Button>
            </motion.div>

            {/* User Avatar */}
            <Button asChild variant="ghost" size="sm" className="flex items-center space-x-2">
              <Link to="/profile">
                <div className="w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <span className="hidden sm:block text-text-primary font-medium">
                  {profile?.fullName || 'Guest'}
                </span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
