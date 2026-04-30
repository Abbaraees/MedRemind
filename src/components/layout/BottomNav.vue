<template>
  <nav class="bottom-nav">
    <router-link to="/dashboard" class="nav-item" active-class="active">
      <span class="material-icons">home</span>
      <span>Home</span>
    </router-link>
    <router-link to="/history" class="nav-item" active-class="active">
      <span class="material-icons">history</span>
      <span>History</span>
    </router-link>
    <router-link to="/reports" class="nav-item" active-class="active">
      <span class="material-icons">bar_chart</span>
      <span>Reports</span>
    </router-link>
    <router-link to="/profile" class="nav-item" active-class="active">
      <span class="material-icons">person</span>
      <span>Profile</span>
    </router-link>
  </nav>
</template>

<script>
export default { name: 'BottomNav' }
</script>

<style scoped>
.bottom-nav {
  height: var(--bottom-nav-h);
  background: white;
  display: flex;
  align-items: center;
  justify-content: space-around;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  margin: 0 auto;
  max-width: var(--max-width);
  z-index: 1000;
  border-top: 1px solid var(--border);
  box-shadow: 0 -4px 12px rgba(0,0,0,0.03);
  padding-bottom: env(safe-area-inset-bottom);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  gap: 4px;
  transition: var(--transition);
  flex: 1;
}

.nav-item span {
  font-size: 10px;
  font-weight: 600;
}

.nav-item .material-icons {
  font-size: 24px;
}

.nav-item.active {
  color: var(--primary);
  transform: translateY(-2px);
}

.nav-item.active::after {
  content: '';
  width: 4px;
  height: 4px;
  background: var(--primary);
  border-radius: 50%;
  position: absolute;
  bottom: -4px;
}
</style>
