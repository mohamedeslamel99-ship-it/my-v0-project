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
    const body = await request.json()
    const { amount, email, name, phone, address, city, cartItems } = body

    // Get product details for order
    const productIds = cartItems.map((item: any) => item.id)
    const { data: products } = await supabase
      .from('products')
      .select('id, name, price')
      .in('id', productIds)

    // Create line items for Stripe
    const line_items = cartItems.map((item: any) => {
      const product = products?.find((p: any) => p.id === item.id)
      return {
        price_data: {
          currency: 'sar',
          product_data: {
            name: product?.name || 'منتج',
          },
          unit_amount: (product?.price || 0) * 100,
        },
        quantity: item.quantity,
      }
    })

    // Add shipping if applicable
    if (amount > 20000) {
      // 200 SAR in cents
      // Shipping is included in total
    } else {
      line_items.push({
        price_data: {
          currency: 'sar',
          product_data: {
            name: 'رسوم الشحن',
          },
          unit_amount: 3000, // 30 SAR
        },
        quantity: 1,
      })
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: email,
      line_items: line_items,
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/orders?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout`,
      metadata: {
        customer_name: name,
        customer_phone: phone,
        customer_address: address,
        customer_city: city,
        cart_items: JSON.stringify(cartItems),
      },
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error('[v0] Checkout error:', error)
    return NextResponse.json(
      { error: 'حدث خطأ في معالجة الطلب' },
      { status: 500 }
    )
  }
}
