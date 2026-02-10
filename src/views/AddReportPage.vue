<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button color="light"></ion-back-button>
        </ion-buttons>
        <ion-title class="toolbar-title">Nouveau signalement</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- Sélection du type de localisation -->
      <ion-segment v-model="locationType" @ionChange="handleLocationTypeChange">
        <ion-segment-button value="map">
          <ion-icon :icon="mapOutline"></ion-icon>
          <ion-label>Sur la carte</ion-label>
        </ion-segment-button>
        <ion-segment-button value="gps">
          <ion-icon :icon="locateOutline"></ion-icon>
          <ion-label>Ma position</ion-label>
        </ion-segment-button>
      </ion-segment>

      <!-- Carte pour sélectionner la position -->
      <div v-if="locationType === 'map'" class="map-selector">
        <div id="add-map" ref="addMapContainer"></div>
        <div class="map-hint">
          <ion-icon :icon="locationOutline"></ion-icon>
          <p>Cliquez sur la carte pour placer le marqueur</p>
        </div>
      </div>

      <!-- Position GPS -->
      <ion-card v-else>
        <ion-card-content>
          <div class="gps-info">
            <ion-icon :icon="locateOutline" color="primary"></ion-icon>
            <div>
              <p><strong>Position actuelle</strong></p>
              <p class="coordinates">{{ selectedPosition.lat.toFixed(6) }}, {{ selectedPosition.lng.toFixed(6) }}</p>
            </div>
          </div>
        </ion-card-content>
      </ion-card>

      <!-- Formulaire -->
      <ion-list>
        <ion-item lines="none" class="form-item">
          <ion-icon :icon="listOutline" slot="start" class="form-icon"></ion-icon>
          <ion-select
            v-model="category"
            label="Catégorie"
            label-placement="floating"
            placeholder="Sélectionner une catégorie"
            interface="action-sheet"
            class="custom-select"
          >
            <ion-select-option value="Chaussée">Chaussée</ion-select-option>
            <ion-select-option value="Signalisation">Signalisation</ion-select-option>
            <ion-select-option value="Drainage">Drainage</ion-select-option>
            <ion-select-option value="Éclairage">Éclairage</ion-select-option>
            <ion-select-option value="Autre">Autre</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item lines="none" class="form-item">
          <ion-icon :icon="createOutline" slot="start" class="form-icon"></ion-icon>
          <ion-input
            v-model="title"
            label="Titre du problème"
            label-placement="floating"
            placeholder="Ex: Nid de poule dangereux"
            :counter="true"
            maxlength="50"
            class="custom-input"
          ></ion-input>
        </ion-item>

        <ion-item lines="none" class="form-item textarea-item">
          <ion-icon :icon="documentTextOutline" slot="start" class="form-icon"></ion-icon>
          <ion-textarea
            v-model="description"
            label="Description détaillée"
            label-placement="floating"
            placeholder="Décrivez le problème en détail..."
            :auto-grow="true"
            rows="4"
            class="custom-textarea"
          ></ion-textarea>
        </ion-item>

        <!-- Surface en m² -->
        <ion-item lines="none" class="form-item">
          <ion-icon :icon="resizeOutline" slot="start" class="form-icon"></ion-icon>
          <ion-input
            v-model.number="surfaceM2"
            type="number"
            label="Surface endommagée (m²)"
            label-placement="floating"
            placeholder="Ex: 15"
            min="1"
            class="custom-input"
          ></ion-input>
        </ion-item>

        <!-- Photo -->
        <ion-item button @click="takePhoto" lines="none" class="form-item photo-item">
          <ion-icon :icon="cameraOutline" slot="start" class="form-icon"></ion-icon>
          <ion-label>
            <h3>{{ photo ? 'Changer la photo' : 'Ajouter une photo' }}</h3>
            <p>{{ photo ? 'Photo ajoutée' : 'Appuyez pour prendre une photo' }}</p>
          </ion-label>
          <ion-icon :icon="chevronForwardOutline" slot="end" color="medium"></ion-icon>
        </ion-item>

        <div v-if="photo" class="photo-preview">
          <img :src="photo" alt="Photo du problème" />
        </div>
      </ion-list>

      <ion-button expand="block" @click="submitReport" class="submit-button">
        <ion-icon :icon="checkmarkOutline" slot="start"></ion-icon>
        Envoyer le signalement
      </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonSegment,
  IonSegmentButton,
  IonIcon,
  IonLabel,
  IonList,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonInput,
  IonTextarea,
  IonButton,
  IonCard,
  IonCardContent,
  alertController,
  loadingController,
} from '@ionic/vue';
import {
  mapOutline,
  locateOutline,
  locationOutline,
  cameraOutline,
  checkmarkOutline,
  listOutline,
  createOutline,
  documentTextOutline,
  chevronForwardOutline,
  resizeOutline,
} from 'ionicons/icons';
import L from 'leaflet';
import { useRouter } from 'vue-router';
import { auth } from '../firebase';
import { createSignalement, uploadPhoto } from '../services/firestore';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

