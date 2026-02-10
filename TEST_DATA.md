# Données de Test Firebase

Ce fichier contient des exemples de données que vous pouvez ajouter manuellement dans Firestore pour tester l'application.

## 🏢 Collection: `entreprises`

Ajoutez ces entreprises dans Firestore Console:

### Entreprise 1
```json
{
  "nom": "Routes Tana SARL",
  "contact": "+261 34 12 345 67",
  "email": "contact@routestana.mg"
}
```

### Entreprise 2
```json
{
  "nom": "BTP Madagascar",
  "contact": "+261 33 98 765 43",
  "email": "info@btpmadagascar.mg"
}
```

### Entreprise 3
```json
{
  "nom": "Travaux Publics Express",
  "contact": "+261 32 11 222 33",
  "email": "contact@tpexpress.mg"
}
```

## 🏙️ Collection: `villes`

### Antananarivo
```json
{
  "nom": "Antananarivo",
  "latitude": -18.8792,
  "longitude": 47.5079,
  "rayonKm": 25,
  "dateImport": [timestamp actuel]
}
```

### Antsirabe
```json
{
  "nom": "Antsirabe",
  "latitude": -19.8636,
  "longitude": 47.0366,
  "rayonKm": 15,
  "dateImport": [timestamp actuel]
}
```

### Toamasina
```json
{
  "nom": "Toamasina",
  "latitude": -18.1443,
  "longitude": 49.4019,
  "rayonKm": 20,
  "dateImport": [timestamp actuel]
}
```

## 🛣️ Collection: `rues`

**Note:** Remplacez `{villeId}` par l'ID de la ville Antananarivo créée précédemment.

### Avenue de l'Indépendance
```json
{
  "nom": "Avenue de l'Indépendance",
  "typeRue": "Avenue",
  "latitudeDebut": -18.9138,
  "longitudeDebut": 47.5366,
  "latitudeFin": -18.8791,
  "longitudeFin": 47.5201,
  "villeId": "{villeId}"
}
```

### Route Digue
```json
{
  "nom": "Route Digue",
  "typeRue": "Route",
  "latitudeDebut": -18.8650,
  "longitudeDebut": 47.5150,
  "latitudeFin": -18.8550,
  "longitudeFin": 47.5250,
  "villeId": "{villeId}"
}
```

### Boulevard Ranavalona
```json
{
  "nom": "Boulevard Ranavalona",
  "typeRue": "Boulevard",
  "latitudeDebut": -18.9100,
  "longitudeDebut": 47.5200,
  "latitudeFin": -18.9000,
  "longitudeFin": 47.5300,
  "villeId": "{villeId}"
}
```

## 📍 Collection: `signalements` (Exemples)

**Note:** Remplacez `{userId}` par votre ID utilisateur Firebase Auth et `{entrepriseId}` par un ID d'entreprise.

### Signalement 1 - Nid de poule
```json
{
  "titre": "Nid de poule dangereux",
  "description": "Grand nid de poule au milieu de la route principale. Dangereux pour les motos et voitures. Profondeur estimée: 15cm.",
  "category": "Chaussée",
  "latitude": -18.8792,
  "longitude": 47.5079,
  "dateSignalement": [timestamp actuel],
  "statut": "EN_ATTENTE",
  "surfaceM2": 2.5,
  "budget": 150000,
  "userId": "{userId}",
  "entrepriseId": "{entrepriseId}",
  "syncState": "synced",
  "derniereMaj": [timestamp actuel],
  "photoURL": "https://via.placeholder.com/400x300/EA4335/ffffff?text=Nid+de+poule"
}
```

### Signalement 2 - Feu cassé
```json
{
  "titre": "Feu de signalisation cassé",
  "description": "Le feu de signalisation ne fonctionne plus depuis 3 jours. Croisement très dangereux aux heures de pointe.",
  "category": "Signalisation",
  "latitude": -18.9100,
  "longitude": 47.5200,
  "dateSignalement": [timestamp actuel],
  "statut": "EN_COURS",
  "surfaceM2": 0,
  "budget": 500000,
  "userId": "{userId}",
  "entrepriseId": "{entrepriseId}",
  "syncState": "synced",
  "derniereMaj": [timestamp actuel],
  "photoURL": "https://via.placeholder.com/400x300/FBBC04/ffffff?text=Feu+casse"
}
```

### Signalement 3 - Route inondée
```json
{
  "titre": "Route inondée",
  "description": "Eau stagnante après la pluie. Le système de drainage est bouché. Zone impraticable en saison des pluies.",
  "category": "Drainage",
  "latitude": -18.8650,
  "longitude": 47.5150,
  "dateSignalement": [timestamp actuel],
  "statut": "RESOLU",
  "surfaceM2": 50,
  "budget": 2000000,
  "userId": "{userId}",
  "entrepriseId": "{entrepriseId}",
  "syncState": "synced",
  "derniereMaj": [timestamp actuel],
  "photoURL": "https://via.placeholder.com/400x300/34A853/ffffff?text=Route+inondee"
}
```

