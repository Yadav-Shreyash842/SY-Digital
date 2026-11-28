import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import Alert from '../../components/ui/Alert'
import authService from '../../services/auth.service'

export default function ResetPasswordPage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const { register, handleSubmit, formState: { errors }, watch } = useForm()
  const password = watch('password') || ''

  const hasMinLength = password.length >= 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)
  const hasNumber = /[0-9]/.test(password)

  const onSubmit = async (data) => {
    if (!token) {
      toast.error('Invalid or missing reset token')
      return
    }
    setLoading(true)
    try {
      await authService.resetPassword(token, data.password)
      setSuccess(true)
      toast.success('Password updated successfully!')
    } catch (err) {
      toast.error(
        err?.response?.data?.errors?.[0]?.message ||
          err?.response?.data?.message ||
          'Failed to reset password'
      )
    } finally {
      setLoading(false)
    }
  }

  if (!token) {
    return (
      <div>
        <Alert type="error" title="Invalid link">
          This password reset link is invalid or has expired.
        </Alert>
        <p className="mt-8 text-center text-sm text-text-secondary">
          <Link to="/forgot-password" className="font-semibold text-primary hover:text-primary">Request a new reset link</Link>
        </p>
      </div>
    )
  }

  if (success) {
    return (
      <div>
        <Alert type="success" title="Password updated">
          Your password has been updated successfully.
        </Alert>
        <p className="mt-8 text-center text-sm text-text-secondary">
          <Link to="/login" className="font-semibold text-primary hover:text-primary">Sign in with new password</Link>
        </p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Reset password</h1>
      <p className="mb-8 text-text-secondary">Enter your new password below</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <Input
            label="New Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 8, message: 'Minimum 8 characters' },
              validate: {
                uppercase: (v) => /[A-Z]/.test(v) || 'Must contain at least one uppercase letter',
                lowercase: (v) => /[a-z]/.test(v) || 'Must contain at least one lowercase letter',
                number: (v) => /[0-9]/.test(v) || 'Must contain at least one number',
              },
            })}
          />
          {password && (
            <div className="mt-2 space-y-1 text-xs">
              <div className={hasMinLength ? 'text-green-500' : 'text-red-400'}>
                {hasMinLength ? '✓' : '○'} At least 8 characters
              </div>
              <div className={hasUppercase ? 'text-green-500' : 'text-red-400'}>
                {hasUppercase ? '✓' : '○'} One uppercase letter
              </div>
              <div className={hasLowercase ? 'text-green-500' : 'text-red-400'}>
                {hasLowercase ? '✓' : '○'} One lowercase letter
              </div>
              <div className={hasNumber ? 'text-green-500' : 'text-red-400'}>
                {hasNumber ? '✓' : '○'} One number
              </div>
            </div>
          )}
        </div>
        <Input label="Confirm Password" type="password" placeholder="••••••••" error={errors.confirm?.message} {...register('confirm', { required: 'Please confirm', validate: (v) => v === password || 'Passwords do not match' })} />
        <Button type="submit" variant="primary" className="w-full" loading={loading}>Update Password</Button>
      </form>

      <p className="mt-8 text-center text-sm text-text-secondary">
        <Link to="/login" className="font-semibold text-primary hover:text-primary">Back to sign in</Link>
      </p>
    </div>
  )
}
