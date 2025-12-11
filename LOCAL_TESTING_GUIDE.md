# خطوات الاختبار المحلي قبل النشر

## الخطوة 1: اختبر التطبيق محلياً باستخدام Docker

```bash
# تأكد من أنك في المجلد الرئيسي (EduSmart)
cd d:\تطبيق\EduSmart

# انسخ متغيرات البيئة
copy .env.example .env

# عدّل .env بقيم الاختبار

# بناء الحاويات
docker-compose build

# تشغيل التطبيق
docker-compose up
```

الآن يمكنك الوصول إلى:
- **الواجهة الأمامية**: http://localhost:3000
- **الخادم الخلفي**: http://localhost:5000
- **قاعدة البيانات**: localhost:5432

## الخطوة 2: اختبر الواجهة

```bash
# فتح المتصفح على
http://localhost:3000

# تحقق من:
- [ ] صفحة Login تعمل
- [ ] صفحة Register تعمل
- [ ] Dashboard يحمل بشكل صحيح
- [ ] الاتصال بـ API يعمل
```

## الخطوة 3: اختبر API

```bash
# اختبر نقطة نهاية API
curl http://localhost:5000/health

# تسجيل مستخدم جديد
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

## الخطوة 4: توقف التطبيق

```bash
docker-compose down

# أو للحذف الكامل
docker-compose down -v
```

## الخطوة 5: تنظيف الحاويات

```bash
# حذف الصور غير المستخدمة
docker image prune -a

# حذف الحاويات المتوقفة
docker container prune

# حذف المجلدات المتوقفة
docker volume prune
```

---

بعد النجاح محلياً، انتقل إلى `AWS_DEPLOYMENT_GUIDE.md` لنشره على AWS!
