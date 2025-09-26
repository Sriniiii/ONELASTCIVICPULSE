import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'primary'
  hoverable?: boolean
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, variant = 'default', hoverable = false, ...props }, ref) => {
    const borderColors = {
      default: 'border-l-gray-300',
      success: 'border-l-success-500',
      warning: 'border-l-warning-500',
      danger: 'border-l-danger-500',
      primary: 'border-l-primary-500'
    }

    const hoverGlow = {
      default: 'hover:shadow-lg',
      success: 'hover:shadow-glow-success',
      warning: 'hover:shadow-lg',
      danger: 'hover:shadow-glow-danger',
      primary: 'hover:shadow-glow-primary'
    }

    const cardClasses = cn(
      "bg-white rounded-2xl shadow-lg border-l-4 transition-all duration-300",
      borderColors[variant],
      hoverable && `cursor-pointer transform hover:scale-105 ${hoverGlow[variant]}`,
      className
    )

    if (hoverable) {
      return (
        <motion.div
          ref={ref}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={cardClasses}
          {...props}
        >
          {children}
        </motion.div>
      )
    }

    return (
      <div ref={ref} className={cardClasses} {...props}>
        {children}
      </div>
    )
  }
)

Card.displayName = "Card"

export { Card }
