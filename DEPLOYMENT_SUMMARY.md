# 📋 ملخص النشر على AWS

## ✅ تم إعداد الملفات التالية:

### 1️⃣ **ملفات Docker**
- `server/Dockerfile` - صورة الخادم (Express.js)
- `client/Dockerfile` - صورة العميل (Next.js)
- `docker-compose.yml` - لتشغيل الكل محلياً مع PostgreSQL

### 2️⃣ **ملفات التكوين**
- `.env.example` - قالب متغيرات البيئة
- `AWS_DEPLOYMENT_GUIDE.md` - دليل النشر الكامل على AWS
- `LOCAL_TESTING_GUIDE.md` - دليل الاختبار المحلي

### 3️⃣ **أدوات النشر**
- `deploy.sh` - Script بـ Bash للنشر على Linux/Mac
- `deploy.ps1` - Script بـ PowerShell للنشر على Windows

---

## 🚀 البدء السريع

### الخطوة 1: اختبر محلياً (مهم جداً!)
```bash
cd d:\تطبيق\EduSmart
copy .env.example .env
docker-compose up
```
ثم افتح: http://localhost:3000

### الخطوة 2: أعد AWS CLI
```bash
aws configure
# أدخل:
# AWS Access Key ID
# AWS Secret Access Key
# Default region: us-east-1
```

### الخطوة 3: انشر على AWS
**Windows (PowerShell):**
```bash
powershell.exe -ExecutionPolicy Bypass -File deploy.ps1
```

**Linux/Mac:**
```bash
bash deploy.sh
```

---

## 📊 هيكل النشر الموصى به

```
┌─────────────────────────────────────┐
│         Route 53 (Domain)           │
├─────────────────────────────────────┤
│   CloudFront (CDN - اختياري)        │
├─────────────────────────────────────┤
│  ALB (Application Load Balancer)    │
├──────────────┬──────────────────────┤
│   ECS Fargate    │   ECS Fargate     │
│  (Client Port 3000) (Server Port 5000)
├──────────────┴──────────────────────┤
│      RDS PostgreSQL Database        │
└─────────────────────────────────────┘
```

---

## 💰 التكاليف المتوقعة (شهرياً)

| الخدمة | التكلفة | الملاحظات |
|-------|--------|---------|
| **EC2 (t2.micro)** | $9.50 | Free tier أول 12 شهر |
| **RDS (db.t3.micro)** | $9.50 | Free tier أول 12 شهر |
| **Data Transfer** | $0-20 | حسب الاستخدام |
| **Route 53** | $0.50 | للـ Hosted Zone |
| **---** | **---** | **---** |
| **المجموع** | **~$20-30** | قابل للزيادة |

---

## 🔐 الخطوات الأمنية الضرورية

### قبل النشر:
- [ ] غيّر `JWT_SECRET` في `.env`
- [ ] غيّر `DB_PASSWORD` إلى كلمة سر قوية
- [ ] فعّل HTTPS/SSL
- [ ] حدّد Security Groups بشكل صارم
- [ ] استخدم RDS encryption
- [ ] فعّل CloudWatch monitoring

### بعد النشر:
- [ ] فعّل Multi-Factor Authentication (MFA) على AWS
- [ ] قم بنسخ احتياطية يومية
- [ ] راقب السجلات CloudWatch
- [ ] قم بتحديثات أمنية منتظمة

---

## 📝 الملفات المهمة

| الملف | الوصف |
|------|-------|
| `AWS_DEPLOYMENT_GUIDE.md` | **اقرأ هذا أولاً** - دليل شامل |
| `LOCAL_TESTING_GUIDE.md` | اختبر قبل النشر |
| `docker-compose.yml` | تشغيل محلي |
| `deploy.ps1` / `deploy.sh` | نشر تلقائي |

---

## 🆘 الدعم والمشاكل الشائعة

### المشكلة: لا يمكن الاتصال بقاعدة البيانات
```bash
# تحقق من Security Group
aws ec2 describe-security-groups

# تحقق من Connection String في .env
```

### المشكلة: الصور لم تُرفع بنجاح
```bash
# تحقق من صلاحيات IAM
aws iam get-user

# قم بتسجيل الدخول مجدداً
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com
```

### المشكلة: الخادم يرد 502 Bad Gateway
```bash
# تحقق من سجلات ECS
aws ecs describe-task-definition --task-definition edusmart-server

# تحقق من الحاوية
docker logs YOUR_CONTAINER_ID
```

---

## 📚 موارد إضافية

- [AWS Documentation](https://docs.aws.amazon.com/)
- [Docker Documentation](https://docs.docker.com/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)

---

## 📞 خطوات الدعم الفنى

إذا واجهت مشاكل:

1. **اقرأ السجلات:**
   ```bash
   # على EC2
   docker logs -f CONTAINER_NAME
   
   # على ECS
   aws logs tail /ecs/edusmart-server --follow
   ```

2. **تحقق من الاتصال:**
   ```bash
   curl -v http://your-domain.com/health
   ```

3. **راجع الأخطاء الشائعة** في الأقسام أعلاه

4. **اطلب المساعدة** مع النسخ الكاملة من السجلات

---

**آخر تحديث:** 11 ديسمبر 2025  
**الإصدار:** 1.0.0
