import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'

export interface CartItem {
  id: number
  product_id: string
  quantity: number
  product?: {
    name: string
    material: string
    price_cents: number
    image_url: string
    slug: string
  }
}

interface CartContextType {
  items: CartItem[]
  loading: boolean
  itemCount: number
  totalCents: number
  addToCart: (productId: string) => Promise<void>
  removeFromCart: (productId: string) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextType>({
  items: [],
  loading: false,
  itemCount: 0,
  totalCents: 0,
  addToCart: async () => {},
  removeFromCart: async () => {},
  updateQuantity: async () => {},
  clearCart: async () => {},
  isOpen: false,
  setIsOpen: () => {},
})

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const fetchCart = useCallback(async () => {
    if (!user) { setItems([]); return }
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('cart_items')
        .select('id, product_id, quantity, products(name, material, price_cents, image_url, slug)')
        .eq('user_id', user.id)
        .order('added_at', { ascending: false })

      if (!error && data) {
        setItems(data.map((item: any) => ({
          id: item.id,
          product_id: item.product_id,
          quantity: item.quantity,
          product: item.products,
        })))
      }
    } catch (e) {
      console.error('Failed to fetch cart:', e)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => { fetchCart() }, [fetchCart])

  const addToCart = async (productId: string) => {
    if (!user) return
    const existing = items.find(i => i.product_id === productId)
    if (existing) {
      await updateQuantity(productId, existing.quantity + 1)
    } else {
      const { error } = await supabase
        .from('cart_items')
        .insert({ user_id: user.id, product_id: productId, quantity: 1 })
      if (!error) {
        await fetchCart()
        setIsOpen(true)
      }
    }
  }

  const removeFromCart = async (productId: string) => {
    if (!user) return
    await supabase.from('cart_items').delete().eq('user_id', user.id).eq('product_id', productId)
    await fetchCart()
  }

  const updateQuantity = async (productId: string, quantity: number) => {
    if (!user) return
    if (quantity <= 0) { await removeFromCart(productId); return }
    await supabase.from('cart_items').update({ quantity }).eq('user_id', user.id).eq('product_id', productId)
    await fetchCart()
  }

  const clearCart = async () => {
    if (!user) return
    await supabase.from('cart_items').delete().eq('user_id', user.id)
    setItems([])
  }

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const totalCents = items.reduce((sum, i) => sum + (i.product?.price_cents || 0) * i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, loading, itemCount, totalCents, addToCart, removeFromCart, updateQuantity, clearCart, isOpen, setIsOpen }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
