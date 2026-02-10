<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-menu-button color="light"></ion-menu-button>
        </ion-buttons>
        <ion-title class="toolbar-title">Signalements Routiers</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-tabs>
        <ion-router-outlet></ion-router-outlet>
        
        <ion-tab-bar slot="bottom" class="custom-tab-bar">
          <ion-tab-button tab="map" href="/tabs/map">
            <ion-icon :icon="mapOutline"></ion-icon>
            <ion-label>Carte</ion-label>
          </ion-tab-button>

          <ion-tab-button tab="add" href="/tabs/add">
            <ion-icon :icon="addCircleOutline"></ion-icon>
            <ion-label>Ajouter</ion-label>
          </ion-tab-button>

          <ion-tab-button tab="my-reports" href="/tabs/my-reports">
            <ion-icon :icon="listOutline"></ion-icon>
            <ion-label>Mes signalements</ion-label>
          </ion-tab-button>

          <ion-tab-button tab="profile" href="/tabs/profile">
            <ion-icon :icon="personOutline"></ion-icon>
            <ion-label>Profil</ion-label>
          </ion-tab-button>
        </ion-tab-bar>
      </ion-tabs>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
  IonButtons,
  IonMenuButton,
  IonRouterOutlet,
} from '@ionic/vue';
import { mapOutline, addCircleOutline, listOutline, personOutline } from 'ionicons/icons';
</script>

<style scoped>
.toolbar-title {
  font-weight: 500;
  letter-spacing: -0.02em;
}

.custom-tab-bar {
  --background: #ffffff;
  --color: #9ca3af;
  --color-selected: #111827;
  border-top: 1px solid #e5e7eb;
  padding-top: 2px;
  padding-bottom: 2px;
}

ion-tab-button {
  --color: #9ca3af;
  --color-selected: #111827;
  font-weight: 400;
  font-size: 11px;
  letter-spacing: -0.01em;
}

ion-tab-button::part(native) {
  transition: all 0.2s ease;
}

ion-tab-button.tab-selected {
  --color: #111827;
}
</style>
