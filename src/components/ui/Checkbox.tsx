import React from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, ...props }, ref) => {
    const id = React.useId()
    return (
      <div className="flex items-center">
        <input
          type="checkbox"
          id={id}
          ref={ref}
          className="peer hidden"
          {...props}
        />
        <label
          htmlFor={id}
          className={cn(
            "flex items-center justify-center w-5 h-5 border-2 rounded-md cursor-pointer transition-all duration-200",
            "border-gray-300 peer-checked:bg-primary-500 peer-checked:border-primary-500",
            "peer-focus:ring-2 peer-focus:ring-primary-300",
            className
          )}
        >
          <Check className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
        </label>
        {label && (
          <label htmlFor={id} className="ml-3 text-sm text-text-secondary cursor-pointer">
            {label}
          </label>
        )}
      </div>
    )
  }
)

Checkbox.displayName = "Checkbox"

export { Checkbox }
