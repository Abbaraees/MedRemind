<template>
  <div class="splash-view">
    <div class="content animate-fade-in">
      <div class="logo-container animate-pulse">
        <!-- Placeholder for logo.svg -->
        <svg class="logo" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 10L15 25V50C15 72.5 30 90 50 95C70 90 85 72.5 85 50V25L50 10Z" fill="white"/>
          <rect x="35" y="45" width="30" height="10" rx="5" fill="#1A3C6E"/>
          <rect x="45" y="35" width="10" height="30" rx="5" fill="#1A3C6E"/>
        </svg>
      </div>
      <h1 class="app-name">MedRemind</h1>
      <p class="tagline">Never miss a dose again</p>
    </div>

    <div class="actions animate-slide-up">
      <button class="btn btn-white" @click="$router.push('/register')">Get Started</button>
      <button class="btn btn-outline" @click="$router.push('/login')">I have an account</button>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth';

export default {
  name: 'SplashView',
  async mounted() {
    const authStore = useAuthStore();
    const user = await authStore.init();
    if (user) {
      setTimeout(() => this.$router.push('/dashboard'), 1500);
    }
  }
}
</script>

<style scoped>
.splash-view {
  height: 100vh;
  background: linear-gradient(160deg, #1A3C6E 0%, #2E75B6 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-xl);
  text-align: center;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo-container {
  width: 120px;
  height: 120px;
  margin-bottom: var(--space-lg);
}

.logo {
  width: 100%;
  height: 100%;
}

.app-name {
  color: white;
  font-size: var(--text-3xl);
  font-weight: 800;
  margin-bottom: var(--space-xs);
}

.tagline {
  color: rgba(255,255,255,0.8);
  font-size: var(--text-base);
  font-weight: 500;
}

.actions {
  width: 100%;
  max-width: 320px;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.btn {
  height: 54px;
  border-radius: var(--radius-lg);
  font-weight: 700;
  font-size: var(--text-base);
}

.btn-white {
  background: white;
  color: var(--primary);
}

.btn-outline {
  background: transparent;
  border: 2px solid white;
  color: white;
}
</style>
