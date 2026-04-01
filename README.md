# TechHub - متجر الإلكترونيات

متجر إلكتروني حديث وكامل متخصص في بيع الأجهزة والمنتجات الإلكترونية. مبني باستخدام Next.js 16 و Supabase و Stripe.

## الميزات

✨ **واجهة مستخدم احترافية وأنيقة**
- تصميم استجابي يعمل على جميع الأجهزة
- تجربة مستخدم سلسة وسريعة
- عربي كامل (RTL)

🛍️ **تجربة التسوق المتكاملة**
- عرض المنتجات مع البحث والتصفية
- سلة تسوق ديناميكية
- نظام دفع آمن مع Stripe
- تتبع الطلبات

🔐 **أمان واحترافية**
- Stripe للدفع الآمن
- Supabase للبيانات الموثوقة
- معايير عالية للأمان والخصوصية

📦 **إدارة المنتجات**
- قاعدة بيانات شاملة للمنتجات
- تقييمات والتعليقات
- إدارة الفئات

## البدء السريع

### متطلبات النظام
- Node.js 18+ و npm/pnpm/yarn
- حساب Supabase
- حساب Stripe

### خطوات التثبيت

1. **استنساخ المشروع واتباع تعليمات الـ shadcn CLI:**
```bash
npx shadcn-cli@latest init my-project
cd my-project
```

2. **نسخ الملفات من المشروع:**
   - نسخ جميع الملفات من `/app` إلى مشروعك
   - نسخ مكونات من `/components`

3. **تثبيت المكتبات المطلوبة:**
```bash
npm install @supabase/supabase-js stripe @stripe/js
```

4. **إعداد متغيرات البيئة:**
   - انسخ `.env.example` إلى `.env.local`
   - أضف مفاتيحك من Supabase و Stripe

```env
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
STRIPE_SECRET_KEY=sk_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. **إعداد قاعدة البيانات:**
   - افتح Supabase console
   - اذهب إلى SQL Editor
   - انسخ وشغّل محتوى `scripts/setup-database.sql`

6. **تشغيل المشروع:**
```bash
npm run dev
```

ثم افتح [http://localhost:3000](http://localhost:3000)

## هيكل المشروع

```
app/
├── page.tsx                 # الصفحة الرئيسية
├── products/
│   ├── page.tsx            # قائمة المنتجات
│   └── [id]/page.tsx       # تفاصيل المنتج
├── cart/
│   └── page.tsx            # سلة التسوق
├── checkout/
│   └── page.tsx            # صفحة الدفع
├── orders/
│   └── page.tsx            # صفحة الطلبات
├── api/
│   └── checkout/route.ts   # API للدفع مع Stripe
└── globals.css             # الأنماط العام

components/
├── header.tsx              # رأس الصفحة
└── product-card.tsx        # بطاقة المنتج

scripts/
└── setup-database.sql      # إنشاء قاعدة البيانات
```

## الصفحات الرئيسية

- **/** - الصفحة الرئيسية مع المنتجات المميزة
- **/products** - قائمة جميع المنتجات
- **/products/[id]** - تفاصيل المنتج الواحد
- **/cart** - سلة التسوق
- **/checkout** - صفحة الدفع
- **/orders** - تأكيد الطلبات

## دعم Stripe

### إعداد Stripe

1. إنشء حساب على [stripe.com](https://stripe.com)
2. الحصول على المفاتيح من لوحة التحكم:
   - `Publishable Key` (يبدأ بـ pk_)
   - `Secret Key` (يبدأ بـ sk_)
3. إضافتها إلى متغيرات البيئة

### الدفع

- تحويل آمن إلى نموذج Stripe Checkout
- دعم الدفع ببطاقات الائتمان والخصم
- معالجة آمنة للعملات (SAR)

## تخصيص المشروع

### تغيير الألوان والعلامة التجارية

عدّل `app/globals.css` لتغيير الألوان الأساسية:
```css
:root {
  --primary: your_color;
  --accent: your_color;
}
```

### تغيير البيانات

عدّل `scripts/setup-database.sql` لإضافة منتجاتك الخاصة

### تغيير الرسائل والنصوص

ابحث عن النصوص في المكونات واستبدلها بالمحتوى الخاص بك

## الدعم والمساعدة

إذا واجهت أي مشاكل:

1. تحقق من متغيرات البيئة
2. تأكد من إنشاء جداول Supabase
3. تحقق من مفاتيح Stripe
4. اطلع على رسائل الخطأ في Console

## الترخيص

MIT License - استخدم هذا المشروع بحرية في مشاريعك الخاصة والتجارية.

---

مصنوع بـ ❤️ باستخدام Next.js 16 و Supabase و Stripe