### Signalement 4 - Lampadaire défectueux
```json
{
  "titre": "Lampadaire défectueux",
  "description": "Le lampadaire ne fonctionne plus depuis une semaine. Zone très sombre la nuit, problème de sécurité.",
  "category": "Éclairage",
  "latitude": -18.8850,
  "longitude": 47.5250,
  "dateSignalement": [timestamp actuel],
  "statut": "EN_ATTENTE",
  "surfaceM2": 0,
  "budget": 80000,
  "userId": "{userId}",
  "entrepriseId": "{entrepriseId}",
  "syncState": "synced",
  "derniereMaj": [timestamp actuel],
  "photoURL": "https://via.placeholder.com/400x300/EA4335/ffffff?text=Lampadaire"
}
```

### Signalement 5 - Panneau manquant
```json
{
  "titre": "Panneau de stop manquant",
  "description": "Le panneau de stop a été volé. Intersection dangereuse sans signalisation.",
  "category": "Signalisation",
  "latitude": -18.8750,
  "longitude": 47.5100,
  "dateSignalement": [timestamp actuel],
  "statut": "EN_COURS",
  "surfaceM2": 0,
  "budget": 120000,
  "userId": "{userId}",
  "entrepriseId": "{entrepriseId}",
  "syncState": "synced",
  "derniereMaj": [timestamp actuel],
  "photoURL": "https://via.placeholder.com/400x300/FBBC04/ffffff?text=Panneau"
}
```

## 📜 Collection: `historiqueStatuts`

**Note:** Créer après avoir créé les signalements. Remplacez les IDs.

### Historique 1
```json
{
  "signalementId": "{signalementId}",
  "ancienStatut": "EN_ATTENTE",
  "nouveauStatut": "EN_COURS",
  "dateChangement": [timestamp actuel],
  "managerId": "{managerId}"
}
```

### Historique 2
```json
{
  "signalementId": "{signalementId}",
  "ancienStatut": "EN_COURS",
  "nouveauStatut": "RESOLU",
  "dateChangement": [timestamp actuel],
  "managerId": "{managerId}"
}
```

## 🎯 Comment ajouter ces données dans Firestore

### Méthode 1: Manuellement via Console Firebase

1. Allez sur https://console.firebase.google.com/
2. Sélectionnez votre projet
3. Cliquez sur "Firestore Database"
4. Cliquez sur "Démarrer une collection"
5. Entrez le nom de la collection (ex: `entreprises`)
6. Cliquez sur "Ajouter un document"
7. Copiez-collez les données JSON
8. Cliquez sur "Enregistrer"

### Méthode 2: Via un script (recommandé)

Créez un fichier `seed-data.ts` dans votre projet:

```typescript
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './src/firebase';

async function seedData() {
  // Ajouter les entreprises
  const entreprises = [
    { nom: "Routes Tana SARL", contact: "+261 34 12 345 67", email: "contact@routestana.mg" },
    { nom: "BTP Madagascar", contact: "+261 33 98 765 43", email: "info@btpmadagascar.mg" },
    { nom: "Travaux Publics Express", contact: "+261 32 11 222 33", email: "contact@tpexpress.mg" }
  ];

  for (const entreprise of entreprises) {
    await addDoc(collection(db, 'entreprises'), entreprise);
  }
  console.log('✅ Entreprises ajoutées');

  // Ajouter les villes
  const villes = [
    { nom: "Antananarivo", latitude: -18.8792, longitude: 47.5079, rayonKm: 25, dateImport: serverTimestamp() },
    { nom: "Antsirabe", latitude: -19.8636, longitude: 47.0366, rayonKm: 15, dateImport: serverTimestamp() },
    { nom: "Toamasina", latitude: -18.1443, longitude: 49.4019, rayonKm: 20, dateImport: serverTimestamp() }
  ];

  for (const ville of villes) {
    await addDoc(collection(db, 'villes'), ville);
  }
  console.log('✅ Villes ajoutées');

  console.log('✅ Toutes les données de test ont été ajoutées !');
}

seedData();
```

Puis exécutez:
```bash
npx ts-node seed-data.ts
```

## 📊 Vérification

Après avoir ajouté les données, vérifiez dans Firestore Console que vous avez:

- ✅ 3 entreprises dans la collection `entreprises`
- ✅ 3 villes dans la collection `villes`
- ✅ 3 rues dans la collection `rues`
- ✅ 5 signalements dans la collection `signalements` (optionnel)

## 🧪 Test de l'application

1. Lancez l'application: `npm run dev`
2. Connectez-vous ou inscrivez-vous
3. Allez sur la page "Carte" → Vous devriez voir les signalements
4. Allez sur "Ajouter" → Créez un nouveau signalement
5. Vérifiez dans Firestore Console que le signalement a été ajouté
6. Retournez sur la carte → Le nouveau signalement doit apparaître

## 🎨 Catégories disponibles

- **Chaussée** - Nids de poule, fissures, dégradation
- **Signalisation** - Panneaux, feux, marquages
- **Drainage** - Inondations, caniveaux bouchés
- **Éclairage** - Lampadaires, éclairage public
- **Autre** - Autres types de problèmes

## 🎯 Statuts disponibles

- **EN_ATTENTE** (Rouge) - Nouveau signalement non traité
- **EN_COURS** (Jaune) - Signalement en cours de traitement
- **RESOLU** (Vert) - Problème résolu

---

**Note:** Les timestamps Firestore se créent automatiquement avec `serverTimestamp()` dans le code. Si vous ajoutez manuellement via la console, utilisez le type "timestamp" et la date/heure actuelle.
