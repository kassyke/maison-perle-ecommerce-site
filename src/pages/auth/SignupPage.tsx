import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signUp } from '../../lib/auth'
import { ArrowLeft, Eye, EyeOff, Mail, Lock, User } from 'lucide-react'

export default function SignupPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true)
    const { error: err } = await signUp(email, password, fullName)
    setLoading(false)
    if (err) { setError(err.message); return }
    setSuccess(true)
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6" style={{ background: 'hsl(220,34%,6%)' }}>
        <div className="museum-glass rounded-2xl p-8 md:p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 rounded-full museum-glass-strong flex items-center justify-center mx-auto mb-6">
            <Mail className="w-7 h-7" style={{ color: 'hsl(41,42%,74%)' }} />
          </div>
          <h1 className="font-heading italic text-3xl mb-3" style={{ color: 'hsl(35,28%,95%)' }}>Check your email</h1>
          <p className="font-body font-light text-sm mb-6 leading-relaxed" style={{ color: 'hsl(35,12%,62%)' }}>
            We've sent a confirmation link to <strong style={{ color: 'hsl(35,28%,88%)' }}>{email}</strong>. Please verify your email to complete registration.
          </p>
          <button onClick={() => navigate('/auth/login')} className="museum-glass-strong rounded-full px-8 py-3 font-body font-medium text-sm tracking-wider uppercase" style={{ color: 'hsl(35,28%,95%)' }}>
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ background: 'hsl(220,34%,6%)' }}>
      <div className="w-full max-w-md">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 mb-10 font-body text-sm transition-colors" style={{ color: 'hsl(35,12%,62%)' }}>
          <ArrowLeft className="w-4 h-4" /> Back to Maison
        </button>

        <div className="museum-glass rounded-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-full museum-glass-strong flex items-center justify-center mx-auto mb-4">
              <span className="font-heading italic text-lg" style={{ color: 'hsl(41,42%,74%)' }}>MP</span>
            </div>
            <h1 className="font-heading italic text-3xl mb-2" style={{ color: 'hsl(35,28%,95%)' }}>Join the Maison</h1>
            <p className="font-body font-light text-sm" style={{ color: 'hsl(35,12%,62%)' }}>Create your Maison Perle account</p>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-lg text-sm font-body" style={{ background: 'rgba(220,38,38,0.1)', color: '#f87171', border: '1px solid rgba(220,38,38,0.2)' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-body text-xs tracking-wider uppercase mb-2" style={{ color: 'hsl(35,12%,62%)' }}>Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(35,12%,52%)' }} />
                <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl font-body text-sm outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'hsl(35,28%,95%)', border: '1px solid rgba(255,255,255,0.1)' }}
                  placeholder="Your full name" />
              </div>
            </div>

            <div>
              <label className="block font-body text-xs tracking-wider uppercase mb-2" style={{ color: 'hsl(35,12%,62%)' }}>Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(35,12%,52%)' }} />
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl font-body text-sm outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'hsl(35,28%,95%)', border: '1px solid rgba(255,255,255,0.1)' }}
                  placeholder="your@email.com" />
              </div>
            </div>

            <div>
              <label className="block font-body text-xs tracking-wider uppercase mb-2" style={{ color: 'hsl(35,12%,62%)' }}>Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(35,12%,52%)' }} />
                <input type={showPw ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 rounded-xl font-body text-sm outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'hsl(35,28%,95%)', border: '1px solid rgba(255,255,255,0.1)' }}
                  placeholder="Min 6 characters" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'hsl(35,12%,52%)' }}>
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-full font-body font-medium text-sm tracking-wider uppercase transition-all disabled:opacity-50"
              style={{ background: 'hsl(41,42%,74%)', color: 'hsl(220,34%,6%)' }}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center mt-8 font-body text-sm" style={{ color: 'hsl(35,12%,62%)' }}>
            Already have an account? <Link to="/auth/login" style={{ color: 'hsl(41,42%,74%)' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
