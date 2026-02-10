<template>
  <ion-app>
    <SideMenu />
    <ion-router-outlet id="main-content" />
  </ion-app>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { IonApp, IonRouterOutlet } from '@ionic/vue';
import SideMenu from '@/components/SideMenu.vue';
import { initNotifications } from '@/services/notification';
onMounted(() => {
  initNotifications();
});

import { PushNotifications } from '@capacitor/push-notifications';

PushNotifications.requestPermissions().then(result => {
  if (result.receive === 'granted') {
    PushNotifications.register();
  } else {
    console.log('Permission refusée');
  }
});

// Écouter le token
PushNotifications.addListener('registration', token => {
  console.log('FCM Token:', token.value);
});

// Écouter les notifications reçues
PushNotifications.addListener('pushNotificationReceived', notification => {
  console.log('Notification reçue:', notification);
});
</script>