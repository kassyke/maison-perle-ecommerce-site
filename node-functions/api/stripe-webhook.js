// POST /api/stripe-webhook — Handle Stripe webhook events
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

export async function onRequestPost(context) {
  const { env, request } = context

  try {
    const stripe = new Stripe(env.STRIPE_SECRET_KEY)
    const body = await request.text()
    const sig = request.headers.get('stripe-signature')

    let event
    try {
      event = stripe.webhooks.constructEvent(body, sig, env.STRIPE_WEBHOOK_SECRET)
    } catch (err) {
      console.error('Webhook signature verification failed:', err.message)
      return new Response(`Webhook Error: ${err.message}`, { status: 400 })
    }

    const adminClient = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object
      const userId = session.metadata?.user_id

      if (!userId) {
        console.error('No user_id in session metadata')
        return new Response(JSON.stringify({ received: true }), { headers: { 'Content-Type': 'application/json' } })
      }

      // Get cart items for order snapshot
      const { data: cartItems } = await adminClient
        .from('cart_items')
        .select('*, product:products(*)')
        .eq('user_id', userId)

      const items = (cartItems || []).map(item => ({
        product_id: item.product_id,
        name: item.product.name,
        material: item.product.material,
        price_cents: item.product.price_cents,
        quantity: item.quantity,
        image_url: item.product.image_url,
      }))

      const totalCents = items.reduce((sum, i) => sum + i.price_cents * i.quantity, 0)

      // Create order
      const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
      await adminClient.from('orders').insert({
        id: orderId,
        user_id: userId,
        status: 'paid',
        total_cents: totalCents,
        currency: session.currency || 'usd',
        stripe_checkout_session_id: session.id,
        stripe_payment_intent_id: session.payment_intent,
        shipping_email: session.customer_email,
        items: items,
      })

      // Purchase bonus credits
      const bonusCredits = totalCents >= 500000 ? 100 : totalCents >= 300000 ? 50 : 20
      await adminClient.from('credits').insert({
        user_id: userId,
        trans_no: `PURCHASE-${orderId}`,
        trans_type: 'purchase_bonus',
        credits: bonusCredits,
        description: `Purchase bonus for order ${orderId}`,
      })

      // Clear cart
      await adminClient.from('cart_items').delete().eq('user_id', userId)

      console.log(`Order ${orderId} created for user ${userId}`)
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('Webhook handler error:', err)
    return new Response(JSON.stringify({ error: err.message }), { status: 500 })
  }
}
