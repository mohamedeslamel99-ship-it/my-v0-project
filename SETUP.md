# دليل الإعداد الكامل - TechHub

اتبع هذه الخطوات لتشغيل متجر TechHub الإلكتروني على جهازك.

## الخطوة 1️⃣: إعداد Supabase

### 1.1 إنشاء حساب Supabase
1. اذهب إلى [supabase.com](https://supabase.com)
2. سجّل حساباً جديداً
3. أنشئ مشروعاً جديداً

### 1.2 الحصول على المفاتيح
1. في لوحة التحكم، اذهب إلى Settings → API
2. انسخ:
   - **Project URL** - ستستخدمه في `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** - ستستخدمه في `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 1.3 إنشاء جداول قاعدة البيانات
1. في Supabase، اذهب إلى SQL Editor
2. انسخ جميع محتوى `scripts/setup-database.sql`
3. الصقه وشغّل الاستعلام

✅ الآن لديك جداول المنتجات والطلبات والمستخدمين

---

## الخطوة 2️⃣: إعداد Stripe

### 2.1 إنشاء حساب Stripe
1. اذهب إلى [stripe.com](https://stripe.com)
2. سجّل حساباً جديداً (اختر البلد والعملة)

### 2.2 الحصول على المفاتيح
1. في لوحة التحكم، اذهب إلى Developers → API Keys
2. انسخ المفاتيح:
   - **Secret Key** (يبدأ بـ sk_) - ستستخدمه في `STRIPE_SECRET_KEY`
   - **Publishable Key** (يبدأ بـ pk_) - ستستخدمه في `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

### 2.3 إعداد Webhook (اختياري - للإنتاج)
1. اذهب إلى Developers → Webhooks
2. أضف endpoint جديد بـ URL: `https://yourdomain.com/api/webhooks/stripe`
3. حدد الأحداث المطلوبة (مثل `checkout.session.completed`)
4. انسخ Signing Secret وأضفه إلى متغيرات البيئة

---

## الخطوة 3️⃣: تكوين المشروع

### 3.1 إنشاء ملف متغيرات البيئة
أنشئ ملف `.env.local` في جذر المشروع:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI...

# Stripe
STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_PUBLIC_KEY

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Webhook (اختياري)
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET
```

⚠️ **لا تشارك هذا الملف مع أحد! أضفه إلى `.gitignore`**

---

## الخطوة 4️⃣: تشغيل المشروع

### 4.1 تثبيت المكتبات
```bash
npm install
# أو
pnpm install
# أو
yarn install
```

### 4.2 تشغيل الخادم
```bash
npm run dev
```

### 4.3 فتح في المتصفح
افتح [http://localhost:3000](http://localhost:3000) 🎉

---

## الخطوة 5️⃣: اختبار المشروع

### 5.1 تصفح المنتجات
- اذهب إلى `/products`
- يجب أن ترى المنتجات التي أضفتها في قاعدة البيانات

### 5.2 إضافة للسلة
- اختر منتجاً وأضفه للسلة
- البيانات تُحفظ في `localStorage` للتطوير

### 5.3 اختبار الدفع (Mode Test في Stripe)
للاختبار، استخدم بطاقات Stripe التجريبية:

| الدفع | البطاقة | CVC | التاريخ |
|------|--------|-----|--------|
| ناجح | 4242 4242 4242 4242 | أي 3 أرقام | أي تاريخ مستقبلي |
| فشل | 4000 0000 0000 0002 | أي 3 أرقام | أي تاريخ مستقبلي |

---

## الخطوة 6️⃣: النشر على Vercel

### 6.1 دفع الكود إلى GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

### 6.2 نشر على Vercel
1. اذهب إلى [vercel.com](https://vercel.com)
2. اختر "Import Project"
3. اختر مستودع GitHub الخاص بك
4. أضف متغيرات البيئة في الإعدادات

✅ الآن موقعك متاح على الإنترنت!

---

## استكشاف الأخطاء

### ❌ "خطأ في الاتصال بـ Supabase"
- تحقق من `NEXT_PUBLIC_SUPABASE_URL` و `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- تأكد من تشغيل جداول قاعدة البيانات

### ❌ "خطأ في الدفع"
- تحقق من `STRIPE_SECRET_KEY` و `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- تأكد من أنك تستخدم مفاتيح الاختبار (Test mode)

### ❌ "الصفحة بيضاء/فارغة"
1. افتح Developer Tools (F12)
2. تحقق من Console للأخطاء
3. تحقق من Network لمعرفة الـ API calls المفشلة

---

## تخصيص المشروع

### تغيير اسم المتجر
1. ابحث عن "TechHub" في `app/layout.tsx` و `components/header.tsx`
2. استبدله باسم متجرك

### تغيير الألوان
عدّل `app/globals.css` وابحث عن المتغيرات اللونية:
```css
:root {
  --primary: your_color;
  --accent: your_color;
}
```

### إضافة منتجات جديدة
1. افتح Supabase
2. اذهب إلى جدول `products`
3. أضف منتجات جديدة مباشرة

---

## الدعم

- 📚 [وثائق Supabase](https://supabase.com/docs)
- 📚 [وثائق Stripe](https://stripe.com/docs)
- 📚 [وثائق Next.js](https://nextjs.org/docs)

---

تم الإعداد بنجاح! 🎉 استمتع بـ TechHub الخاص بك!
