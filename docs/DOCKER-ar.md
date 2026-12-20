# تعلّمي Docker باستعمال Lucas

Docker يجهّز بيئة تشغيل موحّدة. لا يحوّل الموقع إلى backend ولا يضيف قاعدة بيانات تلقائيًا.

| المصطلح    | دوره هنا                                         |
| ---------- | ------------------------------------------------ |
| Dockerfile | وصف خطوات بناء التطبيق                           |
| Image      | الحزمة الجاهزة: ملفات الموقع مع خادم Nginx       |
| Container  | نسخة تعمل من هذه الحزمة                          |
| Compose    | إعداد البناء والمنفذ وأوامر التشغيل في ملف واحد  |
| Port       | نربط منفذ 8080 على جهازك بمنفذ 8080 داخل الحاوية |

## 1. التشغيل الأول

ثبّتي Docker Desktop من https://docs.docker.com/get-started/get-docker/ وشغّليه. افتحي Terminal داخل مجلد المشروع:

```sh
docker --version
docker compose version
docker compose up --build
```

افتحي http://localhost:8080 ثم جرّبي مباشرة http://localhost:8080/foods/09 وتبديل النكهة والسلة. جرّبي أيضًا `/login` ثم أعيدي تحميل الصفحة. مسارات React تشتغل عبر `try_files` في Nginx.

## 2. ماذا حدث؟

المرحلة الأولى تستعمل Node.js 24، ثم `npm ci` لتثبيت نفس إصدارات package-lock، ثم `npm run build` لتوليد الملفات. المرحلة الثانية تنسخ ملفات `build` فقط إلى Nginx يعمل دون root. لا تشحن أدوات البناء داخل صورة التشغيل. هذا هو multi-stage build.

## 3. أوامر يومية

```sh
docker compose up --build -d
docker compose ps
docker compose logs -f web
docker compose down
```

`-d` يشغّل في الخلفية، و`logs` تعرض السجلات، و`down` يوقف ويحذف الحاوية. الصورة تبقى. بعد تعديل الكود، أعيدي `up --build`؛ هذه حاوية إنتاج، لا تعمل hot reload.

## 4. تمرين صغير

غيّري عبارة في `src/pages/AllFoods.jsx`، ثم أعيدي البناء وتأكّدي من ظهورها. غيّري الربط إلى `127.0.0.1:8081:8080` داخل compose وافتحي localhost:8081؛ المنفذ الداخلي لم يتغيّر.

الحاوية تقرأ الملفات فقط، وتكتب ملفات Nginx المؤقتة في `/tmp`. لا نخزّن passwords أو secrets في Dockerfile أو build args. إعداد Supabase المتاح هنا علني للمتصفح فقط.

## 5. Docker وVercel

Vercel يبني Vite مباشرة. Docker هنا للتعلّم والتشغيل المحلي أو على خادم حاويات لاحقًا. Supabase، عند تفعيله، يبقى خدمة مستقلة؛ قاعدة بياناته ليست داخل هذه الحاوية.

مرجع رسمي: https://docs.docker.com/get-started/docker-concepts/building-images/multi-stage-builds/

Docker غير مثبّت في بيئة المراجعة المحلية. اختبار بناء وتشغيل الحاوية في GitHub Actions نجح، بما فيه فحص المسارات وترويسة CSP. أعيدي نفس الأوامر على جهازك للتعلّم.
