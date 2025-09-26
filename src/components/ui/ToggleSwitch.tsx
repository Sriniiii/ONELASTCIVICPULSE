import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ToggleSwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

const ToggleSwitch = React.forwardRef<HTMLInputElement, ToggleSwitchProps>(
  ({ label, checked, ...props }, ref) => {
    const id = React.useId()
    return (
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="font-medium text-text-primary cursor-pointer">
          {label}
        </label>
        <div className="relative inline-block">
          <input
            id={id}
            type="checkbox"
            ref={ref}
            checked={checked}
            className="peer sr-only"
            {...props}
          />
          <motion.div
            className={cn(
              "w-12 h-7 rounded-full cursor-pointer transition-colors duration-300",
              checked ? 'bg-primary-500' : 'bg-gray-300'
            )}
          >
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 700, damping: 30 }}
              className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow"
            />
          </motion.div>
        </div>
      </div>
    )
  }
)

ToggleSwitch.displayName = 'ToggleSwitch'

export { ToggleSwitch }
