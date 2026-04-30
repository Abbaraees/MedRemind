<template>
  <div class="med-card animate-slide-up" :style="{ '--med-color': log.color }">
    <div class="med-info">
      <div class="med-time">{{ formattedTime }}</div>
      <div class="med-details">
        <h3 class="med-name">{{ log.medicationName }}</h3>
        <p class="med-dosage">{{ log.dosage }} {{ log.unit }}</p>
      </div>
    </div>
    
    <div class="med-status">
      <template v-if="log.status === 'pending'">
        <div class="actions">
          <button class="action-btn skip" @click="$emit('skip', log.id)">Skip</button>
          <button class="action-btn take" @click="$emit('take', log.id)">Take</button>
        </div>
      </template>
      <template v-else>
        <StatusPill :status="log.status" />
      </template>
    </div>
  </div>
</template>

<script>
import { formatTime } from '@/utils/dateTime';
import StatusPill from '@/components/ui/StatusPill.vue';

export default {
  name: 'MedicationCard',
  components: { StatusPill },
  props: {
    log: { type: Object, required: true }
  },
  emits: ['take', 'skip'],
  computed: {
    formattedTime() {
      return formatTime(this.log.scheduledTime.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    }
  }
}
</script>

<style scoped>
.med-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md);
  background: white;
  border-radius: var(--radius);
  margin-bottom: var(--space-md);
  border-left: 5px solid var(--med-color);
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
}

.med-card:active {
  transform: scale(0.98);
}

.med-info {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.med-time {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--text-secondary);
  background: var(--bg-app);
  padding: 4px 8px;
  border-radius: var(--radius-sm);
}

.med-name {
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.med-dosage {
  font-size: var(--text-xs);
  color: var(--text-muted);
  margin: 0;
}

.actions {
  display: flex;
  gap: var(--space-sm);
}

.action-btn {
  padding: 6px 14px;
  border-radius: 100px;
  font-size: var(--text-xs);
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
}

.action-btn.take {
  background: var(--success);
  color: white;
}

.action-btn.skip {
  background: var(--primary-bg);
  color: var(--primary);
}
</style>
