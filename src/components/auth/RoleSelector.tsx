import React from 'react'
import { motion } from 'framer-motion'
import { User, Shield, HeartHandshake } from 'lucide-react'
import { cn } from '@/lib/utils'

type Role = 'Citizen' | 'Authority' | 'NGO'

interface RoleSelectorProps {
  selectedRole: Role
  onSelectRole: (role: Role) => void
}

const roles: { id: Role; label: string; icon: React.ReactNode; description: string }[] = [
  { id: 'Citizen', label: 'Citizen', icon: <User />, description: 'Report issues & track progress' },
  { id: 'Authority', label: 'Authority', icon: <Shield />, description: 'Manage & resolve issues' },
  { id: 'NGO', label: 'NGO', icon: <HeartHandshake />, description: 'Coordinate & support' },
]

export const RoleSelector: React.FC<RoleSelectorProps> = ({ selectedRole, onSelectRole }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-text-primary mb-2">
        I am a...
      </label>
      <div className="grid grid-cols-3 gap-3">
        {roles.map((role) => {
          const isSelected = selectedRole === role.id
          return (
            <motion.div
              key={role.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectRole(role.id)}
              className={cn(
                "relative p-3 text-center rounded-xl border-2 cursor-pointer transition-all duration-200",
                isSelected
                  ? "bg-primary-50 border-primary-500 text-primary-700"
                  : "bg-gray-50 border-gray-200 text-text-secondary hover:border-primary-300"
              )}
            >
              <div className="flex justify-center mb-1">{role.icon}</div>
              <p className="text-xs font-bold">{role.label}</p>
              {isSelected && (
                <motion.div
                  layoutId="role-selector-active"
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary-500 rounded-full"
                />
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
