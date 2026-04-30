<template>
  <div class="status-pill" :class="`status-${status}`">
    <span class="pill-icon material-icons">{{ icon }}</span>
    <span class="pill-text">{{ label }}</span>
  </div>
</template>

<script>
export default {
  name: 'StatusPill',
  props: {
    status: { type: String, required: true }
  },
  computed: {
    label() {
      const labels = {
        taken: 'Taken',
        missed: 'Missed',
        pending: 'Due',
        due_now: 'Due Now',
        upcoming: 'Upcoming'
      };
      return labels[this.status] || 'Unknown';
    },
    icon() {
      const icons = {
        taken: 'check_circle',
        missed: 'cancel',
        pending: 'schedule',
        due_now: 'notifications_active',
        upcoming: 'timer'
      };
      return icons[this.status] || 'help';
    }
  }
}
</script>

<style scoped>
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 100px;
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
}

.status-taken { background: var(--success-bg); color: var(--success); }
.status-missed { background: var(--danger-bg); color: var(--danger); }
.status-pending { background: var(--warning-bg); color: var(--warning); }
.status-upcoming { background: var(--info-bg); color: var(--info); }

.status-due_now { 
  background: var(--warning); 
  color: white;
  animation: pulse 2s infinite;
}

.pill-icon {
  font-size: 14px;
}

@keyframes pulse {
  0% { opacity: 1; }
  50% { opacity: 0.6; }
  100% { opacity: 1; }
}
</style>
