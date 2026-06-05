// ============================================================
// Vane Label — Core TypeScript Types
// ============================================================
 
export interface Product {
  id: string
  name: string
  slug: string
  category: string
  price: number          // PKR
  originalPrice?: number // PKR (for sale items)
  description: string
  details: string[]
  images: string[]       // emoji placeholders; swap for real URLs
  sizes: string[]
  colors: Color[]
  badge?: 'New' | 'Sale' | 'Limited' | 'Bestseller'
  featured?: boolean
  inStock: boolean
  rating: number
  reviews: number
}
 
export interface Color {
  name: string
  hex: string
}
 
export interface CartItem {
  product: Product
  size: string
  color: Color
  quantity: number
}
 
export interface CheckoutForm {
  fullName: string
  phone: string
  email: string
  address: string
  city: string
  notes: string
}
 
export interface Order {
  id: string
  customer: CheckoutForm
  items: CartItem[]
  total: number
  shipping: number
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered'
  createdAt: string
}
 
export interface Testimonial {
  id: string
  name: string
  city: string
  rating: number
  comment: string
  product: string
  avatar: string
}