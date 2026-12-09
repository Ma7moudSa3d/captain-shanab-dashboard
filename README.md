# كابتن شنب · لوحة القناة

الموقع العام لقناة [كابتن شنب](https://www.youtube.com/@captain.shanab): الأرقام، الفيديوهات، وخطة النشر.

- الصفحة بتتبني بـ Vite وتتنشر على GitHub Pages.
- الأرقام بتيجي من يوتيوب عن طريق `scripts/fetch-youtube.mjs`، اللي بيشتغل في GitHub Actions بجدول كل 15 دقيقة (مش مضمون، GitHub بيأخر الجداول أحيانًا) وبعد كل push وبيكتب `public/data/channel.json`.
- لو قراءة يوتيوب فشلت، آخر قراءة سليمة بتفضل زي ما هي وبتتعلّم إنها قديمة، ومفيش أرقام بتتخترع.
- تيك توك لسه مش متوصل، فالصفحة بتقول كده ومش بتعرض أرقام منه.

## التشغيل محليًا

```
npm install
npm run dev
```

## الأسرار

`YT_API_KEY` بيتحط في Settings → Secrets and variables → Actions، ومش بيتكتب في أي ملف في الريبو.

_Deploy check: 2026-12-09T02:21Z_

<!-- status deploy 14:13 -->
