/**
 * إعدادات التطبيق الثابتة
 */

export const SITE_CONFIG = {
  name: 'TechHub',
  description: 'متجر متخصص في بيع أجهزة إلكترونية عالية الجودة بأسعار تنافسية',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: '/og-image.png',
  links: {
    twitter: 'https://twitter.com',
    github: 'https://github.com',
    instagram: 'https://instagram.com',
  },
}

export const SHOPPING_CONFIG = {
  // رسوم الشحن
  freeShippingThreshold: 200, // 200 SAR
  standardShippingCost: 30, // 30 SAR
  
  // الحد الأدنى والأقصى للطلب
  minOrderAmount: 0,
  maxOrderAmount: 999999,
  
  // أوقات معالجة الطلبات
  processingTime: '24-48 ساعة',
  deliveryTime: '3-5 أيام عمل',
}

export const PRODUCT_CONFIG = {
  // عدد المنتجات في الصفحة الواحدة
  itemsPerPage: 12,
  
  // تقييم افتراضي
  defaultRating: 4.5,
  
  // صور افتراضية
  defaultImage: '/images/placeholder.png',
}

export const STRIPE_CONFIG = {
  currency: 'sar',
  locale: 'ar',
}

export const SUPABASE_TABLES = {
  products: 'products',
  orders: 'orders',
  orderItems: 'order_items',
  categories: 'categories',
  users: 'users',
}

export const PAYMENT_STATUS = {
  pending: 'معلق',
  processing: 'قيد المعالجة',
  completed: 'مكتمل',
  cancelled: 'ملغى',
  refunded: 'مسترجع',
}

export const ORDER_STATUS = {
  pending: 'معلق',
  confirmed: 'مؤكد',
  shipped: 'مرسل',
  delivered: 'مسلم',
  cancelled: 'ملغى',
}

export const VALIDATION = {
  email: {
    min: 5,
    max: 255,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  password: {
    min: 8,
    max: 128,
  },
  phone: {
    min: 10,
    max: 20,
  },
  name: {
    min: 2,
    max: 100,
  },
}

export const STORAGE_KEYS = {
  cart: 'cart',
  user: 'user',
  preferences: 'preferences',
  theme: 'theme',
}
