import { defineStore } from 'pinia';
import { db } from '@/firebase/config';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';

export const useMedicationsStore = defineStore('medications', {
  state: () => ({
    medications: [],
    loading: false,
    unsubscribe: null
  }),
  getters: {
    activeMedications: (state) => state.medications.filter(m => m.isActive),
    getMedicationById: (state) => (id) => state.medications.find(m => m.id === id)
  },
  actions: {
    startListening(userId) {
      if (this.unsubscribe) this.unsubscribe();
      this.loading = true;
      const q = query(
        collection(db, 'medications'),
        where('userId', '==', userId),
        where('isActive', '==', true),
        orderBy('createdAt', 'desc')
      );
      this.unsubscribe = onSnapshot(q, (snap) => {
        this.medications = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        this.loading = false;
      }, (error) => {
        console.error('[MedicationsStore]', error);
        this.loading = false;
      });
    },
    stopListening() {
      if (this.unsubscribe) this.unsubscribe();
      this.medications = [];
    }
  }
});
