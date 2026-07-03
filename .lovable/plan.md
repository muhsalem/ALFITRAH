# خطّة التنفيذ — أولويّات «البيّنة»

## ١. ربط مصادر دعويّة موثوقة (Trusted Sources Hub)
إنشاء صفحة `/trusted-sources` + قسم بارز في الرئيسية يربط بـ:
- **IslamHouse.com** — أكبر مكتبة دعويّة بأكثر من 100 لغة (كتب، صوتيّات، فيديو، مقالات).
- **Byenah.com** — منصّة البيّنة الكويتيّة (تعريف بالإسلام).
- **EDC.org.kw** — لجنة التعريف بالإسلام (الكويت).
- روابط عميقة حسب اللغة (AR/EN/FR/ES/DE/RU/ZH/HI/JA/PT) عبر روابط IslamHouse المتعدّدة اللغات.

## ٢. صفحات شبهات حديثة (Modern Doubts Pages) — مسار أحمر
إضافة صفحات مفصّلة (تستخدم مكوّن `MythPage` الموجود):
- `/women-in-islam` — حقوق المرأة، الحجاب، الميراث، تعدّد الزوجات.
- `/science-quran` — الإعجاز العلميّ بمنهج معتدل (بدون مبالغة).
- `/slavery-islam` — موقف الإسلام من الرقّ تاريخيًّا.
- `/apostasy-freedom` — حرّيّة الاعتقاد وحكم الردّة.
- تحديث `/jihad` و `/sharia-myths` بروابط متبادلة.

## ٣. احتضان المسلم الجديد بعد الشهادة (Post-Shahada Follow-up)
- صفحة `/new-muslim/day-1` … `/new-muslim/day-30` (خطّة 30 يومًا).
- نموذج تسجيل «تابعني لمدّة 30 يومًا» — يخزّن في جدول `follow_up_subscribers` جديد.
- تحسين قسم `AfterShahada` بروابط مباشرة للخطّة.

## ٤. SEO + Discoverability
- تحديث `sitemap.xml` بالصفحات الجديدة.
- إضافة JSON-LD `FAQPage` لصفحات الشبهات و `Article` للأدلّة.
- تحسين `og:image` لكلّ صفحة رئيسيّة (توليد صور مشاركة مخصّصة).
- تحسين `robots.txt` والتأكّد من الفهرسة.

## ٥. تحسينات واجهة
- بطاقة «مصادر موثوقة» في الرئيسية (Hero بعد قسم الترحيب).
- Footer: إضافة قسم «شركاء دعويّون» بشعارات/روابط.
- بطاقة تحويل لغة ذكيّة في صفحة `/trusted-sources` تفتح رابط IslamHouse بلغة الزائر.

---

## تفاصيل تقنيّة
- **مسار جديد**: `src/routes/trusted-sources.tsx` — قائمة موثّقة بروابط خارجيّة `rel="noopener"`.
- **مكوّن جديد**: `src/components/site/TrustedSources.tsx` — بطاقات مع شعار ووصف لكلّ مصدر.
- **صفحات الشبهات**: نستخدم `MythPage` القائم (نفس النمط).
- **جدول متابعة**: migration جديدة `follow_up_subscribers` (email, name, lang, started_at, current_day, status) — RLS deny-all، server-fn كتابة فقط (نفس نمط `gift_requests`).
- **server fn**: `src/lib/follow-up.functions.ts` — honeypot + zod، `service_role` insert.
- **cron يوميّ** (اختياريّ لاحقًا): `pg_cron` يستدعي `/api/public/hooks/follow-up-daily` لإرسال درس اليوم عبر Lovable Emails (يتطلّب `setup_email_infra` — سأسأل قبل تفعيله).
- **JSON-LD**: أضيف داخل `head()` لكلّ صفحة شبهات.

## نطاق هذه الجلسة
سأنفّذ ١ + ٢ + ٤ الآن (الأعلى أثرًا وأقلّ اعتمادًا على أنظمة). أمّا ٣ (المتابعة اليوميّة عبر البريد) فتحتاج تفعيل بنية البريد التحتيّة — سأعدّ الصفحات والنموذج والجدول، وأنبّهك قبل تفعيل الإرسال التلقائيّ.

هل أبدأ؟
