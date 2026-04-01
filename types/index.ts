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

export interface CartItem {
  id: string
  quantity: number
}

export interface Order {
  id: string
  stripe_session_id: string
  customer_email: string
  customer_name: string
  customer_phone: string
  customer_address: string
  customer_city: string
  status: 'pending' | 'processing' | 'completed' | 'cancelled'
  total: number
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  created_at: string
}

export interface Category {
  id: string
  name: string
  description: string
  created_at: string
}

export interface User {
  id: string
  email: string
  name: string
  phone: string
  created_at: string
}

export interface CheckoutFormData {
  email: string
  name: string
  phone: string
  address: string
  city: string
}
