import { useState, useEffect } from 'react'
import { ShoppingBag, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { fetchJson, fmtPrice } from '../lib/api'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'
import SectionBadge from './SectionBadge'

export default function FeaturedProductsSection() {
  const [products, setProducts] = useState<any[]>([])
  const [addingId, setAddingId] = useState<string | null>(null)
  const [addedId, setAddedId] = useState<string | null>(null)
  const { addToCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchJson('/products').then(d => {
      const arr = Array.isArray(d) ? d : d.products || []
      setProducts(arr.map((p: any) => ({ ...p, slug: p.id || p.slug, price: p.priceCents ? p.priceCents / 100 : p.price })))
    }).catch(() => {
      setProducts([
        { name: 'Lune Pearl Drop', material: 'Round Cultured Pearl / 18k Gold', price: 1280, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Lune%20Pearl%20Drop.png', slug: 'lune-pearl-drop' },
        { name: 'Noir Halo Stud', material: 'Diamond / White Gold', price: 2450, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Noir%20Halo%20Stud.png', slug: 'noir-halo-stud' },
        { name: 'Atelier Ribbon Collar', material: 'Pearl / Sapphire / Gold', price: 4800, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Atelier%20Ribbon%20Collar.png', slug: 'atelier-ribbon-collar' },
        { name: 'Velours Earring', material: 'South Sea Pearl / Diamond', price: 3900, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Velours%20Earring.png', slug: 'velours-earring' },
        { name: 'Eclipse Ring', material: 'Pearl / Diamond / Gold', price: 1960, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Eclipse%20Ring.png', slug: 'eclipse-ring' },
        { name: 'Nocturne Cuff', material: 'Brushed Gold / Pearl', price: 2780, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Nocturne%20Cuff.png', slug: 'nocturne-cuff' },
      ])
    })
  }, [])

  const handleAddToCart = async (productSlug: string) => {
    if (!user) { navigate('/auth/login'); return }
    setAddingId(productSlug)
    try {
      await addToCart(productSlug)
      setAddedId(productSlug)
      setTimeout(() => setAddedId(null), 1500)
    } finally {
      setAddingId(null)
    }
  }

  return (
    <section className="py-24 px-6 md:px-16 lg:px-24">
      <div className="text-center mb-16">
        <SectionBadge text="Featured Pieces" />
        <h2 className="font-heading italic text-3xl md:text-4xl lg:text-5xl leading-[0.85] tracking-tight" style={{ color: 'hsl(35,28%,95%)' }}>Selected for the discerning eye.</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
        {products.map(p => (
          <div key={p.slug} className="group">
            <div className="museum-glass rounded-2xl overflow-hidden mb-4 relative">
              <img src={p.image} alt={p.name} className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            </div>
            <h3 className="font-heading italic text-lg md:text-xl mb-1" style={{ color: 'hsl(35,28%,95%)' }}>{p.name}</h3>
            <p className="font-body font-light text-xs mb-1 tracking-wide" style={{ color: 'hsl(35,12%,52%)' }}>{p.material}</p>
            <p className="font-body font-medium text-sm mb-3" style={{ color: 'hsl(41,42%,74%)' }}>{fmtPrice(p.price)}</p>
            <div className="flex items-center gap-2">
              <button className="museum-glass rounded-full px-5 py-2 font-body font-medium text-xs tracking-wider uppercase" style={{ color: 'hsl(35,28%,88%)' }}>View Piece</button>
              <button
                onClick={() => handleAddToCart(p.slug)}
                disabled={addingId === p.slug}
                className="museum-glass-strong rounded-full px-4 py-2 font-body font-medium text-xs tracking-wider uppercase flex items-center gap-1.5 transition-all hover:brightness-110 disabled:opacity-50"
                style={{ color: addedId === p.slug ? 'hsl(140,60%,60%)' : 'hsl(41,42%,74%)' }}
              >
                {addedId === p.slug ? (
                  <><Check className="w-3.5 h-3.5" /> Added</>
                ) : addingId === p.slug ? (
                  <><div className="w-3 h-3 border border-t-transparent rounded-full animate-spin" style={{ borderColor: 'hsl(41,42%,74%)', borderTopColor: 'transparent' }} /> Adding</>
                ) : (
                  <><ShoppingBag className="w-3.5 h-3.5" /> Add to Bag</>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
