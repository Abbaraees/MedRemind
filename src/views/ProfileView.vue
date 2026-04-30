<template>
  <AppLayout>
    <TopBar title="Settings" :showBack="true" />

    <div v-if="profile" class="profile-view container animate-fade-in">
      <div class="user-header">
        <div class="avatar-lg">{{ authStore.initials }}</div>
        <h2>{{ profile.name }}</h2>
        <p>{{ profile.email }}</p>
      </div>

      <section class="settings-section">
        <h3 class="section-title">Personal Information</h3>
        <AppCard>
          <AppInput v-model="profile.name" label="Full Name" />
          <AppInput v-model="profile.phone" label="Phone Number" />
          <AppButton size="sm" @click="handleUpdateProfile" :loading="updating">Save Changes</AppButton>
        </AppCard>
      </section>

      <section class="settings-section">
        <h3 class="section-title">Caregiver</h3>
        <AppCard>
          <div v-if="profile.caregiverEmail" class="linked-caregiver">
            <div class="caregiver-info">
              <span class="material-icons">person</span>
              <div>
                <p class="c-email">{{ profile.caregiverEmail }}</p>
                <span class="c-status">Linked ✓</span>
              </div>
            </div>
            <button class="remove-btn" @click="handleRemoveCaregiver">Remove</button>
          </div>
          <template v-else>
            <p class="settings-desc">Link a caregiver to notify them if you miss a dose.</p>
            <form @submit.prevent="handleLinkCaregiver" class="inline-form">
              <AppInput v-model="caregiverEmail" placeholder="Caregiver Email" />
              <AppButton type="submit" size="md">Link</AppButton>
            </form>
          </template>
        </AppCard>
      </section>

      <section class="settings-section">
        <h3 class="section-title">Notifications</h3>
        <AppCard>
          <div class="setting-row">
            <div class="s-labels">
              <span class="s-title">Daily Reminders</span>
              <span class="s-desc">Receive push notifications for doses</span>
            </div>
            <input type="checkbox" v-model="profile.notificationsEnabled" @change="handlePrefChange">
          </div>
          <div class="divider"></div>
          <div class="setting-row">
            <div class="s-labels">
              <span class="s-title">Sound</span>
              <span class="s-desc">Play sound with notifications</span>
            </div>
            <input type="checkbox" v-model="profile.soundEnabled" @change="handlePrefChange">
          </div>
        </AppCard>
      </section>

      <div class="account-actions">
        <button class="logout-btn" @click="handleLogout">
          <span class="material-icons">logout</span>
          Sign Out
        </button>
      </div>
    </div>

    <BottomNav activeTab="profile" />
  </AppLayout>
</template>

<script>
import AppLayout from '@/components/layout/AppLayout.vue';
import TopBar from '@/components/layout/TopBar.vue';
import BottomNav from '@/components/layout/BottomNav.vue';
import AppCard from '@/components/ui/AppCard.vue';
import AppInput from '@/components/ui/AppInput.vue';
import AppButton from '@/components/ui/AppButton.vue';

import { useAuthStore } from '@/stores/auth';
import { useUIStore } from '@/stores/ui';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { logoutUser } from '@/firebase/auth';
import { linkCaregiver, removeCaregiver } from '@/firebase/caregiver';

export default {
  name: 'ProfileView',
  components: { AppLayout, TopBar, BottomNav, AppCard, AppInput, AppButton },
  data() {
    return {
      profile: null,
      updating: false,
      caregiverEmail: ''
    }
  },
  setup() {
    return { authStore: useAuthStore(), uiStore: useUIStore() };
  },
  watch: {
    'authStore.profile': {
      handler(newVal) { if (newVal) this.profile = { ...newVal }; },
      immediate: true
    }
  },
  methods: {
    async handleUpdateProfile() {
      this.updating = true;
      try {
        await updateDoc(doc(db, 'users', this.authStore.user.uid), {
          name: this.profile.name,
          phone: this.profile.phone
        });
        this.uiStore.showToast('Profile updated!', 'success');
      } finally {
        this.updating = false;
      }
    },
    async handlePrefChange() {
      await updateDoc(doc(db, 'users', this.authStore.user.uid), {
        notificationsEnabled: this.profile.notificationsEnabled,
        soundEnabled: this.profile.soundEnabled
      });
    },
    async handleLinkCaregiver() {
      if (!this.caregiverEmail) return;
      this.uiStore.showLoading('Linking...');
      try {
        await linkCaregiver(this.authStore.user.uid, this.profile.name, this.caregiverEmail);
        await updateDoc(doc(db, 'users', this.authStore.user.uid), { caregiverEmail: this.caregiverEmail });
        this.uiStore.showToast('Caregiver linked!', 'success');
        this.caregiverEmail = '';
      } finally {
        this.uiStore.hideLoading();
      }
    },
    handleRemoveCaregiver() {
      this.uiStore.showModal({
        title: 'Remove Caregiver?',
        message: 'They will no longer receive alerts when you miss a dose.',
        confirmText: 'Remove',
        dangerous: true,
        onConfirm: async () => {
          await removeCaregiver(this.authStore.user.uid);
          this.uiStore.showToast('Caregiver removed.', 'info');
        }
      });
    },
    handleLogout() {
      this.uiStore.showModal({
        title: 'Sign Out',
        message: 'Are you sure you want to sign out?',
        confirmText: 'Sign Out',
        onConfirm: async () => {
          await logoutUser();
          this.$router.push('/');
        }
      });
    }
  }
}
</script>

<style scoped>
.profile-view { padding-top: var(--space-lg); padding-bottom: calc(var(--bottom-nav-h) + 40px); }

.user-header { text-align: center; margin-bottom: var(--space-xl); }
.avatar-lg { width: 80px; height: 80px; background: var(--primary); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: 800; margin: 0 auto var(--space-md); border: 4px solid white; box-shadow: var(--shadow); }
.user-header h2 { font-size: var(--text-xl); font-weight: 800; color: var(--primary); margin-bottom: 2px; }
.user-header p { color: var(--text-muted); font-size: var(--text-sm); }

.section-title { font-size: var(--text-sm); font-weight: 800; color: var(--text-muted); text-transform: uppercase; margin: var(--space-lg) 0 var(--space-sm); }

.linked-caregiver { display: flex; justify-content: space-between; align-items: center; }
.caregiver-info { display: flex; align-items: center; gap: 12px; }
.caregiver-info .material-icons { color: var(--primary-light); }
.c-email { font-weight: 700; color: var(--primary); font-size: var(--text-sm); }
.c-status { font-size: 10px; color: var(--success); font-weight: 800; text-transform: uppercase; }
.remove-btn { font-size: var(--text-xs); color: var(--danger); font-weight: 700; }

.settings-desc { font-size: var(--text-xs); color: var(--text-muted); margin-bottom: var(--space-md); }
.inline-form { display: flex; gap: var(--space-sm); align-items: flex-start; }

.setting-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; }
.s-labels { display: flex; flex-direction: column; }
.s-title { font-weight: 600; color: var(--text-primary); }
.s-desc { font-size: 11px; color: var(--text-muted); }
.divider { height: 1px; background: var(--border); }

.account-actions { margin-top: var(--space-xl); text-align: center; }
.logout-btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 52px; color: var(--danger); font-weight: 700; background: var(--danger-bg); border-radius: var(--radius); }
</style>
