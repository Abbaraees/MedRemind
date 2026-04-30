<template>
  <div class="select-group" :class="{ 'has-error': error }">
    <label v-if="label" class="select-label">{{ label }}</label>
    
    <div class="select-container">
      <select 
        :value="modelValue"
        class="select-field"
        @change="$emit('update:modelValue', $event.target.value)"
      >
        <option v-if="placeholder" value="" disabled selected>{{ placeholder }}</option>
        <option 
          v-for="option in options" 
          :key="option.value" 
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>
      <span class="material-icons select-icon">expand_more</span>
    </div>

    <div v-if="error" class="text-error animate-slide-up">{{ error }}</div>
  </div>
</template>

<script>
export default {
  name: 'AppSelect',
  props: {
    modelValue: [String, Number],
    label: String,
    options: { type: Array, default: () => [] },
    placeholder: String,
    error: String
  },
  emits: ['update:modelValue']
}
</script>

<style scoped>
.select-group {
  margin-bottom: var(--space-lg);
  width: 100%;
}

.select-label {
  display: block;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  font-weight: 500;
  margin-bottom: 6px;
}

.select-container {
  position: relative;
}

.select-field {
  width: 100%;
  height: 52px;
  padding: 0 var(--space-md);
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  font-size: var(--text-base);
  appearance: none;
  color: var(--text-primary);
}

.select-icon {
  position: absolute;
  right: var(--space-md);
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  pointer-events: none;
}

.text-error {
  color: var(--danger);
  font-size: var(--text-xs);
  margin-top: 4px;
}
</style>
