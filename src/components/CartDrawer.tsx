import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'
import { X, Minus, Plus, Trash2, ShoppingBag, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { startCheckout } from '../lib/checkout'
import { useState } from 'react'

const fmtPrice = (cents: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(cents / 100)

export default function CartDrawer() {
  const { items, loading, itemCount, totalCents, removeFromCart, updateQuantity, isOpen, setIsOpen } = useCart()
  const { user } = useAuth()
  const [checkingOut, setCheckingOut] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')

  const handleCheckout = async () => {
    setCheckingOut(true)
    setCheckoutError('')
    try {
      await startCheckout()
    } catch (err: any) {
      setCheckoutError(err.message || 'Checkout failed')
      setCheckingOut(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-md z-[61] flex flex-col"
            style={{ background: 'hsl(220,24%,8%)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5" style={{ color: 'hsl(41,42%,74%)' }} />
                <h2 className="font-heading italic text-xl" style={{ color: 'hsl(35,28%,95%)' }}>Your Bag</h2>
                {itemCount > 0 && (
                  <span className="museum-glass rounded-full px-2.5 py-0.5 text-xs font-body font-medium" style={{ color: 'hsl(41,42%,74%)' }}>{itemCount}</span>
                )}
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 rounded-full transition-colors hover:bg-white/5" aria-label="Close cart">
                <X className="w-5 h-5" style={{ color: 'hsl(35,12%,72%)' }} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {!user ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-12 h-12 mb-4" style={{ color: 'hsl(35,12%,32%)' }} />
                  <p className="font-body text-sm mb-2" style={{ color: 'hsl(35,12%,72%)' }}>Sign in to view your bag.</p>
                  <a href="/auth/login" className="museum-glass-strong rounded-full px-6 py-2.5 font-body font-medium text-xs tracking-wider uppercase" style={{ color: 'hsl(41,42%,74%)' }}>Sign In</a>
                </div>
              ) : loading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'hsl(41,42%,74%)', borderTopColor: 'transparent' }} />
                </div>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-12 h-12 mb-4" style={{ color: 'hsl(35,12%,32%)' }} />
                  <p className="font-heading italic text-lg mb-2" style={{ color: 'hsl(35,28%,95%)' }}>Your bag is empty</p>
                  <p className="font-body font-light text-sm" style={{ color: 'hsl(35,12%,62%)' }}>Discover pieces worthy of your collection.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(item => (
                    <motion.div
                      key={item.product_id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex gap-4 p-3 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.02)' }}
                    >
                      {/* Image */}
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0" style={{ background: 'hsl(220,24%,12%)' }}>
                        {item.product?.image_url && (
                          <img src={item.product.image_url} alt={item.product?.name} className="w-full h-full object-cover" />
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading italic text-sm truncate" style={{ color: 'hsl(35,28%,95%)' }}>{item.product?.name}</h3>
                        <p className="font-body font-light text-xs mt-0.5 truncate" style={{ color: 'hsl(35,12%,52%)' }}>{item.product?.material}</p>
                        <p className="font-body font-medium text-sm mt-1" style={{ color: 'hsl(41,42%,74%)' }}>{fmtPrice(item.product?.price_cents || 0)}</p>

                        {/* Quantity controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                            className="w-7 h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                            style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" style={{ color: 'hsl(35,12%,72%)' }} />
                          </button>
                          <span className="font-body text-xs w-6 text-center" style={{ color: 'hsl(35,28%,95%)' }}>{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                            className="w-7 h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                            style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" style={{ color: 'hsl(35,12%,72%)' }} />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.product_id)}
                            className="ml-auto p-1.5 rounded-full transition-colors hover:bg-red-500/10"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" style={{ color: 'hsl(0,60%,60%)' }} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer — only show with items */}
            {user && items.length > 0 && (
              <div className="px-6 py-5 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-body text-sm" style={{ color: 'hsl(35,12%,72%)' }}>Subtotal</span>
                  <span className="font-heading italic text-xl" style={{ color: 'hsl(35,28%,95%)' }}>{fmtPrice(totalCents)}</span>
                </div>
                <p className="font-body font-light text-xs mb-4" style={{ color: 'hsl(35,12%,52%)' }}>Shipping and taxes calculated at checkout.</p>
                {checkoutError && (
                  <p className="font-body text-xs mb-3" style={{ color: 'hsl(0,60%,60%)' }}>{checkoutError}</p>
                )}
                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="w-full py-3 rounded-full font-body font-medium text-sm tracking-wider uppercase transition-all hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
                  style={{ background: 'hsl(41,42%,74%)', color: 'hsl(220,34%,6%)' }}
                >
                  {checkingOut ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Proceed to Checkout'
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
