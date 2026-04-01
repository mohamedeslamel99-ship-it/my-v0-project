'use client'

import { Header } from '@/components/header'
import { loadStripe } from '@stripe/js'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import { createClient } from '@supabase/supabase-js'

interface CartItem {
  id: string
  quantity: number
}

interface Product {
  id: string
  name: string
  price: number
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    phone: '',
    address: '',
    city: '',
  })

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const cartData = JSON.parse(localStorage.getItem('cart') || '[]')
        setCart(cartData)

        if (cartData.length > 0) {
          const productIds = cartData.map((item: any) => item.id)
          const { data, error } = await supabase
            .from('products')
            .select('id, name, price')
            .in('id', productIds)

          if (error) throw error
          setProducts(data || [])
        }
      } catch (error) {
        console.error('[v0] Error fetching cart:', error)
      }
    }

    fetchCart()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const getProductPrice = (productId: string) => {
    return products.find((p) => p.id === productId)?.price || 0
  }

  const subtotal = cart.reduce((sum, item) => {
    return sum + getProductPrice(item.id) * item.quantity
  }, 0)

  const shipping = subtotal > 200 ? 0 : 30
  const total = subtotal + shipping

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.email || !formData.name || !formData.phone || !formData.address) {
      alert('الرجاء ملء جميع الحقول المطلوبة')
      return
    }

    setLoading(true)

    try {
      // Create payment intent
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Math.round(total * 100),
          email: formData.email,
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          cartItems: cart,
        }),
      })

      const data = await response.json()

      if (data.error) {
        alert('خطأ: ' + data.error)
        return
      }

      // Redirect to Stripe checkout
      const stripe = await loadStripe(
        process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
      )
      if (stripe) {
        const result = await stripe.redirectToCheckout({
          sessionId: data.sessionId,
        })
        if (result.error) {
          alert('خطأ: ' + result.error.message)
        }
      }
    } catch (error) {
      console.error('[v0] Checkout error:', error)
      alert('حدث خطأ أثناء معالجة الدفع')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-slate-600 text-lg mb-4">سلتك فارغة</p>
            <Link
              href="/products"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
            >
              تصفح المنتجات
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-sm text-slate-600">
          <Link href="/" className="hover:text-slate-900">
            الرئيسية
          </Link>
          <ArrowRight className="w-4 h-4" />
          <Link href="/cart" className="hover:text-slate-900">
            السلة
          </Link>
          <ArrowRight className="w-4 h-4" />
          <span className="text-slate-900">الدفع</span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-8">إتمام الطلب</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <form onSubmit={handleCheckout} className="lg:col-span-2 space-y-6">
            {/* Delivery Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                معلومات التوصيل
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-400 bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-400 bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-400 bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    العنوان
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-400 bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    المدينة
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-400 bg-white text-slate-900"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                طريقة الدفع
              </h2>
              <p className="text-slate-700 mb-4">
                سيتم تحويلك إلى موقع Stripe الآمن للدفع ببطاقتك الائتمانية أو بطاقة الخصم.
              </p>
              <p className="text-sm text-slate-600">
                ✓ دفع آمن وموثوق
                <br />
                ✓ بيانات محمية بالتشفير
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-3 rounded-lg transition"
            >
              {loading ? 'جاري معالجة الطلب...' : 'متابعة الدفع'}
            </button>
          </form>

          {/* Order Summary */}
          <div className="h-fit bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              ملخص الطلب
            </h2>

            {/* Items */}
            <div className="space-y-4 mb-6 pb-6 border-b">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.id)
                if (!product) return null

                return (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-600">
                      {product.name} x {item.quantity}
                    </span>
                    <span className="font-semibold text-slate-900">
                      {(product.price * item.quantity).toLocaleString('ar-SA')}{' '}
                      ر.س
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Totals */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-600">
                <span>المجموع الفرعي</span>
                <span>{subtotal.toLocaleString('ar-SA')} ر.س</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>الشحن</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-green-600 font-semibold">مجاني</span>
                  ) : (
                    `${shipping.toLocaleString('ar-SA')} ر.س`
                  )}
                </span>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between font-bold text-lg">
                <span>المجموع</span>
                <span className="text-blue-600">
                  {total.toLocaleString('ar-SA')} ر.س
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
