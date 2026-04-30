<template>
  <AppLayout>
    <TopBar title="Medication Details" :showBack="true" />

    <div v-if="medication" class="detail-view container animate-fade-in">
      <div class="header-card" :style="{ background: medication.color }">
        <span class="material-icons pill-icon">medication</span>
        <h1 class="med-name">{{ medication.name }}</h1>
        <p class="med-dosage">{{ medication.dosage }} {{ medication.unit }}</p>
      </div>

      <div class="stats-row">
        <div class="stat-card">
          <span class="stat-label">Frequency</span>
          <span class="stat-value">{{ formatFrequency(medication.frequency) }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Schedule</span>
          <span class="stat-value">{{ medication.reminderTimes.length }} doses/day</span>
        </div>
      </div>

      <AppCard>
        <template #header><h4 class="card-title">Reminder Times</h4></template>
        <div class="times-list">
          <div v-for="time in medication.reminderTimes" :key="time" class="time-row">
            <span class="material-icons">notifications</span>
            <span class="time-text">{{ formatTime(time) }}</span>
          </div>
        </div>
      </AppCard>

      <AppCard v-if="medication.notes">
        <template #header><h4 class="card-title">Notes</h4></template>
        <p class="notes-text">{{ medication.notes }}</p>
      </AppCard>

      <AppCard>
        <template #header><h4 class="card-title">Duration</h4></template>
        <div class="duration-info">
          <div class="duration-item">
            <span class="d-label">Started:</span>
            <span class="d-val">{{ formatDate(medication.startDate) }}</span>
          </div>
          <div v-if="medication.endDate" class="duration-item">
            <span class="d-label">Ends:</span>
            <span class="d-val">{{ formatDate(medication.endDate) }}</span>
          </div>
        </div>
      </AppCard>

      <div class="actions">
        <AppButton block variant="primary" @click="$router.push(`/edit-medication/${medication.id}`)">Edit Medication</AppButton>
      </div>
    </div>
  </AppLayout>
</template>

<script>
import AppLayout from '@/components/layout/AppLayout.vue';
import TopBar from '@/components/layout/TopBar.vue';
import AppCard from '@/components/ui/AppCard.vue';
import AppButton from '@/components/ui/AppButton.vue';

import { getMedication } from '@/firebase/medications';
import { formatTime, formatDate } from '@/utils/dateTime';
import { useUIStore } from '@/stores/ui';

export default {
  name: 'MedicationDetailView',
  components: { AppLayout, TopBar, AppCard, AppButton },
  data() {
    return {
      medication: null
    }
  },
  setup() {
    return { uiStore: useUIStore() };
  },
  async mounted() {
    const id = this.$route.params.id;
    this.uiStore.showLoading('Loading details...');
    try {
      this.medication = await getMedication(id);
    } finally {
      this.uiStore.hideLoading();
    }
  },
  methods: {
    formatTime,
    formatDate,
    formatFrequency(freq) {
      return freq.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
  }
}
</script>

<style scoped>
.header-card {
  padding: var(--space-xl) var(--space-md);
  margin-top: var(--space-md);
  border-radius: var(--radius-lg);
  color: white;
  text-align: center;
  margin-bottom: var(--space-lg);
}

.pill-icon { font-size: 64px; opacity: 0.8; margin-bottom: var(--space-sm); }
.med-name { font-size: var(--text-2xl); font-weight: 800; margin-bottom: 4px; }
.med-dosage { font-size: var(--text-base); font-weight: 500; opacity: 0.9; }

.stats-row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md); margin-bottom: var(--space-lg); }
.stat-card { background: white; padding: var(--space-md); border-radius: var(--radius); border: 1px solid var(--border); }
.stat-label { display: block; font-size: 10px; text-transform: uppercase; color: var(--text-muted); font-weight: 700; margin-bottom: 4px; }
.stat-value { font-size: var(--text-sm); font-weight: 700; color: var(--primary); }

.card-title { font-size: var(--text-sm); color: var(--text-secondary); font-weight: 700; }
.times-list { display: flex; flex-direction: column; gap: 8px; }
.time-row { display: flex; align-items: center; gap: 12px; color: var(--text-primary); }
.time-row .material-icons { font-size: 18px; color: var(--primary-light); }
.time-text { font-weight: 600; }

.notes-text { color: var(--text-secondary); font-size: var(--text-sm); line-height: 1.6; }

.duration-info { display: flex; flex-direction: column; gap: 8px; }
.duration-item { display: flex; justify-content: space-between; font-size: var(--text-sm); }
.d-label { color: var(--text-muted); }
.d-val { font-weight: 600; color: var(--text-primary); }

.actions { margin-top: var(--space-xl); margin-bottom: var(--space-xl); }
</style>
