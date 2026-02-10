# Script de vérification et installation pour Firebase
# Usage: .\firebase-check.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Firebase Integration Check" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier si on est dans le bon dossier
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Erreur: package.json introuvable" -ForegroundColor Red
    Write-Host "   Assurez-vous d'être dans le dossier mobil-utilisateur" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Dossier du projet trouvé" -ForegroundColor Green
Write-Host ""

# Vérifier Node.js
Write-Host "Vérification de Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js non installé" -ForegroundColor Red
    Write-Host "   Installez Node.js depuis https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}
Write-Host ""

# Vérifier npm
Write-Host "Vérification de npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✅ npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm non installé" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Vérifier les dépendances
Write-Host "Vérification des dépendances..." -ForegroundColor Yellow
if (-not (Test-Path "node_modules")) {
    Write-Host "⚠️  node_modules introuvable" -ForegroundColor Yellow
    Write-Host "   Installation des dépendances..." -ForegroundColor Cyan
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Dépendances installées avec succès" -ForegroundColor Green
    } else {
        Write-Host "❌ Erreur lors de l'installation des dépendances" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "✅ node_modules trouvé" -ForegroundColor Green
}
Write-Host ""

# Vérifier Firebase
Write-Host "Vérification du package Firebase..." -ForegroundColor Yellow
$packageJson = Get-Content "package.json" -Raw | ConvertFrom-Json
if ($packageJson.dependencies.firebase) {
    Write-Host "✅ Firebase installé: version $($packageJson.dependencies.firebase)" -ForegroundColor Green
} else {
    Write-Host "❌ Firebase non trouvé dans package.json" -ForegroundColor Red
    Write-Host "   Installation de Firebase..." -ForegroundColor Cyan
    npm install firebase
}
Write-Host ""

# Vérifier @capacitor/camera
Write-Host "Vérification de Capacitor Camera..." -ForegroundColor Yellow
if ($packageJson.dependencies.'@capacitor/camera') {
    Write-Host "✅ Capacitor Camera installé: version $($packageJson.dependencies.'@capacitor/camera')" -ForegroundColor Green
} else {
    Write-Host "❌ Capacitor Camera non trouvé" -ForegroundColor Red
    Write-Host "   Installation de Capacitor Camera..." -ForegroundColor Cyan
    npm install @capacitor/camera
}
Write-Host ""

# Vérifier les fichiers Firebase
Write-Host "Vérification des fichiers de configuration..." -ForegroundColor Yellow

$files = @(
    "src/firebase.ts",
    "src/services/firestore.ts",
    "FIREBASE_SETUP.md",
    "FIREBASE_INTEGRATION.md",
    "README_FIREBASE.md"
)

$allFilesExist = $true
foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "❌ $file manquant" -ForegroundColor Red
        $allFilesExist = $false
    }
}
Write-Host ""

# Vérifier les pages mises à jour
Write-Host "Vérification des pages..." -ForegroundColor Yellow

$pages = @(
    "src/views/Login.vue",
    "src/views/AddReportPage.vue",
    "src/views/MapPage.vue",
    "src/views/MyReportsPage.vue"
)

foreach ($page in $pages) {
    if (Test-Path $page) {
        Write-Host "✅ $page" -ForegroundColor Green
    } else {
        Write-Host "❌ $page manquant" -ForegroundColor Red
    }
}
Write-Host ""

# Résumé
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Résumé de la vérification" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

if ($allFilesExist) {
    Write-Host "✅ Tous les fichiers sont présents !" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Prochaines étapes :" -ForegroundColor Cyan
    Write-Host "   1. Configurez Firebase Console (voir FIREBASE_SETUP.md)" -ForegroundColor White
    Write-Host "   2. Mettez à jour src/firebase.ts avec votre config" -ForegroundColor White
    Write-Host "   3. Lancez l'application: ionic serve" -ForegroundColor White
    Write-Host ""
    Write-Host "📚 Documentation :" -ForegroundColor Cyan
    Write-Host "   - README_FIREBASE.md : Guide rapide" -ForegroundColor White
    Write-Host "   - FIREBASE_SETUP.md : Configuration détaillée" -ForegroundColor White
    Write-Host "   - FIREBASE_INTEGRATION.md : Documentation technique" -ForegroundColor White
} else {
    Write-Host "⚠️  Certains fichiers manquent" -ForegroundColor Yellow
    Write-Host "   Vérifiez que tous les fichiers ont été correctement créés" -ForegroundColor White
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""


