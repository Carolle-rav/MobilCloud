# 🚀 Instructions de déploiement Firebase

## 📋 Prérequis

1. Installer Firebase CLI :
```bash
npm install -g firebase-tools
```

2. Se connecter à Firebase :
```bash
firebase login
```

3. Sélectionner le projet :
```bash
firebase use auth-notif-ef20f
```

## 🛡️ Déployer les règles de sécurité

### Étape 1 : Règles Firestore
```bash
firebase deploy --only firestore:rules
```

### Étape 2 : Index Firestore
```bash
firebase deploy --only firestore:indexes
```

### Étape 3 : Règles Storage
```bash
firebase deploy --only storage:rules
```

### Tout déployer d'un coup
```bash
firebase deploy --only firestore,storage
```

## ⚠️ Configuration manuelle (alternative)

Si vous préférez configurer manuellement dans la console Firebase :

### 1. Règles Firestore
- Aller sur https://console.firebase.google.com
- Sélectionner le projet `auth-notif-ef20f`
- Aller dans **Firestore Database** → **Rules**
- Copier le contenu de `firestore.rules`
- Cliquer sur **Publish**

### 2. Index Firestore
- Aller dans **Firestore Database** → **Indexes**
- Créer les index suivants :

| Collection | Champs | Ordre |
|------------|--------|-------|
| signalements | userId (ASC), dateSignalement (DESC) | Composite |
| signalements | statut (ASC), dateSignalement (DESC) | Composite |
| historiqueStatuts | signalementId (ASC), dateChangement (DESC) | Composite |

### 3. Règles Storage
- Aller dans **Storage** → **Rules**
- Copier le contenu de `storage.rules`
- Cliquer sur **Publish**

## 🧪 Test de l'application

```bash
cd mobil-utilisateur
npm install
npm run dev
```

Ouvrir http://localhost:5173

## 🔥 Fonctionnalités Firebase connectées

### ✅ Authentification
- Inscription avec email/mot de passe
- Connexion avec gestion d'erreurs
- Persistance de session

### ✅ Firestore (temps réel)
- Carte : affichage de tous les signalements
- Mes signalements : liste filtrée par utilisateur
- Ajout : création de nouveaux signalements

### ✅ Storage
- Upload de photos pour les signalements
- URLs publiques pour l'affichage

## 📱 Problèmes courants

### "Permission denied"
→ Les règles Firestore n'autorisent pas l'opération
→ Vérifier que l'utilisateur est connecté
→ Vérifier les règles dans `firestore.rules`

### "Missing index"
→ Créer l'index demandé dans la console Firebase
→ Le lien vers l'index est généralement affiché dans l'erreur

### Photos non affichées
→ Vérifier les règles Storage
→ Vérifier que le bucket est correct dans `firebase.ts`
