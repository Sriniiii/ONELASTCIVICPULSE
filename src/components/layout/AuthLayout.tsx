import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center page-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 justify-center"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">CP</span>
              </div>
              <div>
                <h1 className="font-heading font-bold text-3xl text-text-primary">
                  Civic Pulse
                </h1>
              </div>
            </motion.div>
          </Link>
          <h2 className="text-2xl font-bold font-heading text-text-primary mt-6">{title}</h2>
          <p className="text-text-secondary">{subtitle}</p>
        </div>
        
        <Card className="p-8">
          {children}
        </Card>
      </motion.div>
    </div>
  )
}
