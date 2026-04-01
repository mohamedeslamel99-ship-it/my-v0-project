'use client'

import Link from 'next/link'
import { ShoppingCart, Search, Menu } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white border-b border-slate-700 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:text-slate-200 transition">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">T</span>
            </div>
            <span>TechHub</span>
          </Link>

          {/* Search - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xs mx-8">
            <div className="w-full relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="ابحث عن المنتجات..."
                className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-400 text-sm text-white placeholder-slate-400"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/products" className="hover:text-blue-400 transition text-sm">
              المنتجات
            </Link>
            <Link href="/orders" className="hover:text-blue-400 transition text-sm">
              طلباتي
            </Link>
          </nav>

          {/* Cart Button */}
          <Link
            href="/cart"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition font-medium text-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">السلة</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden ml-4 p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-slate-700">
            <div className="mt-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="ابحث..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-400 text-sm text-white placeholder-slate-400"
                />
              </div>
            </div>
            <Link href="/products" className="block py-2 hover:text-blue-400 transition">
              المنتجات
            </Link>
            <Link href="/orders" className="block py-2 hover:text-blue-400 transition">
              طلباتي
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
