import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const colors = {
  primary: '#FF6F00',
  secondary: '#1976D2',
  success: '#2E7D32',
  warning: '#FFC107',
  danger: '#D32F2F',
  background: '#FAFAFA',
  textPrimary: '#212121',
  textSecondary: '#616161',
} as const
