import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, User, Phone } from 'lucide-react'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { Input } from '@/components/ui/Input'
import { PasswordInput } from '@/components/ui/PasswordInput'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { PasswordStrength } from '@/components/auth/PasswordStrength'
import { RoleSelector } from '@/components/auth/RoleSelector'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

const SignupPage: React.FC = () => {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'Citizen' | 'Authority' | 'NGO'>('Citizen')
  const [agreed, setAgreed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { signUpWithPassword } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) {
      toast.error('You must agree to the terms and conditions.')
      return
    }
    setIsLoading(true)
    
    const { data, error } = await signUpWithPassword({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: role,
          phone: phone,
        },
        emailRedirectTo: `${window.location.origin}/`
      },
    })

    if (error) {
      toast.error(error.message)
    } else if (data.user) {
      toast.success('Sign up successful! Please check your email to verify your account.')
    }
    setIsLoading(false)
  }

  return (
    <AuthLayout
      title="Create an Account"
      subtitle="Join the movement for better communities."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <RoleSelector selectedRole={role} onSelectRole={setRole} />
        <Input
          label="Full Name"
          type="text"
          placeholder="John Doe"
          icon={<User size={18} />}
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<Mail size={18} />}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Phone Number (Optional)"
          type="tel"
          placeholder="+91 98765 43210"
          icon={<Phone size={18} />}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <div>
          <PasswordInput
            label="Password"
            placeholder="Create a strong password"
            icon={<Lock size={18} />}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <PasswordStrength password={password} />
        </div>
        <Checkbox
          label={
            <span>
              I agree to the{' '}
              <a href="#" className="font-medium text-primary-500 hover:underline">
                Terms and Conditions
              </a>
            </span>
          }
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          required
        />
        <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-primary-500 hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  )
}

export default SignupPage
