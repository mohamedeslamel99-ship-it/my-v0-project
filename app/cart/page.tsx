'use client'

import { Header } from '@/components/header'
import { Trash2, ArrowRight } from 'lucide-react'
import { createClient } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import Link from 'next/link'

interface CartItem {
  id: string
  quantity: number
  product?: {
    id: string
    name: string
    price: number
    image_url: string
  }
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const cartData = JSON.parse(localStorage.getItem('cart') || '[]')
        setCart(cartData)

        if (cartData.length > 0) {
          const productIds = cartData.map((item: any) => item.id)
          const { data, error } = await supabase
            .from('products')
            .select('id, name, price, image_url')
            .in('id', productIds)

          if (error) throw error
          setProducts(data || [])
        }
      } catch (error) {
        console.error('[v0] Error fetching cart:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCart()
  }, [])

  const updateQuantity = (productId: string, quantity: number) => {
    const newCart = cart.map((item) =>
      item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
    )
    setCart(newCart)
    localStorage.setItem('cart', JSON.stringify(newCart))
  }

  const removeItem = (productId: string) => {
    const newCart = cart.filter((item) => item.id !== productId)
    setCart(newCart)
    localStorage.setItem('cart', JSON.stringify(newCart))
  }

  const getProductInfo = (productId: string) => {
    return products.find((p) => p.id === productId)
  }

  const subtotal = cart.reduce((sum, item) => {
    const product = getProductInfo(item.id)
    return sum + (product?.price || 0) * item.quantity
  }, 0)

  const shipping = subtotal > 200 ? 0 : 30
  const total = subtotal + shipping

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4" />
            <p className="text-slate-600">جاري تحميل السلة...</p>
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
          <span className="text-slate-900">سلة التسوق</span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-8">سلة التسوق</h1>

        {cart.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg">
            <p className="text-slate-600 text-lg mb-4">سلتك فارغة</p>
            <Link
              href="/products"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
            >
              تصفح المنتجات
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow divide-y">
                {cart.map((item) => {
                  const product = getProductInfo(item.id)
                  if (!product) return null

                  return (
                    <div key={item.id} className="p-6 flex gap-6">
                      {/* Product Image */}
                      <Link href={`/products/${item.id}`}>
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-24 h-24 object-cover rounded-lg bg-slate-100 hover:opacity-75 transition"
                        />
                      </Link>

                      {/* Product Info */}
                      <div className="flex-1">
                        <Link
                          href={`/products/${item.id}`}
                          className="font-semibold text-slate-900 hover:text-blue-600 transition"
                        >
                          {product.name}
                        </Link>
                        <p className="text-2xl font-bold text-slate-900 mt-2">
                          {product.price.toLocaleString('ar-SA')} ر.س
                        </p>

                        {/* Quantity Control */}
                        <div className="flex items-center gap-4 mt-4">
                          <div className="flex items-center border border-slate-300 rounded-lg w-fit">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  Math.max(1, item.quantity - 1)
                                )
                              }
                              className="px-3 py-1 text-slate-600 hover:bg-slate-100"
                            >
                              −
                            </button>
                            <span className="px-3 py-1 border-x border-slate-300">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="px-3 py-1 text-slate-600 hover:bg-slate-100"
                            >
                              +
                            </button>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-600 hover:text-red-700 transition flex items-center gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            حذف
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="text-right font-semibold">
                        {(product.price * item.quantity).toLocaleString('ar-SA')}{' '}
                        ر.س
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Order Summary */}
            <div className="h-fit bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                ملخص الطلب
              </h2>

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
                {shipping > 0 && (
                  <p className="text-xs text-slate-500">
                    شحن مجاني على طلبات تزيد عن 200 ريال
                  </p>
                )}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between font-bold text-lg">
                  <span>المجموع</span>
                  <span className="text-blue-600">
                    {total.toLocaleString('ar-SA')} ر.س
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
              >
                متابعة الدفع
              </Link>

              <Link
                href="/products"
                className="w-full mt-3 border border-slate-300 hover:bg-slate-50 text-slate-900 font-semibold py-3 rounded-lg transition text-center"
              >
                تابع التسوق
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
