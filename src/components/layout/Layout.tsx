import React, { useState } from 'react'
import { Header } from './Header'
import { BottomNavigation } from './BottomNavigation'
import { Sidebar } from './Sidebar'
import { FloatingActionButton } from '@/components/ui/FloatingActionButton'

interface LayoutProps {
  children: React.ReactNode
  activeTab?: string
  onTabChange?: (tabId: string) => void
  showFAB?: boolean
  onFABClick?: () => void
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  activeTab = 'dashboard',
  onTabChange = () => {},
  showFAB = true,
  onFABClick = () => {}
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleMenuClick = () => {
    setSidebarOpen(true)
  }

  const handleSidebarClose = () => {
    setSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex">
        <Sidebar
          isOpen={true}
          onClose={() => {}}
          activeItem={activeTab}
          onItemClick={onTabChange}
        />
      </div>

      {/* Mobile Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={handleSidebarClose}
        activeItem={activeTab}
        onItemClick={onTabChange}
      />

      {/* Main Content */}
      <div className="lg:ml-80">
        <Header onMenuClick={handleMenuClick} notificationCount={3} />
        
        <main className="pb-20 lg:pb-8">
          {children}
        </main>
        
        {/* Mobile Bottom Navigation */}
        <div className="lg:hidden">
          <BottomNavigation activeTab={activeTab} onTabChange={onTabChange} />
        </div>

        {/* Floating Action Button */}
        {showFAB && activeTab !== 'report' && (
          <FloatingActionButton onClick={onFABClick} />
        )}
      </div>
    </div>
  )
}
