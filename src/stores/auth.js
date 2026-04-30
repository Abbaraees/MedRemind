import { defineStore } from 'pinia';
import { auth, db } from '@/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    profile: null,
    loading: true,
    unsubscribeProfile: null
  }),
  getters: {
    isAuthenticated: (state) => !!state.user,
    isAdmin: (state) => state.profile?.role === 'admin',
    displayName: (state) => state.profile?.name || state.user?.email || 'User',
    initials: (state) => {
      const name = state.profile?.name || '';
      return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
    }
  },
  actions: {
    init() {
      return new Promise(resolve => {
        onAuthStateChanged(auth, async (firebaseUser) => {
          if (firebaseUser) {
            this.user = firebaseUser;
            this.listenToProfile(firebaseUser.uid);
          } else {
            this.user = null;
            this.profile = null;
            if (this.unsubscribeProfile) this.unsubscribeProfile();
          }
          this.loading = false;
          resolve(firebaseUser);
        });
      });
    },
    listenToProfile(uid) {
      if (this.unsubscribeProfile) this.unsubscribeProfile();
      this.unsubscribeProfile = onSnapshot(doc(db, 'users', uid), (snap) => {
        if (snap.exists()) {
          this.profile = { id: snap.id, ...snap.data() };
        }
      });
    }
  }
});
