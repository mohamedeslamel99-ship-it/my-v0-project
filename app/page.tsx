'use client'

import { Header } from '@/components/header'
import { ProductCard } from '@/components/product-card'
import { Zap, Truck, Shield, Star } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'

interface Product {
  id: string
  name: string
  description: string
  price: number
  original_price: number
  rating: number
  image_url: string
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('rating', { ascending: false })
          .limit(8)

        if (error) throw error
        setFeaturedProducts(data || [])
      } catch (error) {
        console.error('[v0] Error fetching featured products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedProducts()
  }, [])

  const handleAddToCart = async (productId: string) => {
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      const existingItem = cart.find((item: any) => item.id === productId)

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        cart.push({ id: productId, quantity: 1 })
      }

      localStorage.setItem('cart', JSON.stringify(cart))
      alert('تم إضافة المنتج للسلة')
    } catch (error) {
      console.error('[v0] Error adding to cart:', error)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            مرحباً بك في TechHub
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            اكتشف أحدث الأجهزة الإلكترونية والتقنيات الحديثة بأسعار تنافسية
          </p>
          <Link
            href="/products"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition text-lg"
          >
            تصفح المنتجات الآن
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              أسعار تنافسية
            </h3>
            <p className="text-slate-600">
              نوفر أفضل الأسعار على أحدث المنتجات في السوق
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-4 rounded-full">
                <Truck className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              شحن سريع وآمن
            </h3>
            <p className="text-slate-600">
              شحن مجاني على الطلبات فوق 200 ريال مع تتبع سهل
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-purple-100 p-4 rounded-full">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              ضمان وحماية
            </h3>
            <p className="text-slate-600">
              ضمان سنة واحدة وسياسة استرجاع 30 يوم بدون تعقيدات
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            المنتجات المميزة
          </h2>
          <p className="text-slate-600">
            اكتشف أكثر المنتجات تقييماً من قبل عملائنا
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4" />
              <p className="text-slate-600">جاري تحميل المنتجات...</p>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  description={product.description}
                  price={product.price}
                  originalPrice={product.original_price}
                  rating={product.rating}
                  image={product.image_url}
                  onAddToCart={() => handleAddToCart(product.id)}
                />
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/products"
                className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-8 rounded-lg transition"
              >
                عرض جميع المنتجات
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Testimonials Section */}
      <section className="bg-blue-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            ماذا يقول عملاؤنا
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-slate-700 mb-4">
                  منتجات عالية الجودة وخدمة عملاء ممتازة. أنصح الجميع بالتسوق من هنا!
                </p>
                <p className="font-semibold text-slate-900">
                  عميل سعيد {i}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            جاهز للتسوق الآن؟
          </h2>
          <p className="text-slate-300 mb-8 text-lg">
            استكشف مجموعتنا الكاملة من الأجهزة الإلكترونية الحديثة
          </p>
          <Link
            href="/products"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition text-lg"
          >
            ابدأ التسوق
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* About */}
            <div>
              <h3 className="text-white font-bold mb-4">عن TechHub</h3>
              <p className="text-sm">
                متجر متخصص في بيع أجهزة إلكترونية عالية الجودة بأسعار تنافسية
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-white font-bold mb-4">الروابط</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/products" className="hover:text-white">
                    المنتجات
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    من نحن
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    الشروط والأحكام
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-white font-bold mb-4">التواصل</h3>
              <ul className="space-y-2 text-sm">
                <li>البريد: info@techhub.sa</li>
                <li>الهاتف: +966 5 12345678</li>
                <li>الساعات: 9ص - 9م</li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-white font-bold mb-4">تابعنا</h3>
              <div className="space-y-2 text-sm">
                <p>فيسبوك</p>
                <p>تويتر</p>
                <p>انستغرام</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 text-sm text-center">
            <p>© 2024 TechHub. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
