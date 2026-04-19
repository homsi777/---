# شحن - نظام إدارة الشحن والمحاسبة

## نظرة عامة

هذا مشروع نموذج أولي (Prototype) frontend-only لنظام إدارة الشحن والمحاسبة desktop. تم بناؤه باستخدام React + TypeScript كمشروع تجريبي للموافقة على التصميم والوظائف قبل مرحلة التطوير الكاملة.

## التقنيات المستخدمة

- React 19
- TypeScript
- React Router DOM
- Vite

## هيكل المشروع

```
src/
├── components/     # مكونات مشتركة
│   └── Toast.tsx  # نظام الإشعارات
├── layouts/
│   └── Layout.tsx # الهيكل الرئيسي للتطبيق
├── mock/
│   └── api.ts     #数据和API المحاكاة
├── pages/         # الصفحات
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Customers.tsx
│   ├── SendersReceivers.tsx
│   ├── Cities.tsx
│   ├── GoodsTypes.tsx
│   ├── Drivers.tsx
│   ├── Vehicles.tsx
│   ├── Tariffs.tsx
│   ├── ShipmentEntry.tsx
│   ├── ShipmentList.tsx
│   ├── Manifest.tsx
│   ├── Delivery.tsx
│   ├── ReceiptVoucher.tsx
│   ├── PaymentVoucher.tsx
│   ├── JournalEntry.tsx
│   ├── Reports.tsx
│   ├── PrintPreview.tsx
│   └── Settings.tsx
├── types/
│   └── index.ts   # تعريفات الأنواع
├── App.tsx        # المكون الرئيسي
├── main.tsx      # نقطة الدخول
└── index.css     # الأنماط
```

## ما تم إنجازه

### 1. شاشات Login و Dashboard
- شاشة تسجيل الدخول مع وضع تجريبي
- لوحة تحكم تعرض الإحصائيات

### 2. شاشات البيانات الأساسية (Master Data)
- العملاء (Customers)
- المرسلين والمستلمين
- المدن/البلدان
- أنواع البضائع
- السائقين
- المركبات
- تعريف الأسعار (Tariffs)

### 3. شاشات الشحن
- إدخال شحنة (Shipment Entry)
- قائمة الشحنات (Shipment List)
- تحميل Manifest
- التسليم

### 4. شاشات المحاسبة
- سندات القبض
- سندات الدفع
- القيود المحاسبية

### 5. التقارير والطباعة
- التقارير (يومي، وجهة، سائق، ...)
- معاينة الطباعة (A4 و 80mm)

### 6. الإعدادات
- إعدادات الشبكة (وضع مستقل/مضيف/طرفية)

## ما تم محاكاته

- ✅ بيانات وهمية لجميع الكيانات
- ✅ عمليات CRUD محاكاة
- ✅ التنقل بين الشاشات
- ✅ حالات التحميل والفترات
- ✅ رسائل toast للإشعارات
- ✅ طباعة محاكاة

## ما لم يتم تنفيذه (محجوز للمرحلة التالية)

- ❌ قاعدة بيانات SQLite
- ❌ Backend API حقيقي
- ❌ طباعة فعلية
- ❌ محاسبة posting
- ❌ شبكة محلية (LAN)
- ❌ صلاحيات المستخدمين

## تشغيل المشروع

```bash
npm run dev
```

ثم افتح http://localhost:5173

للتسجيل الدخول التجريبي:
- اسم المستخدم: admin
- كلمة المرور: demo123
