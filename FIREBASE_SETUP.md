# Configuration Firebase pour l'Application Mobile

## 📋 Étape 1: Créer un projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Cliquez sur "Ajouter un projet"
3. Entrez le nom du projet: `carte-signalement`
4. Activez Google Analytics (optionnel)
5. Créez le projet

## 🔥 Étape 2: Activer Firestore Database

1. Dans le menu de gauche, cliquez sur **"Firestore Database"**
2. Cliquez sur **"Créer une base de données"**
3. Choisissez le mode:
   - **Mode test** (pour développement): Autorise toutes les lectures/écritures pendant 30 jours
   - **Mode production**: Nécessite des règles de sécurité
4. Choisissez l'emplacement: `europe-west` (ou le plus proche)
5. Cliquez sur **"Activer"**

## 📦 Étape 3: Créer les Collections Firestore

Dans Firestore, créez manuellement ces collections (ou elles seront créées automatiquement par l'app):

### 1. Collection `users`
```
users/
  {userId}/
    - email: string
    - username: string
    - firstName: string
    - lastName: string
    - role: string (default: "USER")
    - enabled: boolean
    - locked: boolean
    - failedLoginAttempts: number
    - lockTime: timestamp
    - createdAt: timestamp
    - updatedAt: timestamp
```

### 2. Collection `signalements`
```
signalements/
  {signalementId}/
    - titre: string
    - description: string
    - category: string
    - latitude: number
    - longitude: number
    - dateSignalement: timestamp
    - statut: string (default: "EN_ATTENTE")
    - surfaceM2: number
    - budget: number
    - userId: string (référence à users)
    - entrepriseId: string (référence à entreprises)
    - syncState: string (default: "local")
    - derniereMaj: timestamp
    - photoURL: string (URL de la photo)
```

### 3. Collection `entreprises`
```
entreprises/
  {entrepriseId}/
    - nom: string
    - contact: string
    - email: string
```

### 4. Collection `villes`
```
villes/
  {villeId}/
    - nom: string
    - latitude: number
    - longitude: number
    - rayonKm: number
    - dateImport: timestamp
```

### 5. Collection `rues`
```
rues/
  {rueId}/
    - nom: string
    - typeRue: string
    - latitudeDebut: number
    - longitudeDebut: number
    - latitudeFin: number
    - longitudeFin: number
    - villeId: string (référence à villes)
```

### 6. Collection `piecesJointes`
```
piecesJointes/
  {pieceId}/
    - signalementId: string (référence à signalements)
    - typeFichier: string
    - chemin: string (URL Firebase Storage)
    - dateAjout: timestamp
```

### 7. Collection `historiqueStatuts`
```
historiqueStatuts/
  {historiqueId}/
    - signalementId: string
    - ancienStatut: string
    - nouveauStatut: string
    - dateChangement: timestamp
    - managerId: string (référence à users)
```

## 🔐 Étape 4: Configurer les Règles de Sécurité

Dans Firestore, allez dans l'onglet **"Règles"** et utilisez ces règles:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Règles pour users
    match /users/{userId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null && request.auth.uid == userId;
      allow delete: if false;
    }
    
    // Règles pour signalements
    match /signalements/{signalementId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update: if request.auth != null && (resource.data.userId == request.auth.uid || get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN');
      allow delete: if request.auth != null && (resource.data.userId == request.auth.uid || get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN');
    }
    
    // Règles pour entreprises (lecture seule pour users)
    match /entreprises/{entrepriseId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN';
    }
    
    // Règles pour villes et rues (lecture seule)
    match /villes/{villeId} {
      allow read: if true;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN';
    }
    
    match /rues/{rueId} {
      allow read: if true;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'ADMIN';
    }
    
    // Règles pour pièces jointes
    match /piecesJointes/{pieceId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && get(/databases/$(database)/documents/signalements/$(resource.data.signalementId)).data.userId == request.auth.uid;
    }
    
    // Règles pour historique statuts
    match /historiqueStatuts/{historiqueId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if false;
    }
  }
}
```

## 📸 Étape 5: Activer Firebase Storage (pour les photos)

1. Dans le menu de gauche, cliquez sur **"Storage"**
2. Cliquez sur **"Commencer"**
3. Choisissez le mode test ou production
4. Choisissez le même emplacement que Firestore
5. Cliquez sur **"Terminé"**

### Règles de sécurité Storage:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /signalements/{signalementId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.resource.size < 5 * 1024 * 1024; // Max 5MB
    }
  }
}
```

## 🔔 Étape 6: Activer Firebase Cloud Messaging (pour les notifications)

1. Dans le menu de gauche, cliquez sur **"Cloud Messaging"**
2. Suivez les instructions pour Android/iOS
3. Pour Android, téléchargez le fichier `google-services.json` et placez-le dans `android/app/`

## 📱 Étape 7: Obtenir la Configuration Web

1. Dans les paramètres du projet (⚙️), allez dans **"Vos applications"**
2. Cliquez sur l'icône Web `</>`
3. Enregistrez l'app avec un nom: `mobile-utilisateur`
4. Copiez la configuration Firebase
5. Remplacez la configuration dans `src/firebase.ts`

## ✅ Vérification

Après avoir suivi toutes les étapes:
- ✅ Firestore Database est activé
- ✅ Les collections sont créées (ou seront créées automatiquement)
- ✅ Les règles de sécurité sont configurées
- ✅ Firebase Storage est activé
- ✅ La configuration est mise à jour dans firebase.ts
- ✅ Les packages npm sont installés

## 🚀 Installation des packages

```bash
cd mobil-utilisateur
npm install firebase
```

## 📝 Indexation Firestore (Optionnel mais recommandé)

Pour de meilleures performances, créez ces index composites dans Firestore:

1. **signalements**: `userId` (Ascending) + `dateSignalement` (Descending)
2. **signalements**: `statut` (Ascending) + `dateSignalement` (Descending)
3. **historiqueStatuts**: `signalementId` (Ascending) + `dateChangement` (Descending)

Ces index seront suggérés automatiquement par Firebase lors des requêtes.
