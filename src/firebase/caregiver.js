import { 
  collection, 
  addDoc, 
  updateDoc, 
  doc, 
  query, 
  where, 
  getDocs,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './config';

export async function linkCaregiver(patientUID, patientName, caregiverEmail) {
  // First, check if link already exists
  const q = query(
    collection(db, 'caregiverLinks'),
    where('patientUID', '==', patientUID),
    where('caregiverEmail', '==', caregiverEmail)
  );
  const snap = await getDocs(q);
  if (!snap.empty) return snap.docs[0].id;

  return addDoc(collection(db, 'caregiverLinks'), {
    patientUID,
    patientName,
    caregiverEmail,
    status: 'pending',
    createdAt: serverTimestamp()
  });
}

export async function removeCaregiver(patientUID) {
  const q = query(collection(db, 'caregiverLinks'), where('patientUID', '==', patientUID));
  const snap = await getDocs(q);
  const promises = snap.docs.map(d => updateDoc(doc(db, 'caregiverLinks', d.id), { status: 'removed' }));
  
  await Promise.all(promises);
  return updateDoc(doc(db, 'users', patientUID), { caregiverEmail: null, caregiverUID: null });
}

export async function sendCaregiverAlert(patientUID, medicationName, scheduledTime) {
  const q = query(
    collection(db, 'caregiverLinks'), 
    where('patientUID', '==', patientUID),
    where('status', '==', 'accepted')
  );
  const snap = await getDocs(q);
  
  const promises = snap.docs.map(d => {
    const data = d.data();
    if (data.caregiverUID) {
      return addDoc(collection(db, 'notifications'), {
        userId: data.caregiverUID,
        type: 'caregiver_alert',
        title: 'Missed Medication Alert',
        body: `${data.patientName} missed their dose of ${medicationName} scheduled for ${scheduledTime}.`,
        patientUID,
        isRead: false,
        createdAt: serverTimestamp()
      });
    }
    return Promise.resolve();
  });

  return Promise.all(promises);
}
