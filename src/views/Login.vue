<template>
    <ion-page>
        <ion-header>
            <ion-toolbar color="primary">
                <ion-title class="toolbar-title">Connexion</ion-title>
            </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding login-content">
            <div class="login-container">
                <div class="login-header">
                    <h1>Bienvenue</h1>
                    <p>Connectez-vous pour continuer</p>
                </div>

                <div class="input-group">
                    <ion-item lines="none" class="input-item">
                        <ion-icon :icon="mailOutline" slot="start" class="input-icon"></ion-icon>
                        <ion-input 
                            :value="email" 
                            @ionInput="handleEmailInput" 
                            label="Adresse email"
                            label-placement="floating"
                            type="email" 
                            placeholder="exemple@email.com"
                            class="custom-input"
                        />
                    </ion-item>
                </div>

                <div class="input-group">
                    <ion-item lines="none" class="input-item">
                        <ion-icon :icon="lockClosedOutline" slot="start" class="input-icon"></ion-icon>
                        <ion-input 
                            :value="password" 
                            @ionInput="handlePasswordInput" 
                            label="Mot de passe"
                            label-placement="floating"
                            type="password" 
                            placeholder="••••••••"
                            class="custom-input"
                        />
                    </ion-item>
                </div>

                <div class="button-group">
                    <ion-button expand="full" @click="login" class="login-button">
                        Connexion
                    </ion-button>
                </div>
            </div>
        </ion-content>
    </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonButton, IonItem, IonIcon, alertController, loadingController } from '@ionic/vue';
import { mailOutline, lockClosedOutline } from 'ionicons/icons';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const router = useRouter();

const handleEmailInput = (event: any) => {
    email.value = event.target.value;
};

const handlePasswordInput = (event: any) => {
    password.value = event.target.value;
};

// Connexion
const login = async () => {
    const emailTrimmed = email.value.trim();
    const passwordTrimmed = password.value.trim();
    
    if (!emailTrimmed || !passwordTrimmed) {
        const alert = await alertController.create({
            header: 'Erreur',
            message: 'Veuillez remplir tous les champs',
            buttons: ['OK']
        });
        await alert.present();
        return;
    }
    
    const loading = await loadingController.create({
        message: 'Connexion...',
    });
    await loading.present();
    
    try {
        const userCredential = await signInWithEmailAndPassword(auth, emailTrimmed, passwordTrimmed);
        
        await loading.dismiss();
        
        const alert = await alertController.create({
            header: 'Succès',
            message: `Bienvenue !`,
            buttons: ['OK']
        });
        await alert.present();
        
        router.push('/tabs/map');
    } catch (err: any) {
        await loading.dismiss();
        
        let errorMessage = 'Email ou mot de passe incorrect';
        if (err.code === 'auth/user-not-found') {
            errorMessage = 'Aucun compte trouvé avec cet email';
        } else if (err.code === 'auth/wrong-password') {
            errorMessage = 'Mot de passe incorrect';
        } else if (err.code === 'auth/too-many-requests') {
            errorMessage = 'Trop de tentatives. Réessayez plus tard';
        }
        
        const alert = await alertController.create({
            header: 'Erreur',
            message: errorMessage,
            buttons: ['OK']
        });
        await alert.present();
    }
};
</script>

<style scoped>
.toolbar-title {
    font-weight: 500;
    letter-spacing: -0.02em;
}

.login-content {
    --background: #ffffff;
    display: flex;
    align-items: center;
}

.login-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 100%;
    max-width: 380px;
    margin: 0 auto;
    padding: 32px 20px;
}

.login-header {
    text-align: center;
    margin-bottom: 56px;
}

.login-header h1 {
    font-size: 32px;
    font-weight: 600;
    margin-bottom: 8px;
    letter-spacing: -0.03em;
    color: #111827;
}

.login-header p {
    font-size: 14px;
    color: #6b7280;
    font-weight: 400;
    letter-spacing: -0.01em;
}

.input-group {
    margin-bottom: 16px;
}

.input-item {
    --background: #ffffff;
    --border-radius: 8px;
    --padding-start: 12px;
    --padding-end: 12px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    transition: all 0.2s ease;
    overflow: visible;
}

.input-item:focus-within {
    --background: #ffffff;
    border-color: #111827;
}

.input-icon {
    color: #9ca3af;
    font-size: 18px;
    margin-right: 10px;
    transition: color 0.2s ease;
}

.input-item:focus-within .input-icon {
    color: #111827;
}

.custom-input {
    --color: #111827;
    --placeholder-color: #9ca3af;
    --placeholder-opacity: 1;
    font-size: 14px;
    font-weight: 400;
    letter-spacing: -0.01em;
}

.custom-input::part(native) {
    padding: 14px 0;
}

ion-item ion-label {
    color: #6b7280;
    font-weight: 400;
    font-size: 13px;
    letter-spacing: -0.01em;
    transition: all 0.2s ease;
}

.input-item:focus-within ion-label {
    color: #111827;
}

.button-group {
    margin-top: 40px;
}

.login-button {
    --background: #1a1a1a;
    --color: #FFFFFF;
    --border-radius: 8px;
    height: 48px;
    font-weight: 500;
    margin-bottom: 12px;
    text-transform: none;
    font-size: 14px;
    letter-spacing: -0.01em;
    transition: all 0.2s ease;
}

.login-button:hover {
    --background: #000000;
}
</style>
