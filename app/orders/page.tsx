'use client'

import { Header } from '@/components/header'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function OrdersPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [orderStatus, setOrderStatus] = useState<'pending' | 'success' | 'empty'>(
    'empty'
  )

  useEffect(() => {
    if (sessionId) {
      setOrderStatus('success')
      // Clear cart
      localStorage.removeItem('cart')
    }
  }, [sessionId])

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
          <span className="text-slate-900">طلباتي</span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-8">طلباتي</h1>

        {orderStatus === 'success' && sessionId ? (
          <div className="bg-white rounded-lg shadow p-8">
            <div className="text-center">
              <div className="inline-block bg-green-100 rounded-full p-4 mb-4">
                <svg
                  className="w-12 h-12 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                شكراً لطلبك!
              </h2>
              <p className="text-slate-600 mb-4">
                تم استلام طلبك بنجاح. سيتم إرسال تأكيد الطلب إلى بريدك الإلكتروني.
              </p>
              <p className="text-slate-600 mb-8">
                رقم الجلسة: <span className="font-semibold">{sessionId}</span>
              </p>

              <div className="bg-blue-50 rounded-lg p-6 mb-8 text-left">
                <h3 className="font-bold text-slate-900 mb-4">
                  ماذا بعد الآن؟
                </h3>
                <ul className="space-y-2 text-slate-700">
                  <li>
                    ✓ سيتم معالجة طلبك خلال 24 ساعة عمل
                  </li>
                  <li>
                    ✓ ستتلقى تحديث حالة الشحن عبر البريد الإلكتروني
                  </li>
                  <li>
                    ✓ يمكنك تتبع طلبك من صفحة "طلباتي" باستخدام بريدك الإلكتروني
                  </li>
                </ul>
              </div>

              <div className="space-y-3 sm:space-y-0 sm:space-x-3 sm:flex sm:justify-center">
                <Link
                  href="/products"
                  className="block sm:inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                >
                  تابع التسوق
                </Link>
                <Link
                  href="/"
                  className="block sm:inline-block border border-slate-300 hover:bg-slate-50 text-slate-900 font-semibold py-2 px-6 rounded-lg transition"
                >
                  الذهاب للرئيسية
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow p-8">
            <div className="text-center">
              <svg
                className="w-16 h-16 text-slate-400 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                لا توجد طلبات
              </h2>
              <p className="text-slate-600 mb-8">
                لم تقم بأي طلبات حتى الآن. ابدأ التسوق الآن!
              </p>

              <div className="space-y-3 sm:space-y-0 sm:space-x-3 sm:flex sm:justify-center">
                <Link
                  href="/products"
                  className="block sm:inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                >
                  تصفح المنتجات
                </Link>
                <Link
                  href="/"
                  className="block sm:inline-block border border-slate-300 hover:bg-slate-50 text-slate-900 font-semibold py-2 px-6 rounded-lg transition"
                >
                  الذهاب للرئيسية
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
