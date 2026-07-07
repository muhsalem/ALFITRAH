## المرحلة ١ — الحزمة التقنية العاجلة

### أ. Cloudflare Turnstile Captcha على النماذج العامّة
- إضافة widget Turnstile إلى: `ContactForm`, `GiftBox`, `Donation`, `WeeklyEmail` (المتابعة).
- التحقّق من `cf-turnstile-response` داخل كلّ server fn قبل الكتابة.
- يتطلّب: `VITE_TURNSTILE_SITE_KEY` (عامّ) + `TURNSTILE_SECRET_KEY` (سرّي) — سأطلبهما.
- fallback هادئ: لو المفاتيح غير مضبوطة، النماذج تعمل بدون Captcha (لا تتعطّل التجربة أثناء الإعداد).

### ب. Sentry — رصد الأخطاء
- تثبيت `@sentry/react` + `@sentry/tanstackstart-react`.
- تهيئة في `src/routes/__root.tsx` + wrapper للـ error boundary.
- يتطلّب: `VITE_SENTRY_DSN` (سأطلبه).
- fallback: لو DSN غير مضبوط، Sentry معطّل بصمت.

### ج. تحليلات
- استخدام تحليلات Lovable المدمجة (متوفّرة تلقائيًّا بعد النشر عبر `analytics--read_project_analytics`).
- لا حاجة لكود إضافي.

### د. النشر
- `preview_ui--publish` بعد فحص أمنيّ.

---

## المرحلة ٢ — صفحات شبهات جديدة (نمط `MythPage`)
- `/judaism-islam` — علاقة اليهودية والإسلام، الرد على شبهات محدّدة.
- `/hinduism-islam` — التوحيد مقابل التعدّد، جسور الحوار.
- `/buddhism-islam` — الغاية والمعنى، لا إله في البوذيّة.
- `/atheism-response` — الردّ على اللاأدرية والإلحاد الجديد.
- `/old-testament-violence` — مقارنة عادلة بين نصوص العهد القديم والقرآن.
- تحديث `sitemap.xml` + قوائم `SiteHeader.tsx` (قسم «شبهات» ينمو).

## المرحلة ٣ — مجتمع ومرشد للمسلم الجديد
- **Convert Buddy Match**: صفحة `/buddy-match` — نموذج بسيط (اللغة، البلد، الجنس، العمر التقريبيّ) → تخزين في جدول `buddy_requests` (RLS deny-all + server fn) → إشعار إداريّ.
- **صفحة «مجلس استشاريّ» عامّ**: `/advisory-board` — قائمة علماء/دعاة موثوقين مع سيرة موجزة ورابط للمرجع.
- **تقرير ماليّ شفاف**: `/transparency` — كيف تُصرف التبرّعات (تقرير ربع سنويّ يدويّ في البداية).
- **قنوات المجتمع**: تحديث `Community.tsx` بروابط قابلة للتخصيص عبر متغيّرات بيئة (لو غير مضبوطة، تظهر رسالة «قريبًا»).

---

## تفاصيل تقنيّة

- **Turnstile**: مكوّن مشترك `src/components/site/TurnstileWidget.tsx` يقرأ `import.meta.env.VITE_TURNSTILE_SITE_KEY`. التحقّق في السيرفر عبر `POST https://challenges.cloudflare.com/turnstile/v0/siteverify`.
- **Sentry**: init في boundary باستخدام `Sentry.init({ dsn, environment, tracesSampleRate: 0.1 })`.
- **buddy_requests**: هجرة جديدة (id, name, email, lang, country, gender, age_range, notes, created_at, status). GRANT + RLS deny-all + server fn.
- **زر السلامة**: كلّ نموذج جديد يحتفظ بـ honeypot `website` + zod validation.

---

## أسرار مطلوبة (سأطلبها في الدور القادم)
1. `VITE_TURNSTILE_SITE_KEY` — من Cloudflare Turnstile (لوحة تحكّم مجانيّة).
2. `TURNSTILE_SECRET_KEY` — من نفس اللوحة.
3. `VITE_SENTRY_DSN` — من Sentry.io (خطّة Developer مجانيّة).

لو لم تكن جاهزًا لهذه الأسرار الآن، سأنفّذ الكود مع fallback، وسنضيفها لاحقًا دون كسر.

---

## الترتيب داخل هذه الجلسة
1. طلب الأسرار الثلاثة (add_secret).
2. تنفيذ المرحلة ١ (Turnstile + Sentry) — ملفات: `TurnstileWidget.tsx`, تحديث ٤ نماذج + ٤ server fn, تحديث `__root.tsx`.
3. تنفيذ المرحلة ٢ (٥ صفحات شبهات + sitemap + header).
4. تنفيذ المرحلة ٣ (هجرة + `buddy-match`, `advisory-board`, `transparency`, تحديث `Community`).
5. فحص أمنيّ ثمّ النشر.

هل أبدأ؟