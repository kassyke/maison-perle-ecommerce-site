import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { supabase } from '../../lib/supabase'
import { useNavigate } from 'react-router-dom'
import { Package, ShoppingCart, Users, DollarSign, ArrowLeft, RefreshCw } from 'lucide-react'

interface Order {
  id: string
  status: string
  total_cents: number
  shipping_email: string
  items: any[]
  created_at: string
}

interface Product {
  id: string
  name: string
  price_cents: number
  material: string
  collection: string
  active: boolean
}

const fmtPrice = (c: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(c / 100)
const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })

const TABS = ['overview', 'orders', 'products'] as const
type Tab = typeof TABS[number]

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('overview')
  const [orders, setOrders] = useState<Order[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [stats, setStats] = useState({ totalRevenue: 0, orderCount: 0, productCount: 0, userCount: 0 })
  const [loading, setLoading] = useState(true)

  // Simple admin check — in production, use Supabase RLS + admin role
  const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || '').split(',').map((e: string) => e.trim())
  const isAdmin = user?.email ? adminEmails.includes(user.email) : false

  useEffect(() => {
    if (!authLoading && !user) navigate('/auth/login')
    if (!authLoading && user && !isAdmin) navigate('/')
  }, [authLoading, user, isAdmin, navigate])

  useEffect(() => {
    if (!user || !isAdmin) return
    loadData()
  }, [user, isAdmin])

  const loadData = async () => {
    setLoading(true)
    try {
      // Load products from Edge Function (public)
      const prodRes = await fetch('/api/products')
      const prodData = await prodRes.json()
      const prods = Array.isArray(prodData) ? prodData : prodData.products || []
      setProducts(prods)

      // Try loading orders from Supabase (if RLS allows admin)
      const { data: ordersData } = await supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(50)
      const ords = ordersData || []
      setOrders(ords)

      const totalRevenue = ords.reduce((s: number, o: Order) => s + (o.total_cents || 0), 0)

      setStats({
        totalRevenue,
        orderCount: ords.length,
        productCount: prods.length,
        userCount: 0, // Would need admin API
      })
    } catch (err) {
      console.error('Admin data load error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'hsl(220,34%,6%)' }}>
        <div className="font-body font-light text-sm" style={{ color: 'hsl(35,12%,52%)' }}>Loading admin...</div>
      </div>
    )
  }

  if (!isAdmin) return null

  return (
    <div className="min-h-screen" style={{ background: 'hsl(220,34%,6%)' }}>
      {/* Header */}
      <div className="border-b px-6 py-4 flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-1 font-body text-xs" style={{ color: 'hsl(35,12%,52%)' }}>
            <ArrowLeft className="w-3.5 h-3.5" /> Back to site
          </button>
          <h1 className="font-heading italic text-2xl" style={{ color: 'hsl(35,28%,95%)' }}>Maison Perle Admin</h1>
        </div>
        <button onClick={loadData} className="museum-glass rounded-full px-3 py-1.5 font-body text-xs flex items-center gap-1.5" style={{ color: 'hsl(35,28%,88%)' }}>
          <RefreshCw className="w-3 h-3" /> Refresh
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: DollarSign, label: 'Total Revenue', value: fmtPrice(stats.totalRevenue), color: 'hsl(41,42%,74%)' },
            { icon: ShoppingCart, label: 'Orders', value: stats.orderCount.toString(), color: 'hsl(35,28%,95%)' },
            { icon: Package, label: 'Products', value: stats.productCount.toString(), color: 'hsl(35,28%,95%)' },
            { icon: Users, label: 'Customers', value: stats.userCount > 0 ? stats.userCount.toString() : '—', color: 'hsl(35,28%,95%)' },
          ].map(s => (
            <div key={s.label} className="museum-glass rounded-xl p-5">
              <s.icon className="w-5 h-5 mb-2" style={{ color: 'hsl(41,42%,64%)' }} />
              <div className="font-heading italic text-2xl mb-1" style={{ color: s.color }}>{s.value}</div>
              <div className="font-body font-light text-xs" style={{ color: 'hsl(35,12%,52%)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 museum-glass rounded-full p-1 w-fit">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-full font-body text-xs font-medium capitalize transition-colors ${tab === t ? '' : 'hover:opacity-80'}`}
              style={{
                background: tab === t ? 'rgba(255,255,255,0.08)' : 'transparent',
                color: tab === t ? 'hsl(35,28%,95%)' : 'hsl(35,12%,52%)',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <h2 className="font-heading italic text-xl" style={{ color: 'hsl(35,28%,95%)' }}>Recent Orders</h2>
            {orders.length === 0 ? (
              <div className="museum-glass rounded-xl p-8 text-center">
                <p className="font-body font-light text-sm" style={{ color: 'hsl(35,12%,52%)' }}>No orders yet. Orders will appear here after customers complete checkout.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.slice(0, 5).map(o => (
                  <div key={o.id} className="museum-glass rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <div className="font-body text-xs font-medium" style={{ color: 'hsl(35,28%,95%)' }}>{o.id}</div>
                      <div className="font-body font-light text-xs" style={{ color: 'hsl(35,12%,52%)' }}>{o.shipping_email || '—'} · {fmtDate(o.created_at)}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-heading italic text-lg" style={{ color: 'hsl(41,42%,74%)' }}>{fmtPrice(o.total_cents)}</div>
                      <div className="font-body text-xs capitalize px-2 py-0.5 rounded-full inline-block" style={{
                        color: o.status === 'paid' ? '#4ade80' : 'hsl(35,12%,52%)',
                        background: o.status === 'paid' ? 'rgba(74,222,128,0.1)' : 'rgba(255,255,255,0.04)',
                      }}>{o.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-3">
            <h2 className="font-heading italic text-xl mb-4" style={{ color: 'hsl(35,28%,95%)' }}>All Orders</h2>
            {orders.length === 0 ? (
              <div className="museum-glass rounded-xl p-8 text-center">
                <p className="font-body font-light text-sm" style={{ color: 'hsl(35,12%,52%)' }}>No orders yet.</p>
              </div>
            ) : orders.map(o => (
              <div key={o.id} className="museum-glass rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-body text-xs font-medium" style={{ color: 'hsl(35,28%,95%)' }}>{o.id}</div>
                    <div className="font-body font-light text-xs" style={{ color: 'hsl(35,12%,52%)' }}>{fmtDate(o.created_at)}</div>
                  </div>
                  <div className="font-heading italic text-xl" style={{ color: 'hsl(41,42%,74%)' }}>{fmtPrice(o.total_cents)}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(o.items) ? o.items : []).map((item: any, i: number) => (
                    <span key={i} className="font-body text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.04)', color: 'hsl(35,12%,62%)' }}>
                      {item.name} × {item.quantity}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'products' && (
          <div className="space-y-3">
            <h2 className="font-heading italic text-xl mb-4" style={{ color: 'hsl(35,28%,95%)' }}>Product Catalog</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map(p => (
                <div key={p.id} className="museum-glass rounded-xl p-5">
                  <div className="font-heading italic text-lg mb-1" style={{ color: 'hsl(35,28%,95%)' }}>{p.name}</div>
                  <div className="font-body font-light text-xs mb-1" style={{ color: 'hsl(35,12%,52%)' }}>{p.material}</div>
                  <div className="font-body font-medium text-sm" style={{ color: 'hsl(41,42%,74%)' }}>{fmtPrice(p.price_cents)}</div>
                  <div className="mt-2 font-body text-xs px-2 py-0.5 rounded-full inline-block capitalize" style={{ background: 'rgba(255,255,255,0.04)', color: 'hsl(35,12%,62%)' }}>
                    {p.collection}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
