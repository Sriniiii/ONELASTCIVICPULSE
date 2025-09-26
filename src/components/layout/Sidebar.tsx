import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Home, Map, FileText, User, Settings, HelpCircle, Trophy, Shield, HeartHandshake } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'

interface SidebarItem {
  id: string
  label: string
  icon: React.ReactNode
  section?: 'main' | 'gamification' | 'account' | 'role'
}

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  activeItem?: string
  onItemClick: (itemId: string) => void
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeItem, onItemClick }) => {
  const { profile } = useAuth()
  const userRole = profile?.role || 'Citizen'

  const sidebarItems: SidebarItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home size={20} />, section: 'main' },
    { id: 'map', label: 'Interactive Map', icon: <Map size={20} />, section: 'main' },
    { id: 'issues', label: 'Issues', icon: <FileText size={20} />, section: 'main' },
    { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy size={20} />, section: 'gamification'},
    { id: 'profile', label: 'Profile', icon: <User size={20} />, section: 'account' },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} />, section: 'account' },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle size={20} />, section: 'account' },
    { id: 'authority', label: 'Authority Panel', icon: <Shield size={20} />, section: 'role' },
    { id: 'ngo', label: 'NGO Panel', icon: <HeartHandshake size={20} />, section: 'role' },
  ]

  const handleItemClick = (itemId: string) => {
    onItemClick(itemId)
    onClose()
  }

  const sections = {
    main: sidebarItems.filter(item => item.section === 'main'),
    gamification: sidebarItems.filter(item => item.section === 'gamification'),
    account: sidebarItems.filter(item => item.section === 'account'),
    role: sidebarItems.filter(item => item.section === 'role' && item.id.includes(userRole.toLowerCase())),
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 h-full w-80 bg-white shadow-2xl z-50 lg:relative lg:shadow-none lg:flex lg:flex-col"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b-2 border-primary-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">CP</span>
                  </div>
                  <div>
                    <h2 className="font-heading font-bold text-xl text-text-primary">Civic Pulse</h2>
                    <p className="text-sm text-text-secondary">Dashboard</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={onClose} className="lg:hidden">
                  <X size={20} />
                </Button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 py-6 overflow-y-auto">
                {Object.entries(sections).map(([section, items]) => (
                  items.length > 0 && (
                    <div key={section} className="px-4 mb-8">
                      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
                        {section}
                      </h3>
                      <div className="space-y-2">
                        {items.map((item) => (
                          <motion.button
                            key={item.id}
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleItemClick(item.id)}
                            className={cn(
                              "w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-left",
                              activeItem === item.id
                                ? "bg-primary-500 text-white shadow-glow-primary"
                                : "text-text-secondary hover:text-primary-500 hover:bg-primary-50"
                            )}
                          >
                            {item.icon}
                            <span className="font-medium">{item.label}</span>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )
                ))}
              </nav>

              {/* Footer */}
              <div className="p-6 border-t-2 border-gray-100 mt-auto">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-secondary-500 rounded-full flex items-center justify-center">
                    <User size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">{profile?.fullName || 'Guest'}</p>
                    <p className="text-sm text-text-secondary">{profile?.role || 'Citizen'}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
