#!/bin/bash

# AWS Deployment Script for EduSmart
# استخدم: bash deploy.sh

set -e

echo "=========================================="
echo "🚀 EduSmart AWS Deployment Script"
echo "=========================================="

# تحقق من AWS CLI
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI غير مثبت. يرجى تثبيته أولاً"
    exit 1
fi

# تحقق من Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker غير مثبت. يرجى تثبيته أولاً"
    exit 1
fi

# احصل على معرف الحساب
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
REGION=${AWS_REGION:-us-east-1}

echo "✓ معرف الحساب: $ACCOUNT_ID"
echo "✓ المنطقة: $REGION"

# إنشاء ECR Repositories
echo ""
echo "📦 إنشاء ECR Repositories..."

aws ecr create-repository --repository-name edusmart-server --region $REGION 2>/dev/null || echo "  ℹ Repository server موجود بالفعل"
aws ecr create-repository --repository-name edusmart-client --region $REGION 2>/dev/null || echo "  ℹ Repository client موجود بالفعل"

# بناء الصور
echo ""
echo "🔨 بناء صور Docker..."

cd server
docker build -t edusmart-server:latest .
docker tag edusmart-server:latest $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-server:latest
cd ..

cd client
docker build -t edusmart-client:latest .
docker tag edusmart-client:latest $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-client:latest
cd ..

# تسجيل الدخول إلى ECR
echo ""
echo "🔐 تسجيل الدخول إلى ECR..."
aws ecr get-login-password --region $REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com

# رفع الصور
echo ""
echo "📤 رفع الصور إلى ECR..."

echo "  - رفع server..."
docker push $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-server:latest

echo "  - رفع client..."
docker push $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-client:latest

echo ""
echo "=========================================="
echo "✅ تم رفع الصور بنجاح!"
echo "=========================================="
echo ""
echo "الخطوة التالية: أنشئ ECS Cluster و Task Definitions عبر AWS Console"
echo "أو استخدم Terraform لأتمتة العملية"
echo ""
echo "أسماء الصور ECR:"
echo "  Server: $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-server:latest"
echo "  Client: $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-client:latest"
