@echo off
REM AWS Deployment Script for EduSmart (Windows PowerShell)
REM استخدم: powershell.exe -ExecutionPolicy Bypass -File deploy.ps1

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "🚀 EduSmart AWS Deployment Script" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# تحقق من AWS CLI
$awsCli = aws --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ AWS CLI غير مثبت. يرجى تثبيته أولاً" -ForegroundColor Red
    exit 1
}

# تحقق من Docker
$docker = docker --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Docker غير مثبت. يرجى تثبيته أولاً" -ForegroundColor Red
    exit 1
}

# احصل على معرف الحساب
$ACCOUNT_ID = aws sts get-caller-identity --query Account --output text
$REGION = if ($env:AWS_REGION) { $env:AWS_REGION } else { "us-east-1" }

Write-Host "✓ معرف الحساب: $ACCOUNT_ID" -ForegroundColor Green
Write-Host "✓ المنطقة: $REGION" -ForegroundColor Green

# إنشاء ECR Repositories
Write-Host "" -ForegroundColor White
Write-Host "📦 إنشاء ECR Repositories..." -ForegroundColor Yellow

aws ecr create-repository --repository-name edusmart-server --region $REGION 2>$null
if ($LASTEXITCODE -eq 0) { Write-Host "  ✓ تم إنشاء server repository" } else { Write-Host "  ℹ Server repository موجود بالفعل" }

aws ecr create-repository --repository-name edusmart-client --region $REGION 2>$null
if ($LASTEXITCODE -eq 0) { Write-Host "  ✓ تم إنشاء client repository" } else { Write-Host "  ℹ Client repository موجود بالفعل" }

# بناء الصور
Write-Host "" -ForegroundColor White
Write-Host "🔨 بناء صور Docker..." -ForegroundColor Yellow

Set-Location server
docker build -t edusmart-server:latest .
docker tag edusmart-server:latest "$ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-server:latest"
Set-Location ..

Set-Location client
docker build -t edusmart-client:latest .
docker tag edusmart-client:latest "$ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-client:latest"
Set-Location ..

# تسجيل الدخول إلى ECR
Write-Host "" -ForegroundColor White
Write-Host "🔐 تسجيل الدخول إلى ECR..." -ForegroundColor Yellow
aws ecr get-login-password --region $REGION | docker login --username AWS --password-stdin "$ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com"

# رفع الصور
Write-Host "" -ForegroundColor White
Write-Host "📤 رفع الصور إلى ECR..." -ForegroundColor Yellow

Write-Host "  - رفع server..." -ForegroundColor Cyan
docker push "$ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-server:latest"

Write-Host "  - رفع client..." -ForegroundColor Cyan
docker push "$ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-client:latest"

Write-Host "" -ForegroundColor White
Write-Host "=========================================" -ForegroundColor Green
Write-Host "✅ تم رفع الصور بنجاح!" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green
Write-Host "" -ForegroundColor White
Write-Host "الخطوة التالية: أنشئ ECS Cluster و Task Definitions عبر AWS Console" -ForegroundColor Yellow
Write-Host "أو استخدم Terraform لأتمتة العملية" -ForegroundColor Yellow
Write-Host "" -ForegroundColor White
Write-Host "أسماء الصور ECR:" -ForegroundColor Cyan
Write-Host "  Server: $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-server:latest"
Write-Host "  Client: $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/edusmart-client:latest"
