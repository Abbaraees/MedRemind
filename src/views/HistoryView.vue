<template>
  <AppLayout>
    <TopBar title="Treatment History" />

    <div class="history-view container">
      <div class="filter-bar">
        <div class="search-box">
          <span class="material-icons">event</span>
          <input type="date" v-model="filterDate" class="date-input" @change="loadLogs">
        </div>
        <div class="stats-mini">
          <div class="mini-stat">
            <span class="val">{{ stats.taken }}</span>
            <span class="lbl">Taken</span>
          </div>
          <div class="mini-stat">
            <span class="val red">{{ stats.missed }}</span>
            <span class="lbl">Missed</span>
          </div>
        </div>
      </div>

      <div v-if="loading" class="loading-state">
        <div v-for="i in 5" :key="i" class="skeleton-log shimmer"></div>
      </div>

      <div v-else-if="logs.length === 0" class="empty-history animate-fade-in">
        <span class="material-icons">event_busy</span>
        <p>No records found for this date.</p>
      </div>

      <div v-else class="logs-list">
        <div v-for="log in logs" :key="log.id" class="log-item animate-slide-up">
          <div class="log-info">
            <div class="med-color" :style="{ background: log.color }"></div>
            <div class="med-meta">
              <h4>{{ log.medicationName }}</h4>
              <p>{{ formatTime(log.scheduledTime) }} • {{ log.dosage }}{{ log.unit }}</p>
            </div>
          </div>
          <div class="log-status">
            <StatusPill :status="log.status" />
            <span v-if="log.actionTime" class="action-time">
              at {{ formatTime(log.actionTime) }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <BottomNav activeTab="history" />
  </AppLayout>
</template>

<script>
import AppLayout from '@/components/layout/AppLayout.vue';
import TopBar from '@/components/layout/TopBar.vue';
import BottomNav from '@/components/layout/BottomNav.vue';
import StatusPill from '@/components/ui/StatusPill.vue';

import { getLogsForPeriod } from '@/firebase/adherence';
import { useAuthStore } from '@/stores/auth';
import { getTodayString } from '@/utils/dateTime';

export default {
  name: 'HistoryView',
  components: { AppLayout, TopBar, BottomNav, StatusPill },
  data() {
    return {
      logs: [],
      filterDate: getTodayString(),
      loading: true,
      stats: { taken: 0, missed: 0 }
    }
  },
  setup() {
    return { authStore: useAuthStore() };
  },
  mounted() {
    this.loadLogs();
  },
  methods: {
    async loadLogs() {
      this.loading = true;
      try {
        const start = new Date(`${this.filterDate}T00:00:00`);
        const end = new Date(`${this.filterDate}T23:59:59`);
        
        const results = await getLogsForPeriod(this.authStore.user.uid, start, end);
        this.logs = results;
        
        this.stats.taken = results.filter(l => l.status === 'taken').length;
        this.stats.missed = results.filter(l => l.status === 'missed').length;
      } finally {
        this.loading = false;
      }
    },
    formatTime(ts) {
      const d = ts.toDate ? ts.toDate() : new Date(ts);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  }
}
</script>

<style scoped>
.history-view { padding-top: var(--space-md); padding-bottom: var(--space-xl); }

.filter-bar { display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); background: white; padding: 12px; border-radius: var(--radius); border: 1px solid var(--border); }
.search-box { display: flex; align-items: center; gap: 8px; color: var(--text-muted); }
.date-input { border: none; font-weight: 700; color: var(--primary); font-size: var(--text-sm); }
.stats-mini { display: flex; gap: var(--space-md); }
.mini-stat { display: flex; flex-direction: column; align-items: flex-end; }
.mini-stat .val { font-size: var(--text-base); font-weight: 800; color: var(--success); line-height: 1; }
.mini-stat .val.red { color: var(--danger); }
.mini-stat .lbl { font-size: 9px; text-transform: uppercase; color: var(--text-muted); font-weight: 600; }

.log-item { display: flex; justify-content: space-between; align-items: center; padding: 14px; background: white; border-radius: var(--radius); border: 1px solid var(--border); margin-bottom: 8px; }
.log-info { display: flex; align-items: center; gap: 12px; }
.med-color { width: 4px; height: 32px; border-radius: 4px; }
.med-meta h4 { font-size: var(--text-sm); font-weight: 700; margin: 0; }
.med-meta p { font-size: var(--text-xs); color: var(--text-muted); margin: 0; }

.log-status { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
.action-time { font-size: 10px; color: var(--text-muted); font-weight: 500; }

.empty-history { text-align: center; padding: var(--space-xl); color: var(--text-muted); opacity: 0.6; }
.empty-history .material-icons { font-size: 64px; }

.skeleton-log { height: 60px; border-radius: var(--radius); background: #eee; margin-bottom: var(--space-sm); }
</style>
