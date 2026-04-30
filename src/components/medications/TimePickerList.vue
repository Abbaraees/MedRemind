<template>
  <div class="time-picker-list">
    <label class="list-label">Reminder Times</label>
    <div v-for="(time, index) in modelValue" :key="index" class="time-item animate-fade-in">
      <div class="time-label">Dose {{ index + 1 }}</div>
      <input 
        type="time" 
        :value="time" 
        class="time-input"
        @input="updateTime(index, $event.target.value)"
      >
    </div>
  </div>
</template>

<script>
export default {
  name: 'TimePickerList',
  props: {
    modelValue: { type: Array, default: () => [] }
  },
  emits: ['update:modelValue'],
  methods: {
    updateTime(index, value) {
      const newTimes = [...this.modelValue];
      newTimes[index] = value;
      this.$emit('update:modelValue', newTimes);
    }
  }
}
</script>

<style scoped>
.list-label {
  display: block;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  font-weight: 500;
  margin-bottom: var(--space-sm);
}

.time-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-md);
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  margin-bottom: 8px;
}

.time-label {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--text-primary);
}

.time-input {
  border: none;
  background: transparent;
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--primary);
  text-align: right;
  width: 120px;
}
</style>
