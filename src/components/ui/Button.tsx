import React from 'react'
import { motion } from 'framer-motion'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  isLoading?: boolean
  children: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, children, disabled, asChild = false, ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center font-heading font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
    
    const variants = {
      primary: "bg-primary-500 hover:bg-primary-600 text-white focus:ring-primary-500 shadow-lg hover:shadow-glow-primary",
      secondary: "bg-secondary-500 hover:bg-secondary-600 text-white focus:ring-secondary-500 shadow-lg hover:shadow-glow-secondary",
      success: "bg-success-500 hover:bg-success-600 text-white focus:ring-success-500 shadow-lg hover:shadow-glow-success",
      warning: "bg-warning-500 hover:bg-warning-600 text-text-primary focus:ring-warning-500 shadow-lg",
      danger: "bg-danger-500 hover:bg-danger-600 text-white focus:ring-danger-500 shadow-lg hover:shadow-glow-danger",
      outline: "border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white focus:ring-primary-500",
      ghost: "text-primary-500 hover:bg-primary-50 focus:ring-primary-500"
    }
    
    const sizes = {
      sm: "px-3 py-1.5 text-sm rounded-lg min-h-[36px]",
      md: "px-4 py-2 text-base rounded-xl min-h-[44px]",
      lg: "px-6 py-3 text-lg rounded-2xl min-h-[52px]",
      xl: "px-8 py-4 text-xl rounded-2xl min-h-[60px]"
    }

    const buttonClasses = cn(baseClasses, variants[variant], sizes[size], className)

    const Comp = asChild ? Slot : motion.button;

    if (asChild) {
      return (
        <Slot className={buttonClasses} ref={ref} {...props}>
          {children}
        </Slot>
      )
    }

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        whileHover={{ scale: 1.02 }}
        className={buttonClasses}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <motion.div
            className="mr-2"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
          </motion.div>
        )}
        {children}
      </motion.button>
    )
  }
)

Button.displayName = "Button"

export { Button }
