<template>
  <AppLayout>
    <TopBar title="MedRemind" :showNotifBell="true" :showAvatar="true" :initials="authStore.initials" />

    <div class="dashboard container">
      <div class="header animate-fade-in">
        <p class="greeting">Good morning, {{ firstName }} 👋</p>
        <p class="date-label">{{ todayFormatted }}</p>
      </div>

      <AdherenceRing 
        :percentage="adherenceStore.todayRate" 
        :taken="adherenceStore.todayTaken" 
        :total="adherenceStore.todayTotal" 
      />

      <section class="schedule-section">
        <div class="section-header">
          <h2>Today's Schedule</h2>
          <span class="count">{{ adherenceStore.todayTotal }} doses</span>
        </div>

        <div v-if="loading" class="loading-state">
          <div v-for="i in 3" :key="i" class="skeleton-card shimmer"></div>
        </div>

        <div v-else-if="adherenceStore.todayTotal === 0" class="empty-state animate-fade-in">
          <span class="material-icons">medication</span>
          <p>You have no medications scheduled for today.</p>
          <AppButton size="sm" variant="ghost" @click="$router.push('/add-medication')">Add Medication</AppButton>
        </div>

        <div v-else class="med-list">
          <MedicationCard 
            v-for="log in adherenceStore.todayLogs" 
            :key="log.id" 
            :log="log"
            @take="handleTake"
            @skip="handleSkip"
          />
        </div>
      </section>

      <QuickActions @request-notif="handleNotifRequest" />
    </div>

    <BottomNav activeTab="home" />
  </AppLayout>
</template>

<script>
import AppLayout from '@/components/layout/AppLayout.vue';
import TopBar from '@/components/layout/TopBar.vue';
import BottomNav from '@/components/layout/BottomNav.vue';
import AdherenceRing from '@/components/dashboard/AdherenceRing.vue';
import MedicationCard from '@/components/dashboard/MedicationCard.vue';
import QuickActions from '@/components/dashboard/QuickActions.vue';
import AppButton from '@/components/ui/AppButton.vue';

import { useAuthStore } from '@/stores/auth';
import { useMedicationsStore } from '@/stores/medications';
import { useAdherenceStore } from '@/stores/adherence';
import { useUIStore } from '@/stores/ui';

import { generateTodayLogs, markAsTaken, markAsMissed } from '@/firebase/adherence';
import { formatDate } from '@/utils/dateTime';
import { requestNotificationPermission } from '@/firebase/notifications';

export default {
  name: 'DashboardView',
  components: { AppLayout, TopBar, BottomNav, AdherenceRing, MedicationCard, QuickActions, AppButton },
  data() {
    return {
      loading: true
    }
  },
  setup() {
    const authStore = useAuthStore();
    const medsStore = useMedicationsStore();
    const adherenceStore = useAdherenceStore();
    const uiStore = useUIStore();
    return { authStore, medsStore, adherenceStore, uiStore };
  },
  computed: {
    firstName() {
      return this.authStore.profile?.name?.split(' ')[0] || 'User';
    },
    todayFormatted() {
      return formatDate(new Date());
    }
  },
  async mounted() {
    if (!this.authStore.user) return;
    
    try {
      // 1. Load active medications
      this.medsStore.startListening(this.authStore.user.uid);
      
      // 2. Generate/Load today's logs
      // Wait for meds to load first (reactive)
      const unwatch = this.$watch(() => this.medsStore.medications, async (newMeds) => {
        if (newMeds.length > 0) {
          await generateTodayLogs(this.authStore.user.uid, newMeds);
          this.adherenceStore.startListeningToday(this.authStore.user.uid);
          this.loading = false;
          unwatch();
        } else if (!this.medsStore.loading) {
          this.loading = false;
          unwatch();
        }
      }, { immediate: true });

    } catch (err) {
      console.error('Dashboard mount error:', err);
      this.loading = false;
    }
  },
  methods: {
    async handleTake(logId) {
      this.uiStore.showLoading('Updating...');
      try {
        await markAsTaken(logId);
        this.uiStore.showToast('Dose recorded!', 'success');
      } catch (err) {
        this.uiStore.showToast('Failed to update dose.', 'error');
      } finally {
        this.uiStore.hideLoading();
      }
    },
    handleSkip(logId) {
      this.uiStore.showModal({
        title: 'Skip Dose?',
        message: 'A caregiver alert will be sent if you skip this medication dose.',
        confirmText: 'Skip Anyway',
        dangerous: true,
        onConfirm: async () => {
          this.uiStore.showLoading('Skipping...');
          try {
            await markAsMissed(logId, true);
            this.uiStore.showToast('Dose skipped.', 'warning');
          } finally {
            this.uiStore.hideLoading();
          }
        }
      });
    },
    async handleNotifRequest() {
      const granted = await requestNotificationPermission(this.authStore.user.uid);
      if (granted) {
        this.uiStore.showToast('Smart reminders enabled!', 'success');
      } else {
        this.uiStore.showToast('Permission denied.', 'warning');
      }
    }
  }
}
</script>

<style scoped>
.dashboard { padding-top: var(--space-md); padding-bottom: var(--space-xl); }
.greeting { font-size: var(--text-base); font-weight: 500; color: var(--text-secondary); margin-bottom: 2px; }
.date-label { font-size: var(--text-xl); font-weight: 800; color: var(--primary); margin-bottom: var(--space-lg); }

.section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: var(--space-md); }
.section-header h2 { font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); }
.section-header .count { font-size: var(--text-xs); color: var(--text-muted); font-weight: 600; margin-bottom: 2px; }

.empty-state { text-align: center; padding: var(--space-xl) var(--space-md); background: white; border-radius: var(--radius); border: 2px dashed var(--border); display: flex; flex-direction: column; align-items: center; gap: var(--space-sm); color: var(--text-muted); }
.empty-state .material-icons { font-size: 48px; color: var(--primary-lighter); }

.skeleton-card { height: 80px; border-radius: var(--radius); background: #eee; margin-bottom: var(--space-md); }
</style>
