import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-15',
})

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 400 }
      )
    }

    let event

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      )
    } catch (err) {
      console.error('[v0] Webhook signature verification failed:', err)
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      )
    }

    // Handle events
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        console.log('[v0] Checkout completed:', session.id)

        // Create order in Supabase
        try {
          const { data: products } = await supabase
            .from('products')
            .select('id, price')

          const cartItems = JSON.parse(session.metadata?.cart_items || '[]')

          const { error: insertError } = await supabase.from('orders').insert({
            stripe_session_id: session.id,
            customer_email: session.customer_email,
            customer_name: session.metadata?.customer_name,
            customer_phone: session.metadata?.customer_phone,
            customer_address: session.metadata?.customer_address,
            customer_city: session.metadata?.customer_city,
            status: 'completed',
            total: session.amount_total ? session.amount_total / 100 : 0,
          })

          if (insertError) {
            console.error('[v0] Error creating order:', insertError)
          }
        } catch (error) {
          console.error('[v0] Error processing checkout.session.completed:', error)
        }
        break
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        console.log('[v0] Payment failed:', paymentIntent.id)
        break
      }

      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge
        console.log('[v0] Charge refunded:', charge.id)
        break
      }

      default:
        console.log(`[v0] Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('[v0] Webhook error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
