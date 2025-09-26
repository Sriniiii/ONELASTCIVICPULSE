import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Send } from 'lucide-react'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const { sendPasswordResetEmail } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const { error } = await sendPasswordResetEmail({ email }, {
      redirectTo: `${window.location.origin}/password-reset`,
    })

    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Password reset email sent!')
      setIsSent(true)
    }
    setIsLoading(false)
  }

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="No worries, we'll send you reset instructions."
    >
      {isSent ? (
        <div className="text-center">
          <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send size={32} className="text-success-500" />
          </div>
          <h3 className="text-xl font-bold text-text-primary">Check your email</h3>
          <p className="text-text-secondary mt-2">
            We've sent a password reset link to your email address.
          </p>
          <Button asChild size="lg" className="mt-6 w-full">
            <Link to="/login">Back to Login</Link>
          </Button>
        </div>
      ) : (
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
          <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
            Send Reset Link
          </Button>
        </form>
      )}

      <p className="mt-8 text-center text-sm text-text-secondary">
        Remember your password?{' '}
        <Link to="/login" className="font-medium text-primary-500 hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
