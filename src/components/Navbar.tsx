import { useState, useRef, useEffect } from 'react'
import { ArrowUpRight, User, LogOut, ShoppingBag, Shield } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { signOut } from '../lib/auth'

const links = ['New Arrivals', 'Collections', 'Maison', 'Craft', 'Appointment']

export default function Navbar() {
  const { user, loading } = useAuth()
  const { itemCount, setIsOpen: setCartOpen } = useCart()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || '').split(',').map((e: string) => e.trim())
  const isAdmin = user?.email ? adminEmails.includes(user.email) : false

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSignOut = async () => {
    await signOut()
    setMenuOpen(false)
    navigate('/')
  }

  const initials = user?.user_metadata?.full_name
    ? user.user_metadata.full_name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.email?.slice(0, 2).toUpperCase() || '?'

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-6">
      <div className="flex items-center gap-6 w-full max-w-7xl">
        <Link to="/" className="museum-glass rounded-full w-12 h-12 flex items-center justify-center shrink-0">
          <span className="font-heading italic text-lg" style={{ color: 'hsl(41,42%,74%)' }}>MP</span>
        </Link>
        <div className="flex-1 flex justify-center">
          <div className="museum-glass rounded-full px-2 py-2 hidden md:flex items-center gap-1">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-4 py-2 text-xs font-medium font-body tracking-wider uppercase hover:text-white transition-colors"
                style={{ color: 'hsl(35,28%,82%)' }}>{l}</a>
            ))}
            <button className="rounded-full px-5 py-2 text-xs font-medium font-body tracking-wider uppercase flex items-center gap-1.5 ml-2 transition-colors"
              style={{ background: 'hsl(41,42%,74%)', color: 'hsl(220,34%,6%)' }}>
              Shop the Collection <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Cart button */}
        <button onClick={() => setCartOpen(true)} className="shrink-0 relative p-2 rounded-full transition-colors hover:bg-white/5" aria-label="Open cart">
          <ShoppingBag className="w-5 h-5" style={{ color: 'hsl(35,28%,88%)' }} />
          {itemCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-body font-bold"
              style={{ background: 'hsl(41,42%,74%)', color: 'hsl(220,34%,6%)', minWidth: '18px', height: '18px' }}>
              {itemCount}
            </span>
          )}
        </button>

        {/* Auth area */}
        <div className="shrink-0 relative" ref={menuRef}>
          {loading ? (
            <div className="w-10 h-10 rounded-full museum-glass animate-pulse" />
          ) : user ? (
            <>
              <button onClick={() => setMenuOpen(!menuOpen)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-body font-semibold tracking-wider transition-all hover:brightness-110"
                style={{ background: 'hsl(41,42%,74%)', color: 'hsl(220,34%,6%)' }}>
                {initials}
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-14 museum-glass rounded-xl p-2 min-w-[200px]">
                  <div className="px-3 py-2 mb-1 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                    <p className="font-body text-xs font-medium truncate" style={{ color: 'hsl(35,28%,95%)' }}>
                      {user.user_metadata?.full_name || 'Member'}
                    </p>
                    <p className="font-body text-xs truncate" style={{ color: 'hsl(35,12%,52%)' }}>{user.email}</p>
                  </div>
                  <button onClick={() => { setMenuOpen(false); navigate('/account') }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-body font-medium transition-colors hover:bg-white/5"
                    style={{ color: 'hsl(35,28%,88%)' }}>
                    <User className="w-3.5 h-3.5" /> My Account
                  </button>
                  {isAdmin && (
                    <button onClick={() => { setMenuOpen(false); navigate('/admin') }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-body font-medium transition-colors hover:bg-white/5"
                      style={{ color: 'hsl(41,42%,74%)' }}>
                      <Shield className="w-3.5 h-3.5" /> Admin Dashboard
                    </button>
                  )}
                  <button onClick={handleSignOut}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-body font-medium transition-colors hover:bg-white/5"
                    style={{ color: 'hsl(35,12%,62%)' }}>
                    <LogOut className="w-3.5 h-3.5" /> Sign Out
                  </button>
                </div>
              )}
            </>
          ) : (
            <Link to="/auth/login"
              className="museum-glass-strong rounded-full px-5 py-2.5 text-xs font-body font-medium tracking-wider uppercase transition-all hover:brightness-110"
              style={{ color: 'hsl(35,28%,95%)' }}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
