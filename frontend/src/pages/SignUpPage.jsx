import React, { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare, TableRowsSplit, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import AuthImagePattern from '../components/AuthImagePattern'
import toast from 'react-hot-toast'

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: ""
  })

  const { signup, isSigningUp } = useAuthStore()

  const validateForm = () => {
    // Add your form validation logic here
    if (!formData.fullname.trim()) return toast.error("Full Name is required")
    if (!formData.email.trim()) return toast.error("Email is required")
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format.")
    if (!formData.password) return toast.error("Password is required.")
    if (!formData.password.length >= 6) return toast.error("Password must be at least 6 characters.")

    return true
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const success = validateForm()
    if (success === true) {
      signup(formData)
    }
  }

  return (
    <div className='min-h-screen grid lg:grid-cols-2'>
      {/* Left side */}
      <div className='flex flex-col justify-center items-center p-6 sm:p-12'>
        <div className='w-full max-w-md space-y-8'>
          {/* Logo */}
          <div className='text-center mb-8'>
            <div className='flex flex-col items-center gap-2 group'>
              <div className='w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
                <MessageSquare className='w-6 h-6 text-gray-500' />
              </div>
              <h1 className='text-2xl font-bold mt-2'>Create Account</h1>
              <p className='text-base-content/60'>Get started with your free account</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Full Name */}
            <div className='form-control'>
              <label className="label">
                <span className='label-text font-medium'>Full Name</span>
              </label>
              <div className='relative'>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-gray-500" />
                </div>
                <input
                  type="text"
                  className="input input-bordered w-full pl-10 focus:outline-none"
                  placeholder="Arpit Kumar"
                  value={formData.fullname}
                  onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                />
              </div>
            </div>

            {/* Email */}
            <div className='form-control'>
              <label className="label">
                <span className='label-text font-medium'>Email</span>
              </label>
              <div className='relative'>
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                  <Mail className='w-5 h-5 text-gray-500' />
                </div>
                <input
                  type="email"
                  className="input input-bordered w-full pl-10 focus:outline-none"
                  placeholder="demo@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password */}
            <div className='form-control'>
              <label className="label">
                <span className='label-text font-medium'>Password</span>
              </label>
              <div className='relative'>
                {/* Lock Icon */}
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                  <Lock className='w-5 h-5 text-gray-500' />
                </div>

                {/* Password Input */}
                <input
                  type={showPassword ? "text" : "password"}
                  className="input input-bordered w-full pl-10 pr-10 focus:outline-none"
                  placeholder="Strong Password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />

                {/* Visibility Toggle */}
                <button
                  type='button'
                  className='absolute inset-y-0 right-0 pr-3 flex items-center z-10'
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1} // prevents tab focusing the button separately
                >
                  {showPassword ? (
                    <EyeOff className='w-5 h-5 text-gray-500' />
                  ) : (
                    <Eye className='w-5 h-5 text-gray-500' />
                  )}
                </button>
              </div>
            </div>


            {/* Submit Button */}
            <button
              type='submit'
              className='w-full btn btn-primary'
              disabled={isSigningUp}
            >
              {isSigningUp ? (
                <>
                  <Loader2 className='size-5 animate-spin' />
                  Loading...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div className='text-center'>
            <p className='text-base-content/40'>
              Already have an account? {""}
              <Link to='/login' className='link link-primary'>
                Sign in
              </Link >
            </p>

          </div>
        </div>
      </div>

      {/* Right side (optional image or illustration) */}
      <AuthImagePattern title='Join our community' subtitle='Connect with friends, share momonts, and stay in touch with your loved ones.' />
    </div>
  )
}

export default SignUpPage
