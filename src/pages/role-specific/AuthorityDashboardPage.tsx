import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Shield } from 'lucide-react'

const AuthorityDashboardPage: React.FC = () => {
  return (
    <div className="page-padding space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center space-x-3">
          <Shield size={32} className="text-secondary-500" />
          <h1 className="text-3xl font-bold font-heading text-text-primary">Authority Dashboard</h1>
        </div>
        <p className="text-text-secondary">Manage and resolve civic issues in your jurisdiction.</p>
      </motion.div>

      <Card className="p-8 text-center">
        <h2 className="text-xl font-bold">Under Construction</h2>
        <p className="text-text-secondary mt-2">This dashboard for municipal authorities is currently being developed.</p>
      </Card>
    </div>
  )
}

export default AuthorityDashboardPage
