import React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  icon?: React.ReactNode
  as?: 'input' | 'textarea'
}

const Input = React.forwardRef<HTMLInputElement & HTMLTextAreaElement, InputProps>(
  ({ className, label, error, helperText, icon, as = 'input', type = 'text', ...props }, ref) => {
    
    const commonClasses = cn(
      "w-full px-4 py-3 text-base rounded-xl border-2 transition-all duration-200",
      "placeholder:text-text-secondary",
      "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500",
      error
        ? "border-danger-500 focus:ring-danger-500 focus:border-danger-500"
        : "border-gray-200 hover:border-gray-300",
      icon && as !== 'textarea' && "pl-12",
      className
    );

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-text-primary mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && as !== 'textarea' && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary">
              {icon}
            </div>
          )}
          {as === 'textarea' ? (
            <textarea
              className={commonClasses}
              ref={ref as React.Ref<HTMLTextAreaElement>}
              {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              type={type}
              className={commonClasses}
              ref={ref as React.Ref<HTMLInputElement>}
              {...props}
            />
          )}
        </div>
        {(error || helperText) && (
          <p className={cn(
            "mt-2 text-sm",
            error ? "text-danger-500" : "text-text-secondary"
          )}>
            {error || helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = "Input"

export { Input }
