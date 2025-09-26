import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, LogIn } from 'lucide-react'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { Input } from '@/components/ui/Input'
import { PasswordInput } from '@/components/ui/PasswordInput'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { signInWithPassword } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const { error } = await signInWithPassword({ email, password })

    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Logged in successfully!')
      navigate('/')
    }
    setIsLoading(false)
  }

  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Log in to continue making a difference."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<Mail size={18} />}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <PasswordInput
          label="Password"
          placeholder="Your password"
          icon={<Lock size={18} />}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex items-center justify-between">
          <Checkbox label="Remember me" />
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-primary-500 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
          <LogIn size={18} className="mr-2" />
          Log In
        </Button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-text-secondary">Or continue with</span>
        </div>
      </div>

      <div>
        <Button variant="outline" size="lg" className="w-full" disabled>
          {/* Replace with Google Icon */}
          <span className="mr-2">G</span>
          Sign in with Google
        </Button>
      </div>

      <p className="mt-8 text-center text-sm text-text-secondary">
        Don't have an account?{' '}
        <Link to="/signup" className="font-medium text-primary-500 hover:underline">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  )
}

export default LoginPage
