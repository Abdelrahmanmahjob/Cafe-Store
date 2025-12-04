# Cafe Store

## English

**Project**: Cafe Store — a small React + Vite storefront used for training and demos.

**Description**: Front-end demo for a cafe/e-commerce store. Features a menu, product listing, cart, checkout flow, and a basic admin dashboard for products and orders.

**Key features**

- Menu browsing and category filters
- Cart with item quantity and summary
- Checkout form and order summary
- Dashboard pages for product and order management

**Tech stack**

- React
- Vite
- Supabase (client in `src/lib/supabase.js`)
- TanStack Query / React Query (optional — `src/lib/queryClient.js`)

**Requirements**

- Node.js (>= 16 recommended)
- npm

**Quick start**

1. Install dependencies:

```powershell
npm install
```

2. Run development server:

```powershell
npm run dev
```

3. Build for production:

```powershell
npm run build
```

4. Preview production build locally:

```powershell
npm run preview
```

**Environment variables**

- Create a `.env` file at the project root if you need to provide keys for external services (example variables shown below). See `src/lib/supabase.js` for exact variable names used by the app.

Example (`.env` / `.env.local`):

```text
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**Project structure (high level)**

- `src/` — application source
- `src/components/` — grouped UI components (menu, cart, checkout, dashboard)
- `src/pages/` — route pages (Home, Menu, Cart, Checkout, Dashboard)
- `src/context/` — React contexts (Auth, Cart)
- `src/lib/` — helpers (Supabase client, query client)

**Scripts**

- `npm run dev` — start dev server
- `npm run build` — create production build
- `npm run preview` — preview production build

**Contributing**

- Fork the repository, create a feature branch, make changes, and open a pull request. Describe your changes and keep commits focused.

**License**

- Add a `LICENSE` file with your chosen license. This repository does not include a license by default.

**Contact**

- Add your name or contact info here for maintainers or contributors.

---

## العربية

**المشروع**: متجر كافيه — تطبيق واجهة متجر صغير مبني بـ React و Vite لأغراض التدريب والعرض.

**الوصف**: مثال لواجهة متجر إلكتروني / كافيه يتضمن عرض قائمة المنتجات، سلة مشتريات، نموذج إتمام الطلب، ولوحة إدارة بسيطة للمنتجات والطلبات.

**الميزات الرئيسية**

- تصفح القائمة وتصفيتها حسب الفئات
- سلة مشتريات مع تعديل الكمية ومُلخص الأسعار
- نموذج إتمام الطلب ومُلخص الطلب
- صفحات لوحة الإدارة لإدارة المنتجات والطلبات

**التقنيات**

- React
- Vite
- Supabase (العميل في `src/lib/supabase.js`)
- TanStack Query / React Query (اختياري — `src/lib/queryClient.js`)

**المتطلبات**

- Node.js (يفضل الإصدار 16 أو أحدث)
- npm

**بدء سريع**

1. تثبيت الحزم:

```powershell
npm install
```

2. تشغيل خادم التطوير:

```powershell
npm run dev
```

3. بناء نسخة الإنتاج:

```powershell
npm run build
```

4. معاينة نسخة الإنتاج محليًا:

```powershell
npm run preview
```

**المتغيرات البيئية**

- أنشئ ملف `.env` في جذر المشروع إذا احتجت لإضافة مفاتيح خدمات خارجية. راجع `src/lib/supabase.js` لمعرفة أسماء المتغيرات المستخدمة.

مثال (`.env` / `.env.local`):

```text
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**هيكل المشروع (مستوى عالٍ)**

- `src/` — ملفات التطبيق
- `src/components/` — مكونات واجهة المستخدم مُجمعة حسب الميزة
- `src/pages/` — صفحات التوجيه (Home, Menu, Cart, Checkout, Dashboard)
- `src/context/` — سياقات React (Auth, Cart)
- `src/lib/` — ملفات المساعدة (عميل Supabase، query client)

**الأوامر (Scripts)**

- `npm run dev` — تشغيل بيئة التطوير
- `npm run build` — بناء نسخة الإنتاج
- `npm run preview` — معاينة نسخة الإنتاج

**المساهمة**

- انسخ المستودع، أنشئ فرعًا لميزة جديدة، أجرِ التعديلات، ثم افتح Pull Request مع وصف التغييرات.

**الرخصة**

- أضف ملف `LICENSE` بالرخصة التي تختارها. المستودع لا يتضمن رخصة افتراضية.

**تواصل**

- أضف اسمك أو معلومات الاتصال هنا لإدارة المستودع أو للمساهمين.
