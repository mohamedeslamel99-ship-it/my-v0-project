# البدء السريع ⚡

دليل سريع لتشغيل TechHub في أقل من 5 دقائق.

## 1️⃣ متطلبات أساسية

- ✅ Node.js 18+
- ✅ حساب Supabase مجاني
- ✅ حساب Stripe مجاني

## 2️⃣ إعداد البيئة (2 دقيقة)

### انسخ البيئة
```bash
cp .env.example .env.local
```

### أضف المفاتيح في `.env.local`
```
NEXT_PUBLIC_SUPABASE_URL=اذهب إلى supabase.com → Project Settings → API
NEXT_PUBLIC_SUPABASE_ANON_KEY=انسخ مفتاح anon العام
STRIPE_SECRET_KEY=اذهب إلى stripe.com → Developers → API Keys
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=انسخ Publishable Key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 3️⃣ إعداد قاعدة البيانات (1 دقيقة)

### في Supabase:
1. اذهب إلى **SQL Editor**
2. **أنشئ Query جديدة**
3. انسخ محتوى `scripts/setup-database.sql`
4. **اشغل الاستعلام** ✨

## 4️⃣ تشغيل التطبيق (1 دقيقة)

```bash
# تثبيت المكتبات
npm install

# تشغيل الخادم
npm run dev
```

## 5️⃣ اختبر التطبيق

افتح: [http://localhost:3000](http://localhost:3000) 🚀

- ✅ تصفح المنتجات
- ✅ أضف للسلة
- ✅ جرب الدفع (استخدم بطاقة الاختبار: 4242 4242 4242 4242)

---

## 📸 الميزات المتاحة فوراً

| الصفحة | الوصف |
|------|-------|
| `/` | الرئيسية - منتجات مميزة |
| `/products` | جميع المنتجات |
| `/products/[id]` | تفاصيل المنتج |
| `/cart` | سلة التسوق |
| `/checkout` | الدفع الآمن |
| `/orders` | تأكيد الطلبات |

---

## 🎨 تخصيص سريع

### غيّر اسم المتجر:
ابحث عن `TechHub` في هذه الملفات واستبدلها:
- `app/layout.tsx`
- `components/header.tsx`
- `app/page.tsx`

### غيّر الألوان:
عدّل `app/globals.css` - ابحث عن `--primary` و `--accent`

### أضف منتجاتك:
في Supabase، افتح جدول `products` وأضف صفوف جديدة

---

## 🚀 النشر على Vercel (مجاني)

```bash
# 1. دفع الكود إلى GitHub
git push origin main

# 2. اذهب إلى vercel.com
# 3. اختر "Import Project"
# 4. اختر مستودعك
# 5. أضف متغيرات البيئة
# 6. Deploy!
```

---

## 🆘 مشاكل شائعة

### ❌ "Supabase connection failed"
```
✅ حقق: هل SUPABASE_URL صحيح؟
✅ حقق: هل SUPABASE_ANON_KEY صحيح؟
✅ حقق: هل شغلت قاعدة البيانات؟
```

### ❌ "Stripe payment failed"
```
✅ حقق: أنت في Test mode؟ (بطاقة 4242 4242 4242 4242)
✅ حقق: هل STRIPE_SECRET_KEY صحيح؟
✅ استخدم بطاقات الاختبار الصحيحة
```

### ❌ "Port 3000 is already in use"
```bash
# اختر port آخر
npm run dev -- -p 3001
```

---

## 📚 التعمق أكثر

- 📖 اقرأ `SETUP.md` للإعداد المفصل
- 📖 اقرأ `README.md` لفهم الهيكل الكامل
- 📖 ابحث في `app/` لفهم الصفحات

---

## ✨ النقاط التالية

1. إضافة نظام المستخدمين والحسابات
2. إضافة نظام التقييمات والتعليقات
3. إضافة لوحة تحكم الإدارة
4. تحسين محرك البحث والتصفية
5. إضافة خيارات الدفع الإضافية

---

استمتع! 🎉
