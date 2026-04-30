<template>
  <div class="breakdown">
    <table class="report-table">
      <thead>
        <tr>
          <th>Medication</th>
          <th>Taken</th>
          <th>Missed</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in stats" :key="item.id">
          <td>
            <div class="med-label">
              <span class="color-dot" :style="{ background: item.color }"></span>
              {{ item.name }}
            </div>
          </td>
          <td>{{ item.taken }}</td>
          <td>{{ item.missed }}</td>
          <td>
            <span class="rate-badge" :style="{ color: getRateColor(item.rate) }">
              {{ item.rate }}%
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'MedicationBreakdown',
  props: {
    stats: { type: Array, required: true }
  },
  methods: {
    getRateColor(rate) {
      if (rate >= 90) return '#27AE60';
      if (rate >= 75) return '#2E75B6';
      if (rate >= 50) return '#E67E22';
      return '#E74C3C';
    }
  }
}
</script>

<style scoped>
.report-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: var(--space-sm);
}

.report-table th {
  text-align: left;
  font-size: var(--text-xs);
  color: var(--text-muted);
  text-transform: uppercase;
  padding: 12px 8px;
  border-bottom: 1px solid var(--border);
}

.report-table td {
  padding: 14px 8px;
  font-size: var(--text-sm);
  color: var(--text-primary);
  border-bottom: 1px solid var(--border);
}

.med-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.color-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.rate-badge {
  font-weight: 700;
}
</style>
