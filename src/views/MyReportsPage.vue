<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title class="toolbar-title">Mes signalements</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="showFilterOptions" color="light">
            <ion-icon :icon="funnelOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <!-- Chips de filtre -->
      <div class="filter-chips">
        <ion-chip
          :class="{ 'chip-active': filter === 'all' }"
          @click="filter = 'all'"
        >
          <ion-label>Tous</ion-label>
        </ion-chip>
        <ion-chip
          :class="{ 'chip-active': filter === 'pending' }"
          @click="filter = 'pending'"
        >
          <ion-label>En attente</ion-label>
        </ion-chip>
        <ion-chip
          :class="{ 'chip-active': filter === 'in-progress' }"
          @click="filter = 'in-progress'"
        >
          <ion-label>En cours</ion-label>
        </ion-chip>
        <ion-chip
          :class="{ 'chip-active': filter === 'resolved' }"
          @click="filter = 'resolved'"
        >
          <ion-label>Résolus</ion-label>
        </ion-chip>
      </div>

      <!-- Liste des signalements -->
      <ion-list>
        <ion-item
          v-for="report in filteredReports"
          :key="report.id"
          button
          @click="openReportDetail(report)"
        >
          <ion-thumbnail slot="start">
            <img :src="report.photoBase64 || report.photoURL || 'https://via.placeholder.com/80/4285F4/FFFFFF?text=📍'" alt="Photo" />
          </ion-thumbnail>
          <ion-label>
            <h2>{{ report.titre }}</h2>
            <p>{{ report.category }} • {{ formatDate(report.dateSignalement) }}</p>
            <ion-chip :color="getStatusColor(report.statut)" size="small" class="status-chip">
              <ion-label>{{ getStatusLabel(report.statut) }}</ion-label>
            </ion-chip>
          </ion-label>
          <ion-icon :icon="chevronForwardOutline" slot="end"></ion-icon>
        </ion-item>
      </ion-list>

      <!-- Message si aucun signalement -->
      <div v-if="filteredReports.length === 0" class="empty-state">
        <ion-icon :icon="documentTextOutline"></ion-icon>
        <h2>Aucun signalement</h2>
        <p>Vous n'avez pas encore créé de signalement</p>
        <ion-button @click="goToAdd">
          <ion-icon :icon="addOutline" slot="start"></ion-icon>
          Créer un signalement
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel,
  IonThumbnail,
  IonChip,
  actionSheetController,
  toastController,
} from '@ionic/vue';
import {
  funnelOutline,
  chevronForwardOutline,
  documentTextOutline,
  addOutline,
} from 'ionicons/icons';
import { useRouter } from 'vue-router';
import { auth, db } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { Signalement } from '../services/firestore';

const router = useRouter();
const filter = ref('all');
const myReports = ref<Signalement[]>([]);
let unsubscribe: (() => void) | null = null;

onMounted(() => {
  subscribeToMyReports();
});

onUnmounted(() => {
  // Se désabonner des mises à jour en temps réel
  if (unsubscribe) {
    unsubscribe();
  }
});

const subscribeToMyReports = async () => {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    router.push('/login');
    return;
  }

  try {
    const signalementsRef = collection(db, 'signalements');
    // Utiliser seulement where sans orderBy pour éviter les erreurs d'index
    const q = query(
      signalementsRef,
      where('userId', '==', currentUser.uid)
    );

    unsubscribe = onSnapshot(q, async (snapshot) => {
      myReports.value = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Signalement[];

      // Trier côté client par date décroissante
      myReports.value.sort((a, b) => {
        const dateA = a.dateSignalement?.toDate?.() || new Date(0);
        const dateB = b.dateSignalement?.toDate?.() || new Date(0);
        return dateB.getTime() - dateA.getTime();
      });

      console.log('🔥 Mes signalements chargés:', myReports.value.length);

      // Afficher un toast pour les changements de statut
      snapshot.docChanges().forEach(async (change) => {
        if (change.type === 'modified') {
          const data = change.doc.data();
          const toast = await toastController.create({
            message: `Statut mis à jour: ${getStatusLabel(data.statut)}`,
            duration: 2000,
            color: 'success',
            position: 'top',
          });
          await toast.present();
        }
      });
    }, (error) => {
      console.error('Erreur écoute signalements:', error);
    });
  } catch (error) {
    console.error('Erreur subscription signalements:', error);
  }
};

const filteredReports = computed(() => {
  if (filter.value === 'all') return myReports.value;
  return myReports.value.filter((r) => {
    if (filter.value === 'pending') return r.statut === 'EN_ATTENTE';
    if (filter.value === 'in-progress') return r.statut === 'EN_COURS';
    if (filter.value === 'resolved') return r.statut === 'RESOLU';
    return false;
  });
});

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
    return date.toDate().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  }
  
  // Si c'est déjà une Date
  if (date instanceof Date) {
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  }
  
  return '';
};

const showFilterOptions = async () => {
  const actionSheet = await actionSheetController.create({
    header: 'Filtrer par statut',
    buttons: [
      { text: 'Tous', handler: () => (filter.value = 'all') },
      { text: 'En attente', handler: () => (filter.value = 'pending') },
      { text: 'En cours', handler: () => (filter.value = 'in-progress') },
      { text: 'Résolus', handler: () => (filter.value = 'resolved') },
      { text: 'Annuler', role: 'cancel' },
    ],
  });
  await actionSheet.present();
};

const openReportDetail = (report: any) => {
  console.log('Ouvrir détails:', report);
};

const goToAdd = () => {
  router.push('/tabs/add');
};
</script>

<style scoped>
.toolbar-title {
  font-weight: 500;
  letter-spacing: -0.02em;
}

ion-content {
  --background: #f9fafb;
}

.filter-chips {
  display: flex;
  gap: 8px;
  padding: 16px;
  overflow-x: auto;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
}

ion-chip {
  --background: #ffffff;
  --color: #6b7280;
  border: 1px solid #e5e7eb;
  font-weight: 400;
  font-size: 13px;
  letter-spacing: -0.01em;
  transition: all 0.2s ease;
  cursor: pointer;
}

.chip-active {
  --background: #111827;
  --color: #FFFFFF;
  border-color: #111827;
}

ion-list {
  background: transparent;
  padding: 0 16px 16px;
}

ion-item {
  --background: #ffffff;
  --color: #111827;
  --border-color: transparent;
  --padding-start: 16px;
  --inner-padding-end: 16px;
  margin-bottom: 8px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
}

ion-item:hover {
  --background: #f9fafb;
  border-color: #d1d5db;
}

ion-thumbnail {
  width: 72px;
  height: 72px;
  border-radius: 6px;
  overflow: hidden;
}

ion-item h2 {
  color: #111827;
  font-weight: 500;
  margin-bottom: 4px;
  font-size: 15px;
  letter-spacing: -0.02em;
}

ion-item p {
  color: #6b7280;
  font-size: 13px;
  margin-bottom: 6px;
  letter-spacing: -0.01em;
}

.status-chip {
  font-weight: 400;
  font-size: 12px;
}

ion-item ion-icon {
  color: #d1d5db;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  padding: 32px;
  text-align: center;
}

.empty-state ion-icon {
  font-size: 80px;
  color: #c0c0c0;
  margin-bottom: 16px;
}

.empty-state h2 {
  margin: 16px 0 8px;
  color: #1a1a2e;
  font-weight: 600;
}

.empty-state p {
  color: #666666;
  margin-bottom: 24px;
}

.empty-state ion-button {
  --background: linear-gradient(135deg, #4285F4 0%, #667eea 100%);
  --color: #FFFFFF;
  --border-radius: 12px;
  height: 48px;
  font-weight: 600;
  text-transform: none;
  box-shadow: 0 4px 15px rgba(66, 133, 244, 0.35);
}
</style>
