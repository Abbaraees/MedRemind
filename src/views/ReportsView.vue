<template>
  <AppLayout>
    <TopBar title="Progress Reports" />

    <div class="reports-view container">
      <div class="period-selector">
        <button 
          v-for="p in periods" 
          :key="p.id" 
          class="period-btn" 
          :class="{ active: activePeriod === p.id }"
          @click="changePeriod(p.id)"
        >
          {{ p.label }}
        </button>
      </div>

      <AppCard class="compliance-card">
        <div class="rate-circle">
          <span class="rate-val">{{ complianceRate }}%</span>
          <span class="rate-lbl">Total Compliance</span>
        </div>
        <div class="rate-footer" :style="{ background: rating.color + '20', color: rating.color }">
          {{ rating.label }}
        </div>
      </AppCard>

      <section class="chart-section">
        <h3 class="section-title">Weekly Adherence</h3>
        <AppCard>
          <AdherenceBarChart :labels="chartLabels" :data="chartData" />
        </AppCard>
      </section>

      <section class="breakdown-section">
        <h3 class="section-title">Medication Breakdown</h3>
        <AppCard>
          <MedicationBreakdown :stats="medBreakdown" />
        </AppCard>
      </section>

      <AppButton block variant="outline" icon="download" @click="exportReport" style="margin-top: var(--space-xl)">
        Export Detailed Report (TXT)
      </AppButton>
    </div>

    <BottomNav activeTab="reports" />
  </AppLayout>
</template>

<script>
import AppLayout from '@/components/layout/AppLayout.vue';
import TopBar from '@/components/layout/TopBar.vue';
import BottomNav from '@/components/layout/BottomNav.vue';
import AppCard from '@/components/ui/AppCard.vue';
import AppButton from '@/components/ui/AppButton.vue';
import AdherenceBarChart from '@/components/reports/AdherenceBarChart.vue';
import MedicationBreakdown from '@/components/reports/MedicationBreakdown.vue';

import { useAuthStore } from '@/stores/auth';
import { getLogsForPeriod } from '@/firebase/adherence';
import { useAdherence } from '@/composables/useAdherence';

export default {
  name: 'ReportsView',
  components: { AppLayout, TopBar, BottomNav, AppCard, AppButton, AdherenceBarChart, MedicationBreakdown },
  data() {
    return {
      activePeriod: 'week',
      periods: [
        { id: 'week', label: 'Last 7 Days' },
        { id: 'month', label: 'Last 30 Days' }
      ],
      logs: [],
      complianceRate: 0,
      chartLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      chartData: [0, 0, 0, 0, 0, 0, 0],
      medBreakdown: []
    }
  },
  setup() {
    return { 
      authStore: useAuthStore(),
      adherence: useAdherence()
    };
  },
  computed: {
    rating() {
      const rate = this.complianceRate;
      if (rate >= 90) return { label: 'Excellent 🌟', color: '#27AE60' };
      if (rate >= 75) return { label: 'Good 👍', color: '#2E75B6' };
      if (rate >= 50) return { label: 'Fair ⚠️', color: '#E67E22' };
      return { label: 'Needs Improvement ❌', color: '#E74C3C' };
    }
  },
  mounted() {
    this.changePeriod('week');
  },
  methods: {
    async changePeriod(periodId) {
      this.activePeriod = periodId;
      const days = periodId === 'week' ? 7 : 30;
      const start = new Date();
      start.setDate(start.getDate() - days);
      const end = new Date();
      
      const logs = await getLogsForPeriod(this.authStore.user.uid, start, end);
      this.logs = logs;
      this.complianceRate = this.adherence.calculateComplianceRate(logs);
      this.processChartData(logs, days);
      this.processBreakdown(logs);
    },
    processChartData(logs, days) {
      // Group by day and calc rate
      const groups = this.adherence.groupLogsByDate(logs);
      const labels = [];
      const data = [];
      
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dStr = d.toISOString().split('T')[0];
        labels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
        data.push(this.adherence.calculateComplianceRate(groups[dStr] || []));
      }
      this.chartLabels = labels;
      this.chartData = data;
    },
    processBreakdown(logs) {
      const map = {};
      logs.forEach(l => {
        if (!map[l.medicationId]) {
          map[l.medicationId] = { id: l.medicationId, name: l.medicationName, color: l.color, taken: 0, missed: 0, total: 0 };
        }
        map[l.medicationId].total++;
        if (l.status === 'taken') map[l.medicationId].taken++;
        else if (l.status === 'missed') map[l.medicationId].missed++;
      });
      
      this.medBreakdown = Object.values(map).map(m => ({
        ...m,
        rate: Math.round((m.taken / m.total) * 100)
      })).sort((a,b) => a.rate - b.rate);
    },
    exportReport() {
      let content = `MedRemind Adherence Report\n`;
      content += `Patient: ${this.authStore.profile.name}\n`;
      content += `Date: ${new Date().toLocaleDateString()}\n`;
      content += `--------------------------------\n\n`;
      content += `Overall Compliance: ${this.complianceRate}%\n`;
      content += `Rating: ${this.rating.label}\n\n`;
      content += `Medication Status:\n`;
      this.medBreakdown.forEach(m => {
        content += `- ${m.name}: ${m.rate}% (${m.taken} taken, ${m.missed} missed)\n`;
      });
      
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `MedRemind_Report_${new Date().toISOString().split('T')[0]}.txt`;
      a.click();
    }
  }
}
</script>

<style scoped>
.reports-view { padding-top: var(--space-md); padding-bottom: var(--space-xl); }

.period-selector { display: flex; background: white; border-radius: 100px; padding: 4px; margin-bottom: var(--space-lg); border: 1px solid var(--border); }
.period-btn { flex: 1; padding: 8px; border-radius: 100px; font-size: var(--text-xs); font-weight: 700; color: var(--text-muted); }
.period-btn.active { background: var(--primary); color: white; }

.compliance-card { text-align: center; overflow: hidden; padding: 0; }
.rate-circle { padding: var(--space-xl) var(--space-md); display: flex; flex-direction: column; }
.rate-val { font-size: var(--text-3xl); font-weight: 800; color: var(--primary); line-height: 1; }
.rate-lbl { font-size: var(--text-sm); font-weight: 600; color: var(--text-secondary); margin-top: 4px; }
.rate-footer { padding: 12px; font-weight: 700; font-size: var(--text-sm); }

.section-title { font-size: var(--text-base); font-weight: 800; color: var(--primary); margin: var(--space-lg) 0 var(--space-sm); }
</style>
