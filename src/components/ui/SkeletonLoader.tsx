import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular'
  width?: string | number
  height?: string | number
  lines?: number
}

const SkeletonLoader = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = 'rectangular', width, height, lines = 1, ...props }, ref) => {
    const baseClasses = "bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse"
    
    const variants = {
      text: "rounded h-4",
      circular: "rounded-full",
      rectangular: "rounded-lg"
    }

    if (variant === 'text' && lines > 1) {
      return (
        <div ref={ref} className={cn("space-y-2", className)} {...props}>
          {Array.from({ length: lines }).map((_, index) => (
            <motion.div
              key={index}
              className={cn(baseClasses, variants.text)}
              style={{ width: index === lines - 1 ? '60%' : '100%' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            />
          ))}
        </div>
      )
    }

    return (
      <motion.div
        ref={ref}
        className={cn(baseClasses, variants[variant], className)}
        style={{ width, height }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        {...props}
      />
    )
  }
)

SkeletonLoader.displayName = "SkeletonLoader"

export { SkeletonLoader }
