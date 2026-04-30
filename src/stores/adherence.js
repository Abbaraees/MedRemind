import { defineStore } from 'pinia';
import { db } from '@/firebase/config';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { getTodayString } from '@/utils/dateTime';

export const useAdherenceStore = defineStore('adherence', {
  state: () => ({
    todayLogs: [],
    historyLogs: [],
    unsubscribeToday: null
  }),
  getters: {
    todayTaken:  (state) => state.todayLogs.filter(l => l.status === 'taken').length,
    todayMissed: (state) => state.todayLogs.filter(l => l.status === 'missed').length,
    todayTotal:  (state) => state.todayLogs.length,
    todayRate:   (state) => {
      const total = state.todayLogs.length;
      if (total === 0) return 0;
      return Math.round((state.todayLogs.filter(l => l.status === 'taken').length / total) * 100);
    }
  },
  actions: {
    startListeningToday(userId) {
      if (this.unsubscribeToday) this.unsubscribeToday();
      const today = getTodayString();
      const q = query(
        collection(db, 'adherenceLogs'),
        where('userId', '==', userId),
        where('dateString', '==', today),
        orderBy('scheduledTime', 'asc')
      );
      this.unsubscribeToday = onSnapshot(q, (snap) => {
        this.todayLogs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      });
    },
    stopListening() {
      if (this.unsubscribeToday) this.unsubscribeToday();
      this.todayLogs = [];
    }
  }
});
