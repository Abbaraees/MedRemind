<template>
  <div v-if="visible" class="loader-overlay">
    <div class="loader-content">
      <div class="spinner"></div>
      <p v-if="message" class="loader-message">{{ message }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppLoader',
  props: {
    visible: Boolean,
    message: String
  }
}
</script>

<style scoped>
.loader-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 4000;
}

.loader-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid var(--primary-lighter);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loader-message {
  color: var(--primary);
  font-weight: 600;
  font-size: var(--text-base);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
