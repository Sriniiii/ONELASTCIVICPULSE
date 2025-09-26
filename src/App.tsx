import React from 'react'
import { useLocation, useNavigate, Outlet } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { PWAPrompt } from '@/components/pwa/PWAPrompt'

function App() {
  const location = useLocation()
  const navigate = useNavigate()

  // Extract the first part of the path as the active tab, default to 'dashboard'
  const activeTab = location.pathname.split('/')[1] || 'dashboard'

  const handleTabChange = (tabId: string) => {
    navigate(`/${tabId}`)
  }

  const handleFABClick = () => {
    navigate('/report')
  }

  return (
    <>
      <Layout
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onFABClick={handleFABClick}
      >
        <Outlet />
      </Layout>
      <PWAPrompt />
    </>
  )
}

export default App
