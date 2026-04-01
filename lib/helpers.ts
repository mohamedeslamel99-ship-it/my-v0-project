/**
 * تنسيق الأرقام بالعملة السعودية
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
  }).format(amount)
}

/**
 * حساب نسبة الخصم
 */
export function calculateDiscount(original: number, current: number): number {
  if (original <= 0) return 0
  return Math.round(((original - current) / original) * 100)
}

/**
 * الحصول على تقييم نجوم (1-5)
 */
export function getStarRating(count: number): number {
  const rating = Math.max(1, Math.min(5, count))
  return Math.round(rating)
}

/**
 * تنسيق التاريخ
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateObj.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * حساب سعر الشحن
 */
export function calculateShipping(subtotal: number): number {
  return subtotal > 200 ? 0 : 30
}

/**
 * حساب المجموع النهائي
 */
export function calculateTotal(subtotal: number, shipping: number = 0): number {
  return subtotal + shipping
}

/**
 * التحقق من صحة البريد الإلكتروني
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * التحقق من صحة رقم الهاتف السعودي
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^(\+966|0)(5[0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|6[0-9]|7[0-9]|8[0-9]|9[0-9])[0-9]{7}$/
  return phoneRegex.test(phone.replace(/\s+/g, ''))
}

/**
 * تقصير النص
 */
export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

/**
 * تحويل السنتات إلى الريالات (للـ Stripe)
 */
export function centsToDinars(cents: number): number {
  return cents / 100
}

/**
 * تحويل الريالات إلى السنتات (للـ Stripe)
 */
export function dinarsToCents(dinars: number): number {
  return Math.round(dinars * 100)
}

/**
 * التحقق من الأداء
 */
export function timeSince(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  const seconds = Math.floor((new Date().getTime() - dateObj.getTime()) / 1000)

  if (seconds < 60) return 'للتو'
  if (seconds < 3600) return `قبل ${Math.floor(seconds / 60)} دقيقة`
  if (seconds < 86400) return `قبل ${Math.floor(seconds / 3600)} ساعة`
  if (seconds < 2592000) return `قبل ${Math.floor(seconds / 86400)} يوم`
  return `قبل ${Math.floor(seconds / 2592000)} شهر`
}
