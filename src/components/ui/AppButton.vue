<template>
  <button 
    class="btn" 
    :class="[`btn-${variant}`, `btn-${size}`, { 'btn-block': block, 'btn-loading': loading }]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <div v-if="loading" class="spinner"></div>
    <template v-else>
      <span v-if="icon" class="material-icons">{{ icon }}</span>
      <slot></slot>
    </template>
  </button>
</template>

<script>
export default {
  name: 'AppButton',
  props: {
    variant: { type: String, default: 'primary' }, // primary, success, danger, ghost, warning
    size: { type: String, default: 'md' }, // sm, md, lg
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    block: { type: Boolean, default: false },
    icon: { type: String, default: '' }
  },
  emits: ['click']
}
</script>

<style scoped>
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  cursor: pointer;
  border-radius: var(--radius);
  font-weight: 600;
  transition: var(--transition);
  font-family: inherit;
  border: none;
  min-height: 48px;
}

.btn-primary { background: var(--primary); color: white; }
.btn-primary:active { transform: scale(0.98); background: var(--primary-light); }

.btn-success { background: var(--success); color: white; }
.btn-success:active { transform: scale(0.98); opacity: 0.9; }

.btn-danger { background: var(--danger); color: white; }
.btn-danger:active { transform: scale(0.98); opacity: 0.9; }

.btn-warning { background: var(--warning); color: white; }
.btn-warning:active { transform: scale(0.98); opacity: 0.9; }

.btn-ghost { background: transparent; color: var(--primary); border: 1px solid var(--primary); }
.btn-ghost:active { background: var(--primary-bg); }

.btn-sm { min-height: 36px; padding: 0 var(--space-md); font-size: var(--text-sm); }
.btn-md { min-height: 48px; padding: 0 var(--space-lg); font-size: var(--text-base); }
.btn-lg { min-height: 56px; padding: 0 var(--space-xl); font-size: var(--text-lg); }

.btn-block { width: 100%; }

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.btn-ghost .spinner {
  border-top-color: var(--primary);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
