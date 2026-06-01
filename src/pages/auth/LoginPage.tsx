import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signIn, signInWithOAuth } from '../../lib/auth'
import { ArrowLeft, Eye, EyeOff, Mail, Lock } from 'lucide-react'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error: err } = await signIn(email, password)
    setLoading(false)
    if (err) { setError(err.message); return }
    navigate('/')
  }

  const handleOAuth = async (provider: 'google' | 'github') => {
    const { error: err } = await signInWithOAuth(provider)
    if (err) setError(err.message)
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
            <h1 className="font-heading italic text-3xl mb-2" style={{ color: 'hsl(35,28%,95%)' }}>Welcome back</h1>
            <p className="font-body font-light text-sm" style={{ color: 'hsl(35,12%,62%)' }}>Sign in to your Maison Perle account</p>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-lg text-sm font-body" style={{ background: 'rgba(220,38,38,0.1)', color: '#f87171', border: '1px solid rgba(220,38,38,0.2)' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-body text-xs tracking-wider uppercase mb-2" style={{ color: 'hsl(35,12%,62%)' }}>Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(35,12%,52%)' }} />
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl font-body text-sm outline-none transition-all focus:ring-1"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'hsl(35,28%,95%)', border: '1px solid rgba(255,255,255,0.1)', focusRingColor: 'hsl(41,42%,74%)' }}
                  placeholder="your@email.com" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-body text-xs tracking-wider uppercase" style={{ color: 'hsl(35,12%,62%)' }}>Password</label>
                <Link to="/auth/forgot-password" className="font-body text-xs" style={{ color: 'hsl(41,42%,74%)' }}>Forgot password?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(35,12%,52%)' }} />
                <input type={showPw ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 rounded-xl font-body text-sm outline-none transition-all focus:ring-1"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'hsl(35,28%,95%)', border: '1px solid rgba(255,255,255,0.1)' }}
                  placeholder="••••••••" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'hsl(35,12%,52%)' }}>
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-full font-body font-medium text-sm tracking-wider uppercase transition-all disabled:opacity-50"
              style={{ background: 'hsl(41,42%,74%)', color: 'hsl(220,34%,6%)' }}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
            <span className="font-body text-xs" style={{ color: 'hsl(35,12%,52%)' }}>or continue with</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => handleOAuth('google')} className="museum-glass rounded-xl py-3 font-body text-sm font-medium transition-all hover:brightness-110" style={{ color: 'hsl(35,28%,90%)' }}>
              Google
            </button>
            <button onClick={() => handleOAuth('github')} className="museum-glass rounded-xl py-3 font-body text-sm font-medium transition-all hover:brightness-110" style={{ color: 'hsl(35,28%,90%)' }}>
              GitHub
            </button>
          </div>

          <p className="text-center mt-8 font-body text-sm" style={{ color: 'hsl(35,12%,62%)' }}>
            Don't have an account? <Link to="/auth/signup" style={{ color: 'hsl(41,42%,74%)' }}>Create one</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
