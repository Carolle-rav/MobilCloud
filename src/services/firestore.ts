import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase';

// ==================== TYPES ====================

export interface User {
  id?: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  role: string;
  enabled: boolean;
  locked: boolean;
  failedLoginAttempts: number;
  lockTime?: Timestamp;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Signalement {
  id?: string;
  titre: string;
  description: string;
  category: string;
  latitude: number;
  longitude: number;
  dateSignalement?: Timestamp;
  statut: string;
  surfaceM2?: number;
  budget?: number;
  userId: string;
  entrepriseId?: string;
  syncState: string;
  derniereMaj?: Timestamp;
  photoURL?: string;
  photoBase64?: string; // Image stockée en base64 (caractères)
}

export interface Entreprise {
  id?: string;
  nom: string;
  contact?: string;
  email?: string;
}

export interface Ville {
  id?: string;
  nom: string;
  latitude: number;
  longitude: number;
  rayonKm?: number;
  dateImport?: Timestamp;
}

export interface Rue {
  id?: string;
  nom: string;
  typeRue?: string;
  latitudeDebut: number;
  longitudeDebut: number;
  latitudeFin: number;
  longitudeFin: number;
  villeId: string;
}

export interface PieceJointe {
  id?: string;
  signalementId: string;
  typeFichier: string;
  chemin: string;
  dateAjout?: Timestamp;
}

export interface HistoriqueStatut {
  id?: string;
  signalementId: string;
  ancienStatut?: string;
  nouveauStatut: string;
  dateChangement?: Timestamp;
  managerId: string;
}

// ==================== USERS ====================

export const createUser = async (userData: Omit<User, 'id'>) => {
  try {
    const usersRef = collection(db, 'users');
    const docRef = await addDoc(usersRef, {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Erreur création utilisateur:', error);
    throw error;
  }
};

export const getUserById = async (userId: string): Promise<User | null> => {
  try {
    const docRef = doc(db, 'users', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as User;
    }
    return null;
  } catch (error) {
    console.error('Erreur récupération utilisateur:', error);
    throw error;
  }
};

export const updateUser = async (userId: string, userData: Partial<User>) => {
  try {
    const docRef = doc(db, 'users', userId);
    await updateDoc(docRef, {
      ...userData,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Erreur mise à jour utilisateur:', error);
    throw error;
  }
};

// ==================== SIGNALEMENTS ====================

export const createSignalement = async (signalementData: Omit<Signalement, 'id'>) => {
  try {
    const signalementsRef = collection(db, 'signalements');
    const docRef = await addDoc(signalementsRef, {
      ...signalementData,
      dateSignalement: serverTimestamp(),
      derniereMaj: serverTimestamp(),
      statut: signalementData.statut || 'EN_ATTENTE',
      syncState: signalementData.syncState || 'synced',
    });
    return docRef.id;
  } catch (error) {
    console.error('Erreur création signalement:', error);
    throw error;
  }
};

export const getSignalementById = async (signalementId: string): Promise<Signalement | null> => {
  try {
    const docRef = doc(db, 'signalements', signalementId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Signalement;
    }
    return null;
  } catch (error) {
    console.error('Erreur récupération signalement:', error);
    throw error;
  }
};

export const getAllSignalements = async (): Promise<Signalement[]> => {
  try {
    const signalementsRef = collection(db, 'signalements');
    const q = query(signalementsRef, orderBy('dateSignalement', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Signalement[];
  } catch (error) {
    console.error('Erreur récupération signalements:', error);
    throw error;
  }
};

export const getSignalementsByUser = async (userId: string): Promise<Signalement[]> => {
  try {
    const signalementsRef = collection(db, 'signalements');
    const q = query(
      signalementsRef,
      where('userId', '==', userId),
      orderBy('dateSignalement', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Signalement[];
  } catch (error) {
    console.error('Erreur récupération signalements utilisateur:', error);
    throw error;
  }
};

export const updateSignalement = async (signalementId: string, signalementData: Partial<Signalement>) => {
  try {
    const docRef = doc(db, 'signalements', signalementId);
    await updateDoc(docRef, {
      ...signalementData,
      derniereMaj: serverTimestamp(),
    });
  } catch (error) {
    console.error('Erreur mise à jour signalement:', error);
    throw error;
  }
};

export const deleteSignalement = async (signalementId: string) => {
  try {
    const docRef = doc(db, 'signalements', signalementId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Erreur suppression signalement:', error);
    throw error;
  }
};

// ==================== UPLOAD PHOTO ====================

/**
 * Convertit un Blob en chaîne base64
 */
export const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      // Résultat contient "data:image/jpeg;base64,XXXX"
      resolve(reader.result as string);
    };
    reader.readAsDataURL(blob);
  });
};

/**
 * Upload une photo en la convertissant en base64 et la stockant dans Firestore
 * @param file - Le blob de l'image
 * @param signalementId - L'ID du signalement
 * @returns L'ID du signalement (la photo est stockée dans le document)
 */
export const uploadPhoto = async (file: Blob, signalementId: string): Promise<string> => {
  try {
    // Convertir le blob en base64
    const base64Data = await blobToBase64(file);
    console.log('🖼️ Photo convertie en base64, taille:', base64Data.length, 'caractères');
    
    // Stocker le base64 directement dans le document Firestore
    const docRef = doc(db, 'signalements', signalementId);
    await updateDoc(docRef, {
      photoBase64: base64Data,
      derniereMaj: serverTimestamp(),
    });
    
    // Retourner le base64 comme "URL" pour l'affichage immédiat
    return base64Data;
  } catch (error) {
    console.error('Erreur upload photo (base64):', error);
    throw error;
  }
};

// ==================== ENTREPRISES ====================

export const getAllEntreprises = async (): Promise<Entreprise[]> => {
  try {
    const entreprisesRef = collection(db, 'entreprises');
    const querySnapshot = await getDocs(entreprisesRef);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Entreprise[];
  } catch (error) {
    console.error('Erreur récupération entreprises:', error);
    throw error;
  }
};

// ==================== VILLES ====================

export const getAllVilles = async (): Promise<Ville[]> => {
  try {
    const villesRef = collection(db, 'villes');
    const querySnapshot = await getDocs(villesRef);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Ville[];
  } catch (error) {
    console.error('Erreur récupération villes:', error);
    throw error;
  }
};

// ==================== RUES ====================

export const getRuesByVille = async (villeId: string): Promise<Rue[]> => {
  try {
    const ruesRef = collection(db, 'rues');
    const q = query(ruesRef, where('villeId', '==', villeId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Rue[];
  } catch (error) {
    console.error('Erreur récupération rues:', error);
    throw error;
  }
};

// ==================== PIECES JOINTES ====================

export const createPieceJointe = async (pieceData: Omit<PieceJointe, 'id'>) => {
  try {
    const piecesRef = collection(db, 'piecesJointes');
    const docRef = await addDoc(piecesRef, {
      ...pieceData,
      dateAjout: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Erreur création pièce jointe:', error);
    throw error;
  }
};

export const getPiecesJointesBySignalement = async (signalementId: string): Promise<PieceJointe[]> => {
  try {
    const piecesRef = collection(db, 'piecesJointes');
    const q = query(piecesRef, where('signalementId', '==', signalementId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as PieceJointe[];
  } catch (error) {
    console.error('Erreur récupération pièces jointes:', error);
    throw error;
  }
};

// ==================== HISTORIQUE STATUTS ====================

export const createHistoriqueStatut = async (historiqueData: Omit<HistoriqueStatut, 'id'>) => {
  try {
    const historiqueRef = collection(db, 'historiqueStatuts');
    const docRef = await addDoc(historiqueRef, {
      ...historiqueData,
      dateChangement: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Erreur création historique statut:', error);
    throw error;
  }
};

export const getHistoriqueBySignalement = async (signalementId: string): Promise<HistoriqueStatut[]> => {
  try {
    const historiqueRef = collection(db, 'historiqueStatuts');
    const q = query(
      historiqueRef,
      where('signalementId', '==', signalementId),
      orderBy('dateChangement', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as HistoriqueStatut[];
  } catch (error) {
    console.error('Erreur récupération historique:', error);
    throw error;
  }
};