const router = useRouter();
const locationType = ref('map');
const addMapContainer = ref<HTMLElement | null>(null);
let addMap: L.Map | null = null;
let marker: L.Marker | null = null;

const selectedPosition = ref({ lat: -18.8792, lng: 47.5079 });
const category = ref('');
const title = ref('');
const description = ref('');
const surfaceM2 = ref<number | null>(null);
const photo = ref('');
const photoBlob = ref<Blob | null>(null);

onMounted(() => {
  setTimeout(() => {
    initAddMap();
  }, 300);
});

const initAddMap = () => {
  if (!addMapContainer.value) return;

  addMap = L.map(addMapContainer.value).setView([-18.8792, 47.5079], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
  }).addTo(addMap);

  // Clic sur la carte pour placer le marqueur
  addMap.on('click', (e: L.LeafletMouseEvent) => {
    selectedPosition.value = { lat: e.latlng.lat, lng: e.latlng.lng };
    
    if (marker) {
      marker.setLatLng(e.latlng);
    } else {
      marker = L.marker(e.latlng).addTo(addMap!);
    }
  });
};

const handleLocationTypeChange = () => {
  if (locationType.value === 'map') {
    setTimeout(() => {
      initAddMap();
    }, 300);
  }
};

const takePhoto = async () => {
  try {
    const image = await Camera.getPhoto({
      quality: 80,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Prompt, // Permet de choisir entre caméra et galerie
      promptLabelHeader: 'Photo',
      promptLabelPhoto: 'Galerie',
      promptLabelPicture: 'Caméra',
    });

    // Afficher la photo (DataUrl peut être utilisé directement comme src)
    if (image.dataUrl) {
      photo.value = image.dataUrl;
      
      // Convertir DataUrl en Blob pour l'upload
      const response = await fetch(image.dataUrl);
      photoBlob.value = await response.blob();
      console.log('📷 Photo capturée, taille:', photoBlob.value.size);
    }
  } catch (error: any) {
    console.error('Erreur prise de photo:', error);
    
    // Si l'utilisateur a annulé, ne pas afficher d'erreur
    if (error.message?.includes('cancelled') || error.message?.includes('canceled')) {
      return;
    }
    
    // Fallback: permettre de sélectionner une image via input file
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    input.onchange = async (e: any) => {
      const file = e.target.files[0];
      if (file) {
        photo.value = URL.createObjectURL(file);
        photoBlob.value = file;
        console.log('📷 Photo sélectionnée via input, taille:', file.size);
      }
    };
    input.click();
  }
};

