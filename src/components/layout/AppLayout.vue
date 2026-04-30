<template>
  <div class="app-layout">
    <slot></slot>
  </div>
</template>

<script>
export default { name: 'AppLayout' }
</script>

<style scoped>
.app-layout {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-bottom: var(--bottom-nav-h);
  overflow-y: auto;
  min-height: 100vh;
}
</style>
