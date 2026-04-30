<template>
  <AppLayout>
    <TopBar title="Admin Panel" :showBack="true" />

    <div div v-if="authStore.isAdmin" class="admin-view container animate-fade-in">
      <div class="stats-grid">
        <div class="stat-box">
          <span class="s-val">{{ stats.totalUsers }}</span>
          <span class="s-lbl">Users</span>
        </div>
        <div class="stat-box">
          <span class="s-val">{{ stats.totalMeds }}</span>
          <span class="s-lbl">Meds</span>
        </div>
      </div>

      <h3 class="section-title">Manage Users</h3>
      <div v-if="loading" class="loading">Loading user list...</div>
      <div v-else class="users-list">
        <div v-for="u in users" :key="u.id" class="user-row">
          <div class="u-info">
            <span class="u-initials">{{ u.name[0] }}</span>
            <div class="u-meta">
              <span class="u-name">{{ u.name }}</span>
              <span class="u-email">{{ u.email }}</span>
            </div>
          </div>
          <span class="u-role" :class="u.role">{{ u.role }}</span>
        </div>
      </div>

      <h3 class="section-title">System Activity</h3>
      <div class="activity-feed">
        <div v-for="a in activity" :key="a.id" class="feed-item">
          <span class="material-icons" :class="a.status">
            {{ a.status === 'taken' ? 'check_circle' : 'cancel' }}
          </span>
          <div class="feed-text">
            <strong>{{ a.medicationName }}</strong> 
            {{ a.status === 'taken' ? 'confirmed' : 'missed' }} 
            by a patient.
          </div>
        </div>
      </div>
    </div>
    <div v-else class="restricted-access">
      <p>Access Denied. Admin privileges required.</p>
    </div>
  </AppLayout>
</template>

<script>
import AppLayout from '@/components/layout/AppLayout.vue';
import TopBar from '@/components/layout/TopBar.vue';
import { useAuthStore } from '@/stores/auth';
import { getSystemStats, getAllUsers, getRecentActivity } from '@/firebase/admin';

export default {
  name: 'AdminView',
  components: { AppLayout, TopBar },
  data() {
    return {
      stats: { totalUsers: 0, totalMeds: 0 },
      users: [],
      activity: [],
      loading: true
    }
  },
  setup() {
    return { authStore: useAuthStore() };
  },
  async mounted() {
    if (!this.authStore.isAdmin) {
      setTimeout(() => this.$router.push('/dashboard'), 2000);
      return;
    }

    try {
      this.stats = await getSystemStats();
      this.users = await getAllUsers();
      this.activity = await getRecentActivity();
    } finally {
      this.loading = false;
    }
  }
}
</script>

<style scoped>
.admin-view { padding-top: var(--space-md); padding-bottom: var(--space-xl); }
.stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md); margin-bottom: var(--space-lg); }
.stat-box { background: var(--primary); color: white; padding: var(--space-md); border-radius: var(--radius); text-align: center; }
.s-val { display: block; font-size: var(--text-2xl); font-weight: 800; }
.s-lbl { font-size: 10px; text-transform: uppercase; font-weight: 700; opacity: 0.8; }

.section-title { font-size: var(--text-base); font-weight: 800; margin: var(--space-lg) 0 var(--space-sm); color: var(--primary); }

.user-row { display: flex; align-items: center; justify-content: space-between; padding: 12px; background: white; border-radius: var(--radius); margin-bottom: 8px; border: 1px solid var(--border); }
.u-info { display: flex; align-items: center; gap: 12px; }
.u-initials { width: 36px; height: 36px; background: var(--primary-bg); color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px; }
.u-meta { display: flex; flex-direction: column; }
.u-name { font-weight: 700; font-size: var(--text-sm); }
.u-email { font-size: 11px; color: var(--text-muted); }
.u-role { font-size: 9px; padding: 2px 8px; border-radius: 100px; font-weight: 800; text-transform: uppercase; }
.u-role.admin { background: var(--warning-bg); color: var(--warning); }
.u-role.patient { background: var(--info-bg); color: var(--info); }

.activity-feed { background: white; border-radius: var(--radius); border: 1px solid var(--border); overflow: hidden; }
.feed-item { display: flex; align-items: center; gap: 12px; padding: 12px; border-bottom: 1px solid var(--border); }
.feed-item:last-child { border-bottom: none; }
.feed-item .material-icons { font-size: 20px; }
.feed-item .taken { color: var(--success); }
.feed-item .missed { color: var(--danger); }
.feed-text { font-size: var(--text-sm); line-height: 1.4; color: var(--text-secondary); }

.restricted-access { text-align: center; padding: var(--space-xl); color: var(--danger); font-weight: 700; }
</style>
