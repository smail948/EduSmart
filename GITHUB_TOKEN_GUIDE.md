# 🔐 الخطوات لإنشاء GitHub Personal Access Token

## 1️⃣ اذهب إلى GitHub Settings
- اذهب إلى: https://github.com/settings/tokens
- أو الذهاب من صفحتك → Settings → Developer settings → Personal access tokens → Tokens (classic)

## 2️⃣ اضغط "Generate new token" → "Generate new token (classic)"

## 3️⃣ اختر الصلاحيات:
- ✅ repo (كل الصلاحيات)
- ✅ workflow
- ✅ admin:repo_hook
- ✅ user

## 4️⃣ انسخ التوكن الناتج (سيظهر مرة واحدة فقط!)

## 5️⃣ ثم عُد وأعطني التوكن هنا

**أو** يمكنك استخدام الأمر التالي مباشرة:

```bash
git remote add origin https://YOUR_TOKEN@github.com/smail948/EduSmart.git
```

حيث `YOUR_TOKEN` هو التوكن الذي نسخته.
