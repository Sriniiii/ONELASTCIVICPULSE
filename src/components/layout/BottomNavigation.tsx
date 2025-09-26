import React from 'react'
import { motion } from 'framer-motion'
import { Home, Map, Plus, List, User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  isCenter?: boolean
}

interface BottomNavigationProps {
  activeTab: string
  onTabChange: (tabId: string) => void
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home size={20} /> },
    { id: 'map', label: 'Map', icon: <Map size={20} /> },
    { id: 'report', label: 'Report', icon: <Plus size={24} />, isCenter: true },
    { id: 'issues', label: 'Issues', icon: <List size={20} /> },
    { id: 'profile', label: 'Profile', icon: <User size={20} /> },
  ]

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-primary-500 shadow-2xl z-50"
    >
      <div className="flex items-center justify-around py-2 px-4">
        {navItems.map((item) => {
          const isActive = activeTab === item.id

          if (item.isCenter) {
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onTabChange(item.id)}
                className="relative flex flex-col items-center justify-center w-16 h-16 bg-primary-500 rounded-full shadow-glow-primary -mt-6"
              >
                <div className="text-white">
                  {item.icon}
                </div>
                <span className="absolute -bottom-8 text-xs font-medium text-primary-500">
                  {item.label}
                </span>
              </motion.button>
            )
          }

          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all duration-200 min-h-[60px]",
                isActive
                  ? "text-primary-500 bg-primary-50"
                  : "text-text-secondary hover:text-primary-500 hover:bg-primary-50"
              )}
            >
              <div className="mb-1">
                {item.icon}
              </div>
              <span className="text-xs font-medium">
                {item.label}
              </span>
              
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -bottom-1 w-8 h-1 bg-primary-500 rounded-full"
                />
              )}
            </motion.button>
          )
        })}
      </div>
    </motion.nav>
  )
}
