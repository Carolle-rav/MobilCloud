<template>
  <ion-page>
    <ion-content :fullscreen="true" class="map-content">
      <!-- Carte plein écran -->
      <div id="map" ref="mapContainer"></div>

      <!-- Bouton position actuelle (style Google Maps) -->
      <ion-fab vertical="bottom" horizontal="end" slot="fixed" class="location-fab">
        <ion-fab-button size="small" @click="centerOnUser">
          <ion-icon :icon="locateOutline"></ion-icon>
        </ion-fab-button>
      </ion-fab>

      <!-- Card des détails quand on clique sur un marqueur -->
      <ion-card v-if="selectedReport" class="report-detail-card">
        <img v-if="selectedReport.photoBase64 || selectedReport.photoURL" :src="selectedReport.photoBase64 || selectedReport.photoURL" alt="Photo" class="report-photo" />
        <ion-card-header>
          <ion-card-subtitle>{{ selectedReport.category }}</ion-card-subtitle>
          <ion-card-title>{{ selectedReport.title }}</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <p>{{ selectedReport.description }}</p>
          <ion-chip :color="getStatusColor(selectedReport.status)">
            <ion-label>{{ getStatusLabel(selectedReport.status) }}</ion-label>
          </ion-chip>
          <p class="date">{{ formatDate(selectedReport.date) }}</p>
        </ion-card-content>
        <ion-button fill="clear" @click="selectedReport = null">
          <ion-icon :icon="closeOutline"></ion-icon>
        </ion-button>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import {
  IonPage,
  IonContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCardContent,
  IonChip,
  IonLabel,
  IonButton,
  toastController,
} from '@ionic/vue';
import { locateOutline, closeOutline, refreshOutline } from 'ionicons/icons';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Signalement } from '../services/firestore';

const mapContainer = ref<HTMLElement | null>(null);
let map: L.Map | null = null;
const selectedReport = ref<any>(null);
const userMarker = ref<L.Marker | null>(null);
const reports = ref<Signalement[]>([]);
const markers: L.Marker[] = [];
let unsubscribe: (() => void) | null = null;

onMounted(() => {
  initMap();
  subscribeToSignalements();
});

onUnmounted(() => {
  // Se désabonner des mises à jour en temps réel
  if (unsubscribe) {
    unsubscribe();
  }
});

// Écouter les signalements en temps réel
const subscribeToSignalements = () => {
  try {
    const signalementsRef = collection(db, 'signalements');
    
    // Écouter sans orderBy pour éviter les erreurs d'index manquant
    unsubscribe = onSnapshot(signalementsRef, (snapshot) => {
      reports.value = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Signalement[];
      
      console.log('🔥 Signalements chargés:', reports.value.length);
      updateMarkers();
    }, (error) => {
      console.error('❌ Erreur écoute signalements:', error);
      // Afficher un toast d'erreur
      showErrorToast('Erreur de chargement des signalements');
    });
  } catch (error) {
    console.error('❌ Erreur subscription signalements:', error);
  }
};

const showErrorToast = async (message: string) => {
  const toast = await toastController.create({
    message,
    duration: 3000,
    color: 'danger',
    position: 'top',
  });
  await toast.present();
};

const initMap = () => {
  if (!mapContainer.value) return;

  // Initialiser la carte centrée sur Antananarivo
  map = L.map(mapContainer.value).setView([-18.8792, 47.5079], 13);

  // Ajouter les tuiles OpenStreetMap
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19,
  }).addTo(map);
};

const updateMarkers = () => {
  if (!map) return;

  // Supprimer les anciens marqueurs
  markers.forEach(marker => marker.remove());
  markers.length = 0;

  // Ajouter les nouveaux marqueurs
  reports.value.forEach((report) => {
    if (report.latitude && report.longitude) {
      const color = getMarkerColor(report.statut);
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: ${color}; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
          <span style="color: white; font-size: 12px;">📍</span>
        </div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([Number(report.latitude), Number(report.longitude)], { icon }).addTo(map!);
      marker.on('click', () => {
        selectedReport.value = {
          id: report.id,
          title: report.titre,
          description: report.description,
          category: report.category,
          status: report.statut,
          date: report.dateSignalement,
          photoBase64: report.photoBase64,
          photoURL: report.photoURL,
        };
      });
      markers.push(marker);
    }
  });
};

const centerOnUser = () => {
  // Position statique pour la démo (Antananarivo centre)
  const userPosition: [number, number] = [-18.8792, 47.5079];
  
  if (map) {
    map.setView(userPosition, 15);
    
    // Ajouter ou déplacer le marqueur de position
    if (userMarker.value) {
      userMarker.value.setLatLng(userPosition);
    } else {
      const icon = L.divIcon({
        className: 'user-marker',
        html: '<div style="background-color: #4285F4; width: 18px; height: 18px; border-radius: 50%; border: 4px solid white; box-shadow: 0 0 12px rgba(66, 133, 244, 0.8);"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });
      userMarker.value = L.marker(userPosition, { icon }).addTo(map);
    }
  }
};

const getMarkerColor = (status: string) => {
  switch (status) {
    case 'EN_ATTENTE':
    case 'pending':
      return '#EA4335'; // Rouge Google
    case 'EN_COURS':
    case 'in-progress':
      return '#FBBC04'; // Jaune Google
    case 'RESOLU':
    case 'resolved':
      return '#34A853'; // Vert Google
    default:
      return '#999999';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'EN_ATTENTE':
    case 'pending':
      return 'danger';
    case 'EN_COURS':
    case 'in-progress':
      return 'warning';
    case 'RESOLU':
    case 'resolved':
      return 'success';
    default:
      return 'medium';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'EN_ATTENTE':
    case 'pending':
      return 'En attente';
    case 'EN_COURS':
    case 'in-progress':
      return 'En cours';
    case 'RESOLU':
    case 'resolved':
      return 'Résolu';
    default:
      return 'Inconnu';
  }
};

const formatDate = (date: any) => {
  if (!date) return '';
  
  // Si c'est un Timestamp Firestore
  if (date.toDate) {
    return date.toDate().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
  
  // Si c'est déjà une Date
  if (date instanceof Date) {
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
  
  return '';
};
</script>

<style scoped>
.map-content {
  --background: #ffffff;
}

#map {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}

.location-fab {
  margin-bottom: 80px;
  margin-right: 16px;
}

.location-fab ion-fab-button {
  --background: #1a1a1a;
  --color: #FFFFFF;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
}

.report-detail-card {
  position: absolute;
  bottom: 80px;
  left: 12px;
  right: 12px;
  margin: 0;
  z-index: 1000;
  --background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
  overflow: hidden;
}

.report-photo {
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.report-detail-card ion-card-header {
  padding: 16px 16px 8px;
}

.report-detail-card ion-card-subtitle {
  color: #6b7280;
  font-weight: 400;
  text-transform: uppercase;
  font-size: 11px;
  letter-spacing: 0.05em;
}

.report-detail-card ion-card-title {
  color: #111827;
  font-weight: 500;
  font-size: 16px;
  letter-spacing: -0.02em;
  margin-top: 4px;
}

.report-detail-card ion-card-content {
  color: #6b7280;
  font-size: 13px;
  letter-spacing: -0.01em;
  padding: 8px 16px 16px;
}

.report-detail-card ion-chip {
  font-weight: 400;
  font-size: 12px;
}

.report-detail-card ion-button {
  position: absolute;
  top: 8px;
  right: 8px;
  --color: #6b7280;
}

.date {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 8px;
  letter-spacing: -0.01em;
}
</style>
