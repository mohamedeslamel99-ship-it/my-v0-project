'use client'

import { Header } from '@/components/header'
import { Star, ShoppingCart, ArrowRight } from 'lucide-react'
import { createClient } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Product {
  id: string
  name: string
  description: string
  price: number
  original_price: number
  rating: number
  image_url: string
  category_id: string
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function ProductDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', params.id)
          .single()

        if (error) throw error
        setProduct(data)
      } catch (error) {
        console.error('[v0] Error fetching product:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [params.id])

  const handleAddToCart = () => {
    if (!product) return

    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      const existingItem = cart.find((item: any) => item.id === product.id)

      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        cart.push({ id: product.id, quantity })
      }

      localStorage.setItem('cart', JSON.stringify(cart))
      alert('تم إضافة المنتج للسلة')
      setQuantity(1)
    } catch (error) {
      console.error('[v0] Error adding to cart:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4" />
            <p className="text-slate-600">جاري تحميل المنتج...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-slate-600 text-lg mb-4">المنتج غير موجود</p>
            <Link href="/products" className="text-blue-600 hover:text-blue-700">
              العودة للمنتجات
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const discount = Math.round(
    ((product.original_price - product.price) / product.original_price) * 100
  )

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
          <Link href="/products" className="hover:text-slate-900">
            المنتجات
          </Link>
          <ArrowRight className="w-4 h-4" />
          <span className="text-slate-900">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-white rounded-lg overflow-hidden shadow">
            <div className="aspect-square bg-slate-100 relative">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discount > 0 && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-lg font-bold">
                  -{discount}%
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            {/* Title */}
            <h1 className="text-3xl font-bold text-slate-900 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < product.rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-slate-600">({product.rating}/5)</span>
            </div>

            {/* Price */}
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-bold text-slate-900">
                  {product.price.toLocaleString('ar-SA')} ر.س
                </span>
                <span className="text-lg text-slate-400 line-through">
                  {product.original_price.toLocaleString('ar-SA')} ر.س
                </span>
              </div>
              <p className="text-sm text-slate-600">
                توفير {((product.original_price - product.price) / product.original_price * 100).toFixed(0)}%
              </p>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-slate-900 mb-2">
                الوصف
              </h2>
              <p className="text-slate-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex gap-4 items-center">
              <div className="flex items-center border border-slate-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                  }
                  className="w-16 text-center py-2 border-x border-slate-300 focus:outline-none"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                أضف للسلة
              </button>
            </div>

            {/* Info Box */}
            <div className="mt-8 p-4 bg-slate-100 rounded-lg text-sm text-slate-700">
              <p className="mb-2">✓ شحن مجاني على الطلبات أكثر من 200 ريال</p>
              <p className="mb-2">✓ ضمان لمدة سنة واحدة</p>
              <p>✓ سياسة استرجاع 30 يوم</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
