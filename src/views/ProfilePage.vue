<template>
    <ion-page>
        <ion-header>
            <ion-toolbar color="primary">
                <ion-title>Profil</ion-title>
            </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding">
            <div class="profile-header">
                <h2>{{ userEmail }}</h2>
                <p>Membre depuis {{ memberSince }}</p>
            </div>

            <ion-card>
                <ion-card-content>
                    <div class="stats">
                        <div class="stat-item">
                            <h3>{{ stats.total }}</h3>
                            <p>Signalements</p>
                        </div>
                        <div class="stat-item">
                            <h3>{{ stats.pending }}</h3>
                            <p>En attente</p>
                        </div>
                        <div class="stat-item">
                            <h3>{{ stats.resolved }}</h3>
                            <p>Résolus</p>
                        </div>
                    </div>
                </ion-card-content>
            </ion-card>

            <ion-list>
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
    </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonAvatar,
    IonCard,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    alertController,
} from '@ionic/vue';
import {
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

const stats = ref({
    total: 3,
    pending: 1,
    resolved: 1,
});

const logout = async () => {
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
ion-toolbar {
    --background: #1a1a1a;
    --color: #FFFFFF;
}

ion-content {
    --background: #ffffff;
}

.profile-header {
    text-align: center;
    padding: 48px 0 40px;
    background: #ffffff;
    border-bottom: 1px solid #e5e7eb;
}

ion-avatar {
    width: 96px;
    height: 96px;
    margin: 0 auto 16px;
    border: 2px solid #e5e7eb;
}

.profile-header h2 {
    margin: 8px 0 4px;
    font-size: 20px;
    font-weight: 500;
    color: #111827;
    letter-spacing: -0.02em;
}

.profile-header p {
    color: #6b7280;
    font-size: 13px;
    letter-spacing: -0.01em;
}

ion-card {
    --background: #f9fafb;
    border-radius: 8px;
    border: 1px solid #e5e7eb;
    box-shadow: none;
    margin: 16px;
}

.stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
    text-align: center;
    padding: 16px 0;
}

.stat-item {
    border-right: 1px solid #e5e7eb;
}

.stat-item:last-child {
    border-right: none;
}

.stat-item h3 {
    font-size: 28px;
    margin: 0 0 4px;
    color: #111827;
    font-weight: 500;
    letter-spacing: -0.02em;
}

.stat-item p {
    margin: 0;
    font-size: 12px;
    color: #6b7280;
    font-weight: 400;
    letter-spacing: -0.01em;
}

ion-list {
    margin-top: 8px;
    background: transparent;
}

ion-item {
    --background: #ffffff;
    --color: #111827;
    --border-color: transparent;
    --padding-start: 16px;
    --inner-padding-end: 16px;
    margin-bottom: 1px;
    border-bottom: 1px solid #f3f4f6;
}

ion-item ion-icon {
    color: #6b7280;
    margin-right: 12px;
    font-size: 20px;
}

ion-item[button]:hover {
    --background: #f9fafb;
}

ion-item:last-child {
    border-bottom: none;
}

ion-item:last-child ion-icon {
    color: #dc2626;
}

ion-label {
    font-weight: 400;
    font-size: 14px;
    letter-spacing: -0.01em;
}
</style>
