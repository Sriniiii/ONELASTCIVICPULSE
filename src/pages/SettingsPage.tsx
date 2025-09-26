import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { ToggleSwitch } from '@/components/ui/ToggleSwitch'
import { Button } from '@/components/ui/Button'
import { Bell, Globe, Shield, Trash2 } from 'lucide-react'

const SettingsPage: React.FC = () => {
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    newIssues: true,
    statusUpdates: true,
  })

  const handleToggle = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="page-padding space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-heading text-text-primary">Settings</h1>
        <p className="text-text-secondary">Manage your app preferences and account settings.</p>
      </motion.div>

      <Card>
        <div className="p-6">
          <div className="flex items-center mb-4">
            <Bell size={20} className="mr-3 text-primary-500" />
            <h2 className="text-xl font-bold">Notifications</h2>
          </div>
          <div className="space-y-4">
            <ToggleSwitch
              label="Push Notifications"
              checked={notifications.push}
              onChange={() => handleToggle('push')}
            />
            <ToggleSwitch
              label="Email Notifications"
              checked={notifications.email}
              onChange={() => handleToggle('email')}
            />
            <ToggleSwitch
              label="New Issues in My Area"
              checked={notifications.newIssues}
              onChange={() => handleToggle('newIssues')}
            />
            <ToggleSwitch
              label="Status Updates on My Reports"
              checked={notifications.statusUpdates}
              onChange={() => handleToggle('statusUpdates')}
            />
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <div className="flex items-center mb-4">
            <Globe size={20} className="mr-3 text-secondary-500" />
            <h2 className="text-xl font-bold">Language & Region</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Language</label>
              <select className="w-full p-3 border-2 rounded-xl">
                <option>English</option>
                <option>हिन्दी (Hindi)</option>
              </select>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <div className="flex items-center mb-4">
            <Shield size={20} className="mr-3 text-success-500" />
            <h2 className="text-xl font-bold">Privacy & Data</h2>
          </div>
          <div className="space-y-4">
            <Button variant="outline" className="w-full justify-start">Manage Data Usage</Button>
            <Button variant="outline" className="w-full justify-start">Download My Data</Button>
          </div>
        </div>
      </Card>

      <Card variant="danger">
        <div className="p-6">
          <div className="flex items-center mb-4">
            <Trash2 size={20} className="mr-3 text-danger-500" />
            <h2 className="text-xl font-bold">Account Deletion</h2>
          </div>
          <p className="text-text-secondary mb-4">Permanently delete your account and all associated data. This action cannot be undone.</p>
          <Button variant="danger">Delete My Account</Button>
        </div>
      </Card>
    </div>
  )
}

export default SettingsPage
