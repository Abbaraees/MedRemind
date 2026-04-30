<template>
  <div class="quick-actions">
    <button class="qa-item" @click="$router.push('/add-medication')">
      <div class="qa-icon" style="background: var(--primary-bg); color: var(--primary);">
        <span class="material-icons">add</span>
      </div>
      <span>Add Med</span>
    </button>
    <button class="qa-item" @click="$router.push('/history')">
      <div class="qa-icon" style="background: var(--success-bg); color: var(--success);">
        <span class="material-icons">history</span>
      </div>
      <span>History</span>
    </button>
    <button class="qa-item" @click="$router.push('/reports')">
      <div class="qa-icon" style="background: var(--info-bg); color: var(--info);">
        <span class="material-icons">trending_up</span>
      </div>
      <span>Stats</span>
    </button>
    <button class="qa-item" @click="$emit('request-notif')">
      <div class="qa-icon" style="background: var(--warning-bg); color: var(--warning);">
        <span class="material-icons">notifications</span>
      </div>
      <span>Alerts</span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'QuickActions',
  emits: ['request-notif']
}
</script>

<style scoped>
.quick-actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-sm);
  margin: var(--space-lg) 0;
}

.qa-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.qa-icon {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.qa-item:active .qa-icon {
  transform: scale(0.9);
}

.qa-item span {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
}
</style>
