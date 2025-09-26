import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral'
  size?: 'sm' | 'md' | 'lg'
  pulse?: boolean
  children: React.ReactNode
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'primary', size = 'md', pulse = false, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-primary-100 text-primary-700 border-primary-200',
      secondary: 'bg-secondary-100 text-secondary-700 border-secondary-200',
      success: 'bg-success-100 text-success-700 border-success-200',
      warning: 'bg-warning-100 text-warning-800 border-warning-200',
      danger: 'bg-danger-100 text-danger-700 border-danger-200',
      neutral: 'bg-gray-100 text-gray-700 border-gray-200'
    }

    const sizes = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3 py-1.5 text-sm',
      lg: 'px-4 py-2 text-base'
    }

    const badgeClasses = cn(
      'inline-flex items-center font-medium rounded-full border transition-all duration-200',
      variants[variant],
      sizes[size],
      pulse && 'animate-pulse-slow',
      className
    )

    return (
      <motion.div
        ref={ref}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={badgeClasses}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

Badge.displayName = "Badge"

export { Badge }
