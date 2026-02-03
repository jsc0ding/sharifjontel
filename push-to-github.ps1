# Sharifjon loyihasini GitHubga push qilish
# GitHub repo: https://github.com/jsc0ding/sharifjontel.git

$ErrorActionPreference = "Stop"
$repoPath = $PSScriptRoot

Set-Location $repoPath

Write-Host "=== Sharifjon -> GitHub push ===" -ForegroundColor Cyan

# Git o'rnatilganligini tekshirish
try {
    git --version | Out-Null
} catch {
    Write-Host "XATO: Git topilmadi!" -ForegroundColor Red
    Write-Host "Git o'rnating: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "O'rnatilgach terminalni qayta oching va skriptni qayta ishga tushiring." -ForegroundColor Yellow
    exit 1
}

# .git mavjud emas bo'lsa - init
if (-not (Test-Path ".git")) {
    Write-Host "Git repository yaratilmoqda..." -ForegroundColor Green
    git init
}

# Remote qo'shish yoki yangilash
$remoteUrl = "https://github.com/jsc0ding/sharifjontel.git"
$remoteExists = git remote get-url origin 2>$null

if ($remoteExists -and $remoteExists -ne $remoteUrl) {
    Write-Host "Remote yangilanmoqda..." -ForegroundColor Green
    git remote set-url origin $remoteUrl
} elseif (-not $remoteExists) {
    Write-Host "Remote qo'shilmoqda..." -ForegroundColor Green
    git remote add origin $remoteUrl
}

# Barcha fayllarni qo'shish
Write-Host "Fayllar qo'shilmoqda..." -ForegroundColor Green
git add .

# Commit
$hasChanges = git status --porcelain 2>$null
if ($hasChanges) {
    git commit -m "Sharifjon - Smartphone store loyihasi"
    Write-Host "Commit yaratildi." -ForegroundColor Green
} else {
    Write-Host "O'zgarishlar yo'q, commit atlandi." -ForegroundColor Yellow
}

# Branch - main yoki master
$currentBranch = git branch --show-current 2>$null
if (-not $currentBranch) {
    git branch -M main
    $currentBranch = "main"
}

# Push
Write-Host "GitHubga push qilinmoqda..." -ForegroundColor Green
try {
    git push -u origin $currentBranch
    Write-Host "`nMuvaffaqiyat! Loyiha GitHubga yuklandi." -ForegroundColor Green
    Write-Host "URL: https://github.com/jsc0ding/sharifjontel" -ForegroundColor Cyan
} catch {
    Write-Host "`nPush xatosi. Quyidagilarni tekshiring:" -ForegroundColor Red
    Write-Host "1. GitHub hisobingizga kirganmisiz?" -ForegroundColor Yellow
    Write-Host "2. Repository bo'sh bo'lishi kerak (shu repo hozircha bo'sh)" -ForegroundColor Yellow
    Write-Host "3. Agar ilk push bo'lsa: git push -u origin main" -ForegroundColor Yellow
    exit 1
}
