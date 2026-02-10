# Intégration Firebase - Application Mobile

## ✅ Modifications effectuées

### 1. Configuration Firebase

#### Fichiers modifiés:
- **[src/firebase.ts](src/firebase.ts)**: Ajout de Firestore et Storage
  ```typescript
  export { auth, db, storage }
  ```

### 2. Services Firestore

#### Nouveau fichier créé:
- **[src/services/firestore.ts](src/services/firestore.ts)**: Service complet pour gérer toutes les interactions avec Firebase

**Fonctionnalités disponibles:**
- ✅ Gestion des utilisateurs (create, read, update)
- ✅ Gestion des signalements (CRUD complet)
- ✅ Upload de photos vers Firebase Storage
- ✅ Gestion des entreprises
- ✅ Gestion des villes et rues
- ✅ Gestion des pièces jointes
- ✅ Gestion de l'historique des statuts

### 3. Pages mises à jour

#### [src/views/Login.vue](src/views/Login.vue)
- ✅ Création automatique de l'utilisateur dans Firestore lors de l'inscription
- ✅ Amélioration de la gestion des erreurs avec `alertController`
- ✅ Ajout de `loadingController` pour les feedbacks visuels

#### [src/views/AddReportPage.vue](src/views/AddReportPage.vue)
- ✅ Sauvegarde des signalements dans Firestore
- ✅ Upload des photos vers Firebase Storage
- ✅ Intégration de l'API Capacitor Camera
- ✅ Validation de l'utilisateur connecté

#### [src/views/MapPage.vue](src/views/MapPage.vue)
- ✅ Chargement des signalements depuis Firestore
- ✅ Affichage dynamique des marqueurs sur la carte
- ✅ Support des timestamps Firestore

#### [src/views/MyReportsPage.vue](src/views/MyReportsPage.vue)
- ✅ Chargement des signalements de l'utilisateur connecté
- ✅ Filtrage par statut (EN_ATTENTE, EN_COURS, RESOLU)
- ✅ Affichage des photos uploadées

### 4. Documentation

#### Nouveaux fichiers:
- **[FIREBASE_SETUP.md](FIREBASE_SETUP.md)**: Guide complet pour configurer Firebase
- **[FIREBASE_INTEGRATION.md](FIREBASE_INTEGRATION.md)**: Ce fichier

## 📋 Structure des Collections Firestore

```
📦 Firestore Database
├── 👥 users
│   └── {userId}
│       ├── email: string
│       ├── username: string
│       ├── firstName: string
│       ├── lastName: string
│       ├── role: string
│       ├── enabled: boolean
│       └── ...
├── 📍 signalements
│   └── {signalementId}
│       ├── titre: string
│       ├── description: string
│       ├── category: string
│       ├── latitude: number
│       ├── longitude: number
│       ├── statut: string
│       ├── userId: string
│       ├── photoURL: string
│       └── ...
├── 🏢 entreprises
│   └── {entrepriseId}
├── 🏙️ villes
│   └── {villeId}
├── 🛣️ rues
│   └── {rueId}
├── 📎 piecesJointes
│   └── {pieceId}
└── 📜 historiqueStatuts
    └── {historiqueId}
```

## 🚀 Installation et Configuration

### 1. Installer les dépendances

```bash
cd mobil-utilisateur
npm install firebase @capacitor/camera
```

### 2. Configurer Firebase

Suivez le guide détaillé dans [FIREBASE_SETUP.md](FIREBASE_SETUP.md):
1. Créer un projet Firebase
2. Activer Firestore Database
3. Activer Firebase Storage
4. Activer Firebase Authentication
5. Configurer les règles de sécurité
6. Obtenir la configuration et la mettre dans `src/firebase.ts`

### 3. Tester l'application

```bash
npm run dev
```

## 📱 Fonctionnalités implementées

### Authentification
- ✅ Inscription avec email/mot de passe
- ✅ Connexion avec email/mot de passe
- ✅ Création automatique du profil utilisateur dans Firestore
- ✅ Gestion des erreurs d'authentification

### Signalements
- ✅ Création de signalement avec géolocalisation
- ✅ Upload de photo via caméra
- ✅ Sauvegarde dans Firestore
- ✅ Affichage sur la carte
- ✅ Liste personnelle des signalements
- ✅ Filtrage par statut

### Carte
- ✅ Affichage de tous les signalements
- ✅ Marqueurs colorés selon le statut
- ✅ Pop-up avec détails au clic
- ✅ Géolocalisation de l'utilisateur

## 🔐 Règles de Sécurité

Les règles Firestore sont configurées pour:
- ✅ Permettre aux utilisateurs de créer leurs propres signalements
- ✅ Permettre aux utilisateurs de modifier uniquement leurs signalements
- ✅ Permettre aux admins de modifier tous les signalements
- ✅ Protéger les données sensibles

## 📊 Mapping Entités Java ↔ Firestore

| Entité Java | Collection Firestore | Mapping |
|------------|---------------------|---------|
| User | users | ✅ Complet |
| Signalement | signalements | ✅ Complet |
| Entreprise | entreprises | ✅ Complet |
| Ville | villes | ✅ Complet |
| Rue | rues | ✅ Complet |
| PieceJointe | piecesJointes | ✅ Complet |
| HistoriqueStatut | historiqueStatuts | ✅ Complet |

## 🎯 Prochaines étapes

### Fonctionnalités à ajouter:
- [ ] Synchronisation bidirectionnelle avec le backend Java
- [ ] Mode hors-ligne avec cache local
- [ ] Notifications push
- [ ] Partage de signalements
- [ ] Commentaires sur les signalements
- [ ] Système de votes/likes

### Améliorations techniques:
- [ ] Gestion d'état avec Pinia
- [ ] Tests unitaires
- [ ] Tests E2E
- [ ] Optimisation des requêtes Firestore
- [ ] Pagination des résultats
- [ ] Cache des images

## 🐛 Dépannage

### Erreur "Firebase not initialized"
- Vérifiez que la configuration dans `src/firebase.ts` est correcte
- Vérifiez que les packages sont installés: `npm install firebase`

### Erreur "Permission denied"
- Vérifiez les règles de sécurité Firestore
- Vérifiez que l'utilisateur est connecté

### Photos ne s'affichent pas
- Vérifiez les règles de sécurité Storage
- Vérifiez que l'URL de la photo est correcte
- Vérifiez les permissions de lecture

### Signalements ne se chargent pas
- Ouvrez la console du navigateur (F12)
- Vérifiez les erreurs JavaScript
- Vérifiez la connexion réseau
- Vérifiez que Firestore est activé

## 📞 Support

Pour toute question, consultez:
- [Documentation Firebase](https://firebase.google.com/docs)
- [Documentation Ionic](https://ionicframework.com/docs)
- [Documentation Vue 3](https://vuejs.org/)

## 📝 Notes

- Les timestamps Firebase sont automatiquement gérés avec `serverTimestamp()`
- Les photos sont stockées dans Firebase Storage sous `signalements/{signalementId}/`
- Tous les appels Firestore sont asynchrones et utilisent async/await
- Les erreurs sont loggées dans la console pour le débogage
