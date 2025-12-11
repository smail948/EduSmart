# دليل نشر EduSmart على AWS

## المتطلبات الأساسية
- حساب AWS مفعل
- AWS CLI مثبت ومُعدّ
- Docker مثبت محلياً
- Git مثبت

## الخطوة 1: تحضير البيئة المحلية

### 1.1 تثبيت AWS CLI
```bash
# Windows
msiexec.exe /i https://awscli.amazonaws.com/AWSCLIV2.msi

# أو استخدم chocolatey
choco install awscli
```

### 1.2 تكوين بيانات الاعتماد
```bash
aws configure
# أدخل:
# AWS Access Key ID: YOUR_ACCESS_KEY
# AWS Secret Access Key: YOUR_SECRET_KEY
# Default region: us-east-1
# Default output format: json
```

## الخطوة 2: إعداد قاعدة البيانات (RDS)

### 2.1 إنشاء RDS PostgreSQL عبر الكونسول
1. اذهب إلى AWS RDS Console
2. اضغط "Create Database"
3. اختر PostgreSQL
4. المتطلبات:
   - Engine version: 16.1
   - DB instance class: db.t3.micro (free tier)
   - Storage: 20 GB
   - اسم قاعدة البيانات: edusmart_db
   - اسم المستخدم: edusmart_admin
   - كلمة السر: اختر كلمة سر قوية
5. انسخ Endpoint بعد الإنشاء

### 2.2 تحديث قاعدة البيانات
```bash
# داخل المشروع
npx prisma db push --skip-generate
```

## الخطوة 3: نشر على ECS (الخيار 1 - الموصى به)

### 3.1 إنشاء ECR Repository
```bash
# للخادم
aws ecr create-repository --repository-name edusmart-server --region us-east-1

# للعميل
aws ecr create-repository --repository-name edusmart-client --region us-east-1
```

### 3.2 بناء وتحميل الصور
```bash
# احصل على معرف الحساب
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
REGION=us-east-1

# للخادم
cd server
docker build -t edusmart-server:latest .
docker tag edusmart-server:latest $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-server:latest
aws ecr get-login-password --region $REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com
docker push $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-server:latest

# للعميل
cd ../client
docker build -t edusmart-client:latest .
docker tag edusmart-client:latest $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-client:latest
docker push $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-client:latest
```

### 3.3 إنشاء ECS Cluster و Tasks
```bash
# إنشاء Cluster
aws ecs create-cluster --cluster-name edusmart-cluster --region us-east-1

# سيتم إنشاء Task Definitions عبر الكونسول أو Terraform
```

## الخطوة 4: نشر على EC2 (الخيار 2 - بسيط)

### 4.1 إنشاء EC2 Instance
1. اذهب إلى EC2 Console
2. اضغط "Launch Instance"
3. المتطلبات:
   - AMI: Ubuntu 22.04 LTS (free tier eligible)
   - Instance type: t2.micro أو t3.micro
   - Storage: 30 GB
   - Security group: السماح بـ ports 22, 80, 443, 3000, 5000

### 4.2 الاتصال والتثبيت
```bash
# الاتصال بـ EC2
ssh -i "your-key.pem" ubuntu@your-instance-ip

# تحديث النظام
sudo apt update && sudo apt upgrade -y

# تثبيت Docker
sudo apt install -y docker.io docker-compose nodejs npm
sudo usermod -aG docker ubuntu

# استنساخ المشروع
git clone https://github.com/your-username/EduSmart.git
cd EduSmart

# إنشاء .env
cp .env.example .env
# عدّل البيانات الحساسة في .env

# بدء التطبيق
docker-compose up -d
```

## الخطوة 5: إعداد Domain و SSL

### 5.1 ربط Domain (Route 53)
```bash
# إنشاء Hosted Zone
aws route53 create-hosted-zone --name yourdomain.com --caller-reference $(date +%s)

# ثم أضف سجلات DNS من موفر المجال الخاص بك
```

### 5.2 SSL مع AWS Certificate Manager
```bash
# طلب شهادة
aws acm request-certificate --domain-name yourdomain.com --validation-method DNS --region us-east-1
```

### 5.3 إنشاء ALB (Application Load Balancer)
1. اذهب إلى EC2 Console
2. اضغط "Create Load Balancer"
3. اختر "Application Load Balancer"
4. أضف listeners:
   - Port 80 → Port 3000
   - Port 443 → Port 3000 (مع SSL)

## الخطوة 6: نسخ احتياطي ومراقبة

### 6.1 RDS Backups
```bash
# تفعيل النسخ الاحتياطية التلقائية
aws rds modify-db-instance \
  --db-instance-identifier edusmart-db \
  --backup-retention-period 7 \
  --apply-immediately
```

### 6.2 CloudWatch Monitoring
```bash
# إنشاء نبيهات
aws cloudwatch put-metric-alarm \
  --alarm-name edusmart-cpu-high \
  --alarm-description "Alert when CPU exceeds 80%" \
  --metric-name CPUUtilization \
  --namespace AWS/EC2 \
  --statistic Average \
  --period 300 \
  --threshold 80 \
  --comparison-operator GreaterThanThreshold
```

## أوامر مفيدة

```bash
# عرض حالة المثيلات
aws ec2 describe-instances --query 'Reservations[*].Instances[*].[InstanceId,State.Name,PublicIpAddress]' --output table

# عرض نسخ RDS الاحتياطية
aws rds describe-db-instances --db-instance-identifier edusmart-db

# شاهد السجلات على EC2
ssh -i "your-key.pem" ubuntu@your-instance-ip
docker logs -f edusmart-server
docker logs -f edusmart-client

# تحديث التطبيق
git pull
docker-compose down
docker-compose up -d --build
```

## تقدير التكاليف الشهرية (تقريباً)

- **EC2 (t2.micro)**: $9.50/شهر
- **RDS (db.t3.micro)**: $9.50/شهر
- **Data Transfer**: $0-20/شهر
- **Total**: ~$20-30/شهر

## استكشاف الأخطاء

### المشكلة: لا يمكن الاتصال بقاعدة البيانات
```bash
# تحقق من Security Group
aws ec2 describe-security-groups --region us-east-1

# تحقق من Connection String
echo $DATABASE_URL
```

### المشكلة: الخادم لا يستجيب
```bash
# افحص السجلات
docker logs edusmart-server

# تحقق من الأداء
docker stats
```

---

للمساعدة الإضافية، اتصل بفريق الدعم أو تفقد [AWS Documentation](https://docs.aws.amazon.com/)
