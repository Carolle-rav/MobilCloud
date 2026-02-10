import { FirebaseMessaging } from '@capacitor-firebase/messaging';

export async function initNotifications() {
  // Permission
  await FirebaseMessaging.requestPermissions();

  // Token FCM
  const { token } = await FirebaseMessaging.getToken();
  console.log("FCM TOKEN:", token);

  // À envoyer à ton backend
}
