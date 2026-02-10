<template>
  <ion-menu content-id="main-content" type="overlay" class="custom-menu">
    <ion-header>
      <ion-toolbar color="dark">
        <ion-title class="menu-title">Menu</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content color="dark">
      <!-- Profil utilisateur -->
      <div class="user-profile">
        <ion-avatar>
          <img src="https://via.placeholder.com/80/FFFFFF/000000?text=U" alt="Avatar" />
        </ion-avatar>
        <h3>{{ userEmail }}</h3>
        <p>Membre depuis {{ memberSince }}</p>
      </div>

      <ion-list>
        <ion-item button @click="navigateTo('/tabs/map')">
          <ion-icon :icon="mapOutline" slot="start"></ion-icon>
          <ion-label>Carte des signalements</ion-label>
        </ion-item>

        <ion-item button @click="navigateTo('/tabs/add')">
          <ion-icon :icon="addCircleOutline" slot="start"></ion-icon>
          <ion-label>Nouveau signalement</ion-label>
        </ion-item>

        <ion-item button @click="navigateTo('/tabs/my-reports')">
          <ion-icon :icon="listOutline" slot="start"></ion-icon>
          <ion-label>Mes signalements</ion-label>
        </ion-item>

        <ion-item button @click="navigateTo('/tabs/profile')">
          <ion-icon :icon="personOutline" slot="start"></ion-icon>
          <ion-label>Mon profil</ion-label>
        </ion-item>

        <ion-item-divider>
          <ion-label>Autres</ion-label>
        </ion-item-divider>

        <ion-item button>
          <ion-icon :icon="settingsOutline" slot="start"></ion-icon>
          <ion-label>Paramètres</ion-label>
        </ion-item>

        <ion-item button>
          <ion-icon :icon="helpCircleOutline" slot="start"></ion-icon>
          <ion-label>Aide</ion-label>
        </ion-item>

        <ion-item button>
          <ion-icon :icon="informationCircleOutline" slot="start"></ion-icon>
          <ion-label>À propos</ion-label>
        </ion-item>

        <ion-item button @click="logout" lines="none">
          <ion-icon :icon="logOutOutline" slot="start" color="danger"></ion-icon>
          <ion-label color="danger">Déconnexion</ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-menu>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonItemDivider,
  IonLabel,
  IonIcon,
  IonAvatar,
  alertController,
  menuController,
} from '@ionic/vue';
import {
  mapOutline,
  addCircleOutline,
  listOutline,
  personOutline,
  settingsOutline,
  helpCircleOutline,
  informationCircleOutline,
  logOutOutline,
} from 'ionicons/icons';
import { useRouter } from 'vue-router';
import { auth } from '../firebase';

const router = useRouter();
const userEmail = ref(auth.currentUser?.email || 'utilisateur@example.com');
const memberSince = ref('Janvier 2026');

const navigateTo = async (path: string) => {
  await menuController.close();
  router.push(path);
};

const logout = async () => {
  await menuController.close();
  
  const alert = await alertController.create({
    header: 'Déconnexion',
    message: 'Voulez-vous vraiment vous déconnecter ?',
    buttons: [
      { text: 'Annuler', role: 'cancel' },
      {
        text: 'Déconnexion',
        role: 'destructive',
        handler: async () => {
          await auth.signOut();
          router.push('/login');
        },
      },
    ],
  });
  await alert.present();
};
</script>

<style scoped>
.custom-menu {
  --background: #000000;
  --ion-background-color: #000000;
}

.menu-title {
  font-weight: 600;
  letter-spacing: 0.3px;
}

.user-profile {
  padding: 32px 24px;
  text-align: center;
  background: #0a0a0a;
  border-bottom: 1px solid #1a1a1a;
  color: #FFFFFF;
}

ion-avatar {
  width: 80px;
  height: 80px;
  margin: 0 auto 16px;
  border: 3px solid #FFFFFF;
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.1);
}

.user-profile h3 {
  margin: 8px 0 4px;
  font-size: 1.2rem;
  font-weight: 600;
  color: #FFFFFF;
}

.user-profile p {
  margin: 0;
  font-size: 0.9rem;
  color: #666666;
}

ion-list {
  background: transparent;
  padding-top: 8px;
}

ion-item {
  --background: transparent;
  --color: #FFFFFF;
  --border-color: #1a1a1a;
  --padding-start: 16px;
  --inner-padding-end: 16px;
  margin-bottom: 2px;
  font-weight: 500;
}

ion-item:hover {
  --background: #0a0a0a;
}

ion-item ion-icon {
  color: #FFFFFF;
  margin-right: 16px;
}

ion-item-divider {
  --background: transparent;
  --color: #666666;
  border-top: 1px solid #1a1a1a;
  border-bottom: none;
  padding-top: 12px;
  margin-top: 8px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
}

ion-item:last-child ion-icon {
  color: #FF3B30;
}
</style>