// POST /api/checkout — Create Stripe Checkout Session
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

export async function onRequestPost(context) {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Content-Type': 'application/json',
  }

  try {
    const { env, request } = context
    const stripe = new Stripe(env.STRIPE_SECRET_KEY)

    // Verify user
    const authHeader = request.headers.get('Authorization')
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders })
    }

    const token = authHeader.substring(7)
    const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY)
    const { data: { user }, error: authError } = await supabase.auth.getUser(token)
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders })
    }

    // Get cart items with product details
    const adminClient = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
    const { data: cartItems, error: cartError } = await adminClient
      .from('cart_items')
      .select('*, product:products(*)')
      .eq('user_id', user.id)

    if (cartError || !cartItems || cartItems.length === 0) {
      return new Response(JSON.stringify({ error: 'Cart is empty' }), { status: 400, headers: corsHeaders })
    }

    // Build Stripe line items
    const lineItems = cartItems.map(item => ({
      price_data: {
        currency: item.product.currency || 'usd',
        product_data: {
          name: item.product.name,
          description: item.product.material || '',
          images: item.product.image_url ? [item.product.image_url] : [],
        },
        unit_amount: item.product.price_cents,
      },
      quantity: item.quantity,
    }))

    // Determine APP_URL
    const origin = request.headers.get('origin') || request.headers.get('referer')?.replace(/\/$/, '') || 'https://maison-perle-ecommerce.edgeone.run'

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: lineItems,
      customer_email: user.email,
      metadata: {
        user_id: user.id,
        cart_item_ids: cartItems.map(i => i.id).join(','),
      },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/`,
    })

    return new Response(JSON.stringify({ url: session.url }), { headers: corsHeaders })
  } catch (err) {
    console.error('Checkout error:', err)
    return new Response(JSON.stringify({ error: err.message }), { status: 500, headers: corsHeaders })
  }
}

export function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    }
  })
}
