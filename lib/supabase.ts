import { createClient } from '@supabase/supabase-js'

/**
 * Supabase client للتطبيق
 * يُستخدم للوصول إلى قاعدة البيانات من الخادم
 */
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

/**
 * نوع المنتج
 */
export interface Product {
  id: string
  name: string
  description: string
  price: number
  original_price: number
  rating: number
  image_url: string
  category_id: string
  stock: number
  created_at: string
  updated_at: string
}

/**
 * نوع الطلب
 */
export interface Order {
  id: string
  stripe_session_id: string
  customer_email: string
  customer_name: string
  customer_phone: string
  customer_address: string
  customer_city: string
  status: string
  total: number
  created_at: string
  updated_at: string
}

/**
 * جلب جميع المنتجات
 */
export async function fetchProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[v0] Error fetching products:', error)
    return []
  }

  return data as Product[]
}

/**
 * جلب منتج واحد باستخدام الـ ID
 */
export async function fetchProductById(id: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('[v0] Error fetching product:', error)
    return null
  }

  return data as Product
}

/**
 * جلب المنتجات حسب الفئة
 */
export async function fetchProductsByCategory(categoryId: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category_id', categoryId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[v0] Error fetching products by category:', error)
    return []
  }

  return data as Product[]
}

/**
 * جلب المنتجات الأفضل تقييماً
 */
export async function fetchFeaturedProducts(limit = 8) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('rating', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('[v0] Error fetching featured products:', error)
    return []
  }

  return data as Product[]
}

/**
 * جلب الفئات
 */
export async function fetchCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true })

  if (error) {
    console.error('[v0] Error fetching categories:', error)
    return []
  }

  return data
}

/**
 * إنشاء طلب جديد
 */
export async function createOrder(orderData: Partial<Order>) {
  const { data, error } = await supabase
    .from('orders')
    .insert([orderData])
    .select()

  if (error) {
    console.error('[v0] Error creating order:', error)
    return null
  }

  return data[0] as Order
}

/**
 * جلب الطلب باستخدام Stripe Session ID
 */
export async function fetchOrderBySessionId(sessionId: string) {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('stripe_session_id', sessionId)
    .single()

  if (error) {
    console.error('[v0] Error fetching order:', error)
    return null
  }

  return data as Order
}

/**
 * تحديث حالة الطلب
 */
export async function updateOrderStatus(
  orderId: string,
  status: string
) {
  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)
    .select()

  if (error) {
    console.error('[v0] Error updating order:', error)
    return null
  }

  return data[0] as Order
}

/**
 * إضافة عنصر طلب
 */
export async function addOrderItem(orderItemData: {
  order_id: string
  product_id: string
  quantity: number
  price: number
}) {
  const { data, error } = await supabase
    .from('order_items')
    .insert([orderItemData])
    .select()

  if (error) {
    console.error('[v0] Error adding order item:', error)
    return null
  }

  return data[0]
}

/**
 * جلب عناصر الطلب
 */
export async function fetchOrderItems(orderId: string) {
  const { data, error } = await supabase
    .from('order_items')
    .select('*, products(*)')
    .eq('order_id', orderId)

  if (error) {
    console.error('[v0] Error fetching order items:', error)
    return []
  }

  return data
}

/**
 * البحث عن المنتجات
 */
export async function searchProducts(query: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .ilike('name', `%${query}%`)
    .or(`description.ilike.%${query}%`)
    .limit(20)

  if (error) {
    console.error('[v0] Error searching products:', error)
    return []
  }

  return data as Product[]
}

/**
 * تحديث مستوى الأسهم للمنتج
 */
export async function updateProductStock(
  productId: string,
  newStock: number
) {
  const { data, error } = await supabase
    .from('products')
    .update({ stock: newStock })
    .eq('id', productId)
    .select()

  if (error) {
    console.error('[v0] Error updating product stock:', error)
    return null
  }

  return data[0] as Product
}
