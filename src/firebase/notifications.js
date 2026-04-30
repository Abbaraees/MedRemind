import { getToken, onMessage } from 'firebase/messaging';
import { doc, updateDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { messaging, VAPID_KEY, db } from './config';

export async function requestNotificationPermission(userId) {
  if (!messaging) return false;
  
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, { vapidKey: VAPID_KEY });
      if (token) {
        await updateDoc(doc(db, 'users', userId), { fcmToken: token });
        return true;
      }
    }
    return false;
  } catch (err) {
    console.error('Notification permission error:', err);
    return false;
  }
}

export function onForegroundMessage(callback) {
  if (!messaging) return;
  return onMessage(messaging, callback);
}

export async function createInAppNotification(userId, data) {
  return addDoc(collection(db, 'notifications'), {
    userId,
    ...data,
    isRead: false,
    createdAt: serverTimestamp()
  });
}
