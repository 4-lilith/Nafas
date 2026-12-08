# Nafas — دليل النشر (بدون حسابات Claude للمستخدمين)

## 1) قاعدة البيانات والحسابات (Supabase — مجاني)
1. أنشئ مشروعاً على supabase.com.
2. SQL Editor ← الصق محتوى `supabase.sql` ← Run.
3. Project Settings ← API: انسخ **Project URL** و **anon public key**.
4. افتح `index.html` وبدّل السطر:
   `const SB_URL='YOUR_SUPABASE_URL',SB_KEY='YOUR_SUPABASE_ANON_KEY';`
5. (للتجارب السريعة) Authentication ← Providers ← Email ← عطّل Confirm email.

## 2) الاستضافة (Vercel — مجاني)
1. ارفع هذا المجلد إلى GitHub ثم Import في vercel.com (أو `npx vercel` من الجهاز).
2. Environment Variables:
   - `ANTHROPIC_API_KEY` من console.anthropic.com (احتفظ به سراً)
   - `SUPABASE_URL` و `SUPABASE_ANON_KEY` (نفس القيم أعلاه)
3. Deploy. تحصل على رابط عام يفتحه أي شخص ويُنشئ حسابه داخل التطبيق.

## 3) أنت المشرف
أنشئ حسابك داخل التطبيق، ثم في SQL Editor:
`update public.profiles set is_admin=true where email='بريدك';`
أعد تحميل التطبيق فيظهر لك تبويب 📊 المشرف: كل المستخدمين وسجلاتهم + تصدير CSV.
ومن Supabase ← Table Editor ترى كل الجداول مباشرة.

## ملاحظات
- كل مستخدم يرى بياناته فقط (Row Level Security)، وأنت وحدك ترى الكل.
- كل رسالة محادثة تُحاسَب على مفتاحك في Anthropic: ضع حداً للإنفاق من لوحة Anthropic.
- قبل الإطلاق العام أضف سياسة خصوصية وموافقة صريحة؛ بيانات المزاج حساسة.
