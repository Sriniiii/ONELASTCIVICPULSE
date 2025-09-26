import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface PasswordStrengthProps {
  password?: string
}

export const PasswordStrength: React.FC<PasswordStrengthProps> = ({ password = '' }) => {
  const getStrength = () => {
    let score = 0
    if (password.length >= 8) score++
    if (/[A-Z]/.test(password)) score++
    if (/[a-z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    return score
  }

  const strength = getStrength()
  const strengthText = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'][strength]
  const strengthColor = [
    'bg-danger-500',
    'bg-danger-500',
    'bg-warning-500',
    'bg-yellow-500',
    'bg-success-500',
    'bg-success-500'
  ][strength]

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-medium text-text-secondary">Password Strength</span>
        <span className="text-xs font-bold text-text-primary">{strengthText}</span>
      </div>
      <div className="flex space-x-1 h-1.5 rounded-full bg-gray-200">
        {Array.from({ length: 5 }).map((_, index) => (
          <motion.div
            key={index}
            className="flex-1 rounded-full"
            initial={{ scaleX: 0 }}
            animate={{
              scaleX: strength > index ? 1 : 0,
              backgroundColor: strength > index ? strengthColor : 'transparent'
            }}
            transition={{ duration: 0.3 }}
            style={{ transformOrigin: 'left' }}
          />
        ))}
      </div>
    </div>
  )
}
