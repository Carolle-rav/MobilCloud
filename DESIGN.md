# 🎨 Design Professionnel Noir & Blanc

## Palette de Couleurs

### Couleurs Principales
- **Noir Principal**: `#000000` - Fond de l'application
- **Noir Secondaire**: `#0A0A0A` - Cards et éléments
- **Noir Tertiaire**: `#1A1A1A` - Bordures et séparateurs
- **Blanc**: `#FFFFFF` - Texte principal et accents
- **Gris Clair**: `#666666` - Texte secondaire
- **Gris Moyen**: `#333333` - Bordures subtiles

### Hiérarchie Visuelle
1. **Texte Principal**: #FFFFFF (blanc pur)
2. **Texte Secondaire**: #666666 (gris moyen)
3. **Accents**: #FFFFFF sur fond noir pour les CTAs
4. **Danger**: #FF3B30 (seule couleur - déconnexion)

## Pages

### 1. Login (Connexion)
- Fond noir complet (`#000000`)
- Inputs avec fond `#1A1A1A` et bordure `#333333`
- Bouton principal: blanc sur noir
- Bouton secondaire: contour blanc

### 2. Map (Carte)
- Carte avec filtre grayscale léger (20%)
- Marqueurs monochrome:
  - **En attente**: Blanc (`#FFFFFF`)
  - **En cours**: Gris (`#666666`)
  - **Résolu**: Noir (`#000000`)
- FAB blanc avec ombre
- Card de détails: fond `#0A0A0A`

### 3. Ajouter Signalement
- Segments avec fond `#0A0A0A`
- Carte avec filtre grayscale
- Inputs sur fond `#0A0A0A` avec bordures `#1A1A1A`
- Bouton submit: blanc sur noir

### 4. Mes Signalements
- Chips de filtre: `#1A1A1A` par défaut, blanc quand actif
- Liste avec cards `#0A0A0A`
- Thumbnails avec bordure `#1A1a1a`
- Status chips monochrome

### 5. Profil
- Avatar avec bordure blanche épaisse
- Card stats: `#0A0A0A` avec bordure
- Chiffres en blanc, labels en gris
- Liste d'options avec hover effect

## Navigation

### Toolbar
- Fond noir (`#000000`)
- Titre en blanc avec font-weight 600
- Menu burger en blanc

### Tabs (Barre du bas)
- Fond noir
- Icons gris quand inactifs
- Icons blancs quand actifs
- Bordure supérieure `#1A1A1A`

### Menu Latéral
- Fond noir
- Header avec bordure inférieure
- Avatar avec bordure blanche
- Items avec hover `#0A0A0A`

## Typographie

### Tailles
- **Titres principaux**: 36px (Login), 1.6rem (Profil)
- **Titres cards**: 1.1rem
- **Texte standard**: 15-16px
- **Texte secondaire**: 0.85-0.95rem
- **Petits labels**: 0.75rem (uppercase)

### Poids
- **Bold**: 700 (chiffres stats)
- **Semi-bold**: 600 (titres, CTAs)
- **Medium**: 500 (labels, menu)
- **Regular**: 400 (texte courant)

## Espacements

### Padding
- **Conteneurs**: 24-40px
- **Cards**: 16px
- **Items**: 16px

### Marges
- **Entre éléments**: 12-16px
- **Sections**: 24-32px
- **Boutons**: 32px top

### Border Radius
- **Buttons/Inputs**: 8px
- **Cards**: 8px
- **Thumbnails**: 8px
- **Chips**: 6-8px

## Effets

### Transitions
- Durée: 0.3s
- Easing: ease

### Ombres
- **FAB**: `0 4px 12px rgba(0, 0, 0, 0.3)`
- **Cards**: `0 8px 24px rgba(0, 0, 0, 0.5)`
- **Avatar**: `0 4px 20px rgba(255, 255, 255, 0.1)`

### Hover States
- Background légèrement plus clair: `#0A0A0A` → `#111111`
- Bordures plus visibles: `#333333` → `#666666`

## Accessibilité

### Contrastes
- Blanc sur noir: 21:1 (WCAG AAA)
- Gris clair sur noir: 5.5:1 (WCAG AA)

### Interactions
- Focus visible avec bordures
- Boutons minimum 44x44px (iOS guidelines)
- Labels clairs et descriptifs

## Principes de Design

1. **Minimalisme**: Pas de décorations superflues
2. **Hiérarchie Claire**: 3 niveaux de texte maximum
3. **Espacement Généreux**: Respiration visuelle
4. **Consistance**: Même style partout
5. **Lisibilité**: Contraste élevé
6. **Élégance**: Typographie soignée

## Technologies

- **Ionic Vue 8**: Framework UI
- **Leaflet**: Cartographie (avec filtre grayscale)
- **Firebase**: Authentification
- **CSS Custom Properties**: Thème centralisé
