<template>
  <div v-if="visible" class="modal-overlay" @click.self="close">
    <div class="modal-content animate-slide-up" :class="{ 'modal-dangerous': dangerous }">
      <div class="modal-header">
        <h3>{{ title }}</h3>
        <button class="close-btn" @click="close">
          <span class="material-icons">close</span>
        </button>
      </div>
      <div class="modal-body">
        <p>{{ message }}</p>
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" @click="close">{{ cancelText }}</button>
        <button 
          class="btn-confirm" 
          :class="dangerous ? 'btn-danger' : 'btn-primary'" 
          @click="confirm"
        >
          {{ confirmText }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppModal',
  props: {
    visible: Boolean,
    title: String,
    message: String,
    confirmText: { type: String, default: 'Confirm' },
    cancelText: { type: String, default: 'Cancel' },
    dangerous: Boolean
  },
  emits: ['confirm', 'cancel'],
  methods: {
    close() { this.$emit('cancel'); },
    confirm() { this.$emit('confirm'); }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 2000;
  padding: var(--space-md);
}

.modal-content {
  background: white;
  width: 100%;
  max-width: 400px;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  padding: var(--space-lg);
  box-shadow: var(--shadow-lg);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-md);
}

.modal-header h3 {
  font-size: var(--text-lg);
  color: var(--text-primary);
}

.close-btn { color: var(--text-muted); }

.modal-body {
  margin-bottom: var(--space-xl);
  color: var(--text-secondary);
}

.modal-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-md);
}

.btn-cancel {
  height: 48px;
  border-radius: var(--radius);
  background: var(--primary-bg);
  color: var(--primary);
  font-weight: 600;
}

.btn-confirm {
  height: 48px;
  border-radius: var(--radius);
  color: white;
  font-weight: 600;
}

.btn-primary { background: var(--primary); }
.btn-danger { background: var(--danger); }

@media (min-width: 480px) {
  .modal-overlay { align-items: center; }
  .modal-content { border-radius: var(--radius-lg); }
}
</style>
