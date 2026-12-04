# خطة الـ AI · 16 أسبوع

Habit tracker شخصي لخطة مذاكرة الـ AI: بتسجّل ساعات النظري والعملي كل يوم، وتتابع التقدم في دايرة وخريطة أيام، وكل أسبوع ليه خطته وحالته.

## الملفات

| الملف | وظيفته |
| --- | --- |
| `index.html` | هيكل الصفحة |
| `styles.css` | الشكل والحركات |
| `app.js` | المنطق: الخطة، الحسابات، الحفظ، الحركات |
| `sw.js` | Service worker: بيخلّي الابليكيشن يفتح من غير نت |
| `manifest.webmanifest` | اسم الابليكيشن وأيقونته وإنه يفتح full screen |
| `fonts/` | خط IBM Plex Sans Arabic متخزن جوه المشروع |
| `icons/` | أيقونات الابليكيشن |

## ترفعه على GitHub Pages

1. اعمل repo جديد على GitHub (ممكن private لو عندك GitHub Pro، غير كده لازم public عشان Pages تشتغل ببلاش).
2. ارفع كل الملفات دي في الـ root بتاع الـ repo:
   ```bash
   git init
   git add .
   git commit -m "AI study plan tracker"
   git branch -M main
   git remote add origin https://github.com/<username>/ai-plan.git
   git push -u origin main
   ```
3. في الـ repo: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. بعد دقيقة هيبقى على `https://<username>.github.io/ai-plan/`.

## تسطّبه على الموبايل

- **Android (Chrome):** افتح اللينك، هيظهرلك زرار "سطّب الابليكيشن" فوق، أو من القايمة ⋮ ← **Install app / Add to Home screen**.
- **iPhone (Safari):** زرار المشاركة ← **Add to Home Screen**.

## ليه اتعمل كده (القرارات)

- **PWA مش ابليكيشن native:** ببلاش بالكامل، ومش محتاج Play Store (25$) أو App Store (99$ في السنة). وبيتسطّب بأيقونة ويفتح full screen.
- **البيانات في `localStorage`:** الابليكيشن ليك لوحدك، فمش محتاج سيرفر ولا login. **العيب:** البيانات على الجهاز ده بس، فلو مسحت بيانات المتصفح بتضيع. عشان كده فيه زرار "نزّل نسخة"، نزّل نسخة كل أسبوع.
  - البديل لو احتجت مزامنة بين الموبايل واللابتوب: Supabase (فيه free tier). أضيف login وجدول واحد للأيام.
- **الخط جوه المشروع مش من Google Fonts:** عشان الابليكيشن يفتح بنفس الشكل من غير نت.
- **من غير framework:** HTML وCSS وJS عادي، لأن الابليكيشن صغير، فمفيش build step ولا dependencies. تعدّل الملف وترفعه على طول.
- **الـ service worker:** الصفحة بتتجاب من النت الأول عشان التحديثات توصل، والباقي من الكاش. **لو عدّلت أي ملف، غيّر `VERSION` في `sw.js`** وإلا الموبايل ممكن يفضل على النسخة القديمة.

## تعدّل الخطة

الخطة كلها في أول `app.js` في `PLAN`: كل أسبوع سطر فيه (المرحلة، النظري، العملي، التسليم، سؤال الـ recall، ملاحظة). وتاريخ البداية في `START`.
