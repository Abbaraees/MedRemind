import { 
  collection, 
  addDoc, 
  updateDoc, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './config';
import { handleFirestoreError, OperationType } from '@/utils/firebaseErrors';

export async function addMedication(userId, medData) {
  try {
    return await addDoc(collection(db, 'medications'), {
      ...medData,
      userId,
      isActive: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'medications');
  }
}

export async function updateMedication(medId, updates) {
  try {
    const medRef = doc(db, 'medications', medId);
    return await updateDoc(medRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `medications/${medId}`);
  }
}

export async function deleteMedication(medId) {
  try {
    return await updateDoc(doc(db, 'medications', medId), {
      isActive: false,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `medications/${medId}`);
  }
}

export async function getMedication(medId) {
  try {
    const snap = await getDoc(doc(db, 'medications', medId));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `medications/${medId}`);
  }
}

export async function getUserMedications(userId) {
  const path = 'medications';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', userId),
      where('isActive', '==', true),
      orderBy('createdAt', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
