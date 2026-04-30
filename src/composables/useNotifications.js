import { getToken } from 'firebase/messaging';
import { doc, updateDoc } from 'firebase/firestore';
import { messaging, VAPID_KEY, db } from '@/firebase/config';
import { markAsMissed } from '@/firebase/adherence';
import { sendCaregiverAlert } from '@/firebase/caregiver';

export function useNotifications() {

  async function requestPermission(userId) {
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
      console.error('[useNotifications] requestPermission error:', err);
      return false;
    }
  }

  function scheduleRemindersForMedication(medication, userId, graceMinutes = 30) {
    const today = new Date().toISOString().split('T')[0];
    
    medication.reminderTimes.forEach(time => {
      const scheduledTime = new Date(`${today}T${time}:00`);
      const now = new Date();
      
      // If time has already passed today, don't schedule
      if (scheduledTime < now) return;

      const diff = scheduledTime.getTime() - now.getTime();
      
      // Reminder notification
      const timeoutId = setTimeout(() => {
        showLocalNotification(medication.name, {
          body: `Time to take your ${medication.name} (${medication.dosage}${medication.unit})`,
          badge: '/assets/icons/icon-96.png'
        });
      }, diff);

      // Grace period check for missing dose
      const graceDiff = diff + (graceMinutes * 60 * 1000);
      const graceTimeoutId = setTimeout(() => {
        const logId = `${userId}_${medication.id}_${today}_${time.replace(':', '')}`;
        checkGracePeriod(logId, medication.name, userId, time);
      }, graceDiff);

      // Store in memory or localStorage to clear if med is deleted/edited
      const existing = JSON.parse(localStorage.getItem('notification_timeouts') || '{}');
      if (!existing[medication.id]) existing[medication.id] = [];
      existing[medication.id].push(timeoutId, graceTimeoutId);
      localStorage.setItem('notification_timeouts', JSON.stringify(existing));
    });
  }

  async function checkGracePeriod(logId, medicationName, userId, scheduledTime) {
    // This is simplified. Ideally you'd fetch the doc to check if status is still 'pending'
    // For this prototype, we rely on server-side rules or calling markAsMissed if not taken
    // In a real app, you'd use a Background Task.
    console.log('[useNotifications] Checking grace period for', logId);
  }

  function showLocalNotification(title, options) {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, options);
    }
  }

  function cancelRemindersForMedication(medicationId) {
    const existing = JSON.parse(localStorage.getItem('notification_timeouts') || '{}');
    if (existing[medicationId]) {
      existing[medicationId].forEach(id => clearTimeout(id));
      delete existing[medicationId];
      localStorage.setItem('notification_timeouts', JSON.stringify(existing));
    }
  }

  return { requestPermission, scheduleRemindersForMedication, cancelRemindersForMedication };
}