const submitReport = async () => {
  if (!category.value || !title.value || !description.value) {
    const alert = await alertController.create({
      header: 'Champs requis',
      message: 'Veuillez remplir tous les champs',
      buttons: ['OK'],
    });
    await alert.present();
    return;
  }

  const currentUser = auth.currentUser;
  if (!currentUser) {
    const alert = await alertController.create({
      header: 'Erreur',
      message: 'Vous devez être connecté pour créer un signalement',
      buttons: ['OK'],
    });
    await alert.present();
    router.push('/login');
    return;
  }

  const loading = await loadingController.create({
    message: 'Enregistrement du signalement...',
  });
  await loading.present();

  try {
    // Créer le signalement
    const signalementId = await createSignalement({
      titre: title.value,
      description: description.value,
      category: category.value,
      latitude: selectedPosition.value.lat,
      longitude: selectedPosition.value.lng,
      statut: 'EN_ATTENTE',
      surfaceM2: surfaceM2.value || undefined,
      userId: currentUser.uid,
      syncState: 'synced',
    });

    console.log('✅ Signalement créé:', signalementId);

    // Upload photo si présente (stockée en base64 dans Firestore)
    if (photoBlob.value && signalementId) {
      loading.message = 'Enregistrement de la photo...';
      try {
        const photoBase64 = await uploadPhoto(photoBlob.value, signalementId);
        console.log('✅ Photo enregistrée en base64, taille:', photoBase64.length, 'caractères');
      } catch (photoError) {
        console.error('⚠️ Erreur enregistrement photo (signalement créé quand même):', photoError);
      }
    }

    // Fermer le loading immédiatement
    loading.dismiss();

    // Réinitialiser le formulaire
    category.value = '';
    title.value = '';
    description.value = '';
    photo.value = '';
    photoBlob.value = null;

    // Afficher le message de succès
    const alert = await alertController.create({
      header: 'Succès',
      message: 'Votre signalement a été enregistré !',
      buttons: [
        {
          text: 'OK',
          handler: () => {
            router.push('/tabs/map');
          },
        },
      ],
    });
    await alert.present();
  } catch (error) {
    // Fermer le loading en cas d'erreur
    loading.dismiss();
    console.error('❌ Erreur enregistrement signalement:', error);
    
    const alert = await alertController.create({
      header: 'Erreur',
      message: 'Une erreur est survenue lors de l\'enregistrement',
      buttons: ['OK'],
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

ion-content {
  --background: #ffffff;
}

ion-segment {
  margin-bottom: 24px;
  --background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 3px;
}

ion-segment-button {
  --color: #6b7280;
  --color-checked: #111827;
  --background-checked: #ffffff;
  --indicator-color: transparent;
  font-weight: 400;
  font-size: 13px;
  letter-spacing: -0.01em;
  min-height: 36px;
  border-radius: 6px;
}

.map-selector {
  height: 280px;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 24px;
  position: relative;
  border: 1px solid #e5e7eb;
}

#add-map {
  width: 100%;
  height: 100%;
}

.map-hint {
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  color: #111827;
  padding: 8px 16px;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  gap: 6px;
  z-index: 1000;
  font-weight: 400;
}

.map-hint ion-icon {
  color: #111827;
  font-size: 16px;
}

.map-hint p {
  margin: 0;
  font-size: 13px;
  letter-spacing: -0.01em;
  color: #111827;
}

ion-card {
  --background: #f9fafb;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  box-shadow: none;
  margin: 16px 0;
}

.gps-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.gps-info ion-icon {
  font-size: 40px;
  color: #111827;
}

.gps-info p {
  color: #111827;
  margin: 4px 0;
  font-size: 14px;
  letter-spacing: -0.01em;
}

.coordinates {
  font-family: 'SF Mono', 'Monaco', 'Courier New', monospace;
  font-size: 12px;
  color: #6b7280;
  letter-spacing: 0;
}

ion-list {
  background: transparent;
  margin-top: 24px;
}

.form-item {
  --background: #ffffff;
  --color: #111827;
  --border-color: #e5e7eb;
  --padding-start: 12px;
  --padding-end: 12px;
  --inner-padding-end: 12px;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
  min-height: 56px;
}

.form-item:focus-within {
  --background: #ffffff;
  border-color: #111827;
}

.textarea-item {
  min-height: 120px;
  align-items: flex-start;
  padding-top: 12px;
  padding-bottom: 12px;
}

.form-icon {
  color: #9ca3af;
  font-size: 18px;
  margin-right: 10px;
  transition: color 0.2s ease;
  flex-shrink: 0;
}

.form-item:focus-within .form-icon {
  color: #111827;
}

.photo-item {
  cursor: pointer;
}

.photo-item:hover {
  --background: #f9fafb;
  border-color: #d1d5db;
}

.photo-item h3 {
  color: #111827;
  font-weight: 500;
  margin: 0;
  font-size: 14px;
  letter-spacing: -0.01em;
}

.photo-item p {
  color: #6b7280;
  margin: 4px 0 0;
  font-size: 12px;
  letter-spacing: -0.01em;
}

ion-item ion-label {
  color: #6b7280;
  font-weight: 400;
  font-size: 13px;
  letter-spacing: -0.01em;
  transition: all 0.2s ease;
}

.form-item:focus-within ion-label {
  color: #111827;
}

.custom-input,
.custom-select,
.custom-textarea {
  --color: #111827;
  --placeholder-color: #9ca3af;
  --placeholder-opacity: 1;
  font-weight: 400;
  font-size: 14px;
  letter-spacing: -0.01em;
}

.custom-input::part(native),
.custom-textarea::part(native) {
  padding: 12px 0;
}

ion-select::part(icon) {
  color: #9ca3af;
  opacity: 1;
}

.form-item:focus-within ion-select::part(icon) {
  color: #111827;
}

.photo-preview {
  padding: 12px 0;
  margin-top: 8px;
}

.photo-preview img {
  width: 100%;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
}

.submit-button {
  margin-top: 32px;
  --background: #1a1a1a;
  --color: #FFFFFF;
  --border-radius: 8px;
  height: 48px;
  font-weight: 500;
  text-transform: none;
  font-size: 14px;
  letter-spacing: -0.01em;
  transition: all 0.2s ease;
}

.submit-button:hover {
  --background: #000000;
}
</style>
