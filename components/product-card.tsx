'use client'

import Link from 'next/link'
import { ShoppingCart, Star } from 'lucide-react'
import { useState } from 'react'

interface ProductCardProps {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  rating: number
  image: string
  onAddToCart: () => void
}

export function ProductCard({
  id,
  name,
  description,
  price,
  originalPrice,
  rating,
  image,
  onAddToCart,
}: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false)
  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    setIsAdding(true)
    try {
      await onAddToCart()
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <Link href={`/products/${id}`}>
      <div className="group h-full bg-white border border-slate-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-blue-300 cursor-pointer flex flex-col">
        {/* Image Container */}
        <div className="relative bg-slate-100 aspect-square overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {discount > 0 && (
            <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
              -{discount}%
            </div>
          )}
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity" />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-4">
          {/* Category Badge */}
          <div className="mb-2">
            <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
              إلكترونيات
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-slate-900 mb-2 line-clamp-2 text-sm group-hover:text-blue-600 transition">
            {name}
          </h3>

          {/* Description */}
          <p className="text-xs text-slate-600 mb-3 line-clamp-2 flex-1">
            {description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-slate-600">({rating}/5)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg font-bold text-slate-900">
              {price.toLocaleString('ar-SA')} ر.س
            </span>
            {originalPrice && (
              <span className="text-sm text-slate-400 line-through">
                {originalPrice.toLocaleString('ar-SA')} ر.س
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2 text-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            {isAdding ? 'جاري الإضافة...' : 'أضف للسلة'}
          </button>
        </div>
      </div>
    </Link>
  )
}
