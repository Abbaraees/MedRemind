<template>
  <div class="color-picker">
    <label class="picker-label">Pill Color</label>
    <div class="color-options">
      <button 
        v-for="color in colors" 
        :key="color"
        class="color-circle"
        :style="{ background: color }"
        :class="{ active: modelValue === color }"
        type="button"
        @click="$emit('update:modelValue', color)"
      >
        <span v-if="modelValue === color" class="material-icons">check</span>
      </button>
    </div>
  </div>
</template>

<script>
import { COLORS } from '@/utils/constants';

export default {
  name: 'ColorPicker',
  props: {
    modelValue: String
  },
  emits: ['update:modelValue'],
  data() {
    return {
      colors: COLORS
    }
  }
}
</script>

<style scoped>
.picker-label {
  display: block;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  font-weight: 500;
  margin-bottom: var(--space-sm);
}

.color-options {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
}

.color-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: var(--transition);
}

.color-circle.active {
  transform: scale(1.15);
  box-shadow: 0 0 0 2px white, 0 0 0 4px var(--primary-light);
}

.color-circle .material-icons {
  font-size: 18px;
}
</style>
