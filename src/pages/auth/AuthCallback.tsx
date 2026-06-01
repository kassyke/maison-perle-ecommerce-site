import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN') {
        navigate('/')
      }
    })
    // Fallback: if already signed in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate('/')
    })
    return () => subscription.unsubscribe()
  }, [navigate])

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'hsl(220,34%,6%)' }}>
      <div className="text-center">
        <div className="w-12 h-12 rounded-full museum-glass-strong flex items-center justify-center mx-auto mb-4 animate-pulse">
          <span className="font-heading italic text-lg" style={{ color: 'hsl(41,42%,74%)' }}>MP</span>
        </div>
        <p className="font-body text-sm" style={{ color: 'hsl(35,12%,62%)' }}>Completing sign in...</p>
      </div>
    </div>
  )
}
