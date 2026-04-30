<template>
  <transition name="toast-slide">
    <div v-if="visible" class="toast" :class="`toast-${type}`">
      <span class="material-icons">{{ icon }}</span>
      <span class="toast-message">{{ message }}</span>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'AppToast',
  props: {
    visible: Boolean,
    message: String,
    type: { type: String, default: 'info' } // success, error, warning, info
  },
  computed: {
    icon() {
      const icons = {
        success: 'check_circle',
        error: 'error',
        warning: 'warning',
        info: 'info'
      };
      return icons[this.type];
    }
  }
}
</script>

<style scoped>
.toast {
  position: fixed;
  bottom: calc(var(--bottom-nav-h) + 20px);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 12px 20px;
  border-radius: 100px;
  background: #333;
  color: white;
  z-index: 3000;
  box-shadow: var(--shadow-md);
  white-space: nowrap;
  max-width: 90vw;
}

.toast-success { background: var(--success); }
.toast-error { background: var(--danger); }
.toast-warning { background: var(--warning); }
.toast-info { background: var(--info); }

.toast-message {
  font-size: var(--text-sm);
  font-weight: 500;
}

.toast-slide-enter-active, .toast-slide-leave-active {
  transition: all 0.3s cubic-bezier(0, 0, 0.2, 1);
}
.toast-slide-enter-from { transform: translate(-50%, 100px); opacity: 0; }
.toast-slide-leave-to { transform: translate(-50%, 100px); opacity: 0; }
</style>
