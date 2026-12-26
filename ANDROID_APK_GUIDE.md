# كيفاش تخرج MathDarija كـ APK مستقل فـ Android Studio

هاد المشروع دابا واجد باش تحطو فـ **GitHub** وتحولو لملف **APK** كيخدم بوحدو كتطبيق مستقل فالتليفون (بلا ما يفتح المتصفح).

## الخطوة 1: هبط الكود للبيسي ديالك
من بعد ما تصيفط المشروع لـ GitHub، هبطو للبيسي:

```bash
git clone <رابط_الريبو_ديالك_في_GitHub>
cd <اسم_المجلد>
npm install
```

## الخطوة 2: ربط السيرفر مع التطبيق (باش يخدم الشرح بالدارجة)
ملي تنشر السيرفر ديال التطبيق (مثلاً عبر Publish فـ AI Studio أو Cloud Run)، غادي تاخذ الرابط ديالو.
دير ملف `.env` فالمشروع وزيد فيه:

```env
VITE_API_BASE_URL=https://رابط-السيرفر-ديالك
```

> مهم: ما تحطش `GEMINI_API_KEY` داخل التطبيق/APK نهائياً؛ كيبقى غير فالسيرفر.

## الخطوة 3: زيد Capacitor و Android
نفذ هاد الأوامر بالترتيب:

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npm run build
npx cap sync android
```

## الخطوة 4: خرج ملف APK من Android Studio
فتح المشروع فـ Android Studio:

```bash
npx cap open android
```

من داخل Android Studio:
1. تسنى حتى يسالي التحميل (Gradle Sync).
2. ضغط من القائمة الفوق على: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
3. ملي يسالي غادي يبان لك رابط **locate** باش تلقى ملف `app-debug.apk` واجد وتثبتو فالتليفون ديالك.
