import React from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FABProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode
  size?: 'md' | 'lg'
  variant?: 'primary' | 'secondary'
}

const FloatingActionButton = React.forwardRef<HTMLButtonElement, FABProps>(
  ({ className, icon = <Plus size={24} />, size = 'lg', variant = 'primary', ...props }, ref) => {
    const variants = {
      primary: 'bg-primary-500 hover:bg-primary-600 text-white shadow-glow-primary',
      secondary: 'bg-secondary-500 hover:bg-secondary-600 text-white shadow-glow-secondary'
    }

    const sizes = {
      md: 'w-12 h-12',
      lg: 'w-16 h-16'
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={cn(
          "fixed bottom-6 right-6 rounded-full shadow-2xl",
          "flex items-center justify-center",
          "transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary-300",
          "z-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        <motion.div
          whileHover={{ rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          {icon}
        </motion.div>
      </motion.button>
    )
  }
)

FloatingActionButton.displayName = "FloatingActionButton"

export { FloatingActionButton }
