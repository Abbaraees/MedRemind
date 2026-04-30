import { 
  collection, 
  setDoc, 
  updateDoc, 
  doc, 
  query, 
  where, 
  getDocs, 
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './config';
import { getTodayString } from '@/utils/dateTime';
import { handleFirestoreError, OperationType } from '@/utils/firebaseErrors';

export async function generateTodayLogs(userId, medications) {
  const today = getTodayString();
  const promises = [];

  for (const med of medications) {
    if (!med.isActive) continue;
    
    for (const time of med.reminderTimes) {
      const logId = `${userId}_${med.id}_${today}_${time.replace(':', '')}`;
      const logRef = doc(db, 'adherenceLogs', logId);
      const scheduledDate = new Date(`${today}T${time}:00`);
      
      try {
        promises.push(setDoc(logRef, {
          userId,
          medicationId: med.id,
          medicationName: med.name,
          color: med.color || '#1A3C6E',
          dosage: med.dosage,
          unit: med.unit,
          scheduledTime: scheduledDate,
          status: 'pending',
          dateString: today,
          createdAt: serverTimestamp()
        }, { merge: true }));
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `adherenceLogs/${logId}`);
      }
    }
  }
  
  return Promise.all(promises);
}

export async function markAsTaken(logId) {
  try {
    return await updateDoc(doc(db, 'adherenceLogs', logId), {
      status: 'taken',
      actionTime: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `adherenceLogs/${logId}`);
  }
}

export async function markAsMissed(logId, triggerAlert = false) {
  try {
    return await updateDoc(doc(db, 'adherenceLogs', logId), {
      status: 'missed',
      caregiverAlerted: triggerAlert
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `adherenceLogs/${logId}`);
  }
}

export async function getLogsForPeriod(userId, startDate, endDate) {
  const path = 'adherenceLogs';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', userId),
      where('scheduledTime', '>=', startDate),
      where('scheduledTime', '<=', endDate),
      orderBy('scheduledTime', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
