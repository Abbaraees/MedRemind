<template>
  <div class="auth-view container">
    <header class="auth-header">
      <button class="back-btn" @click="$router.push('/')">
        <span class="material-icons">arrow_back</span>
      </button>
      <h1 class="auth-title">Welcome Back</h1>
      <p class="auth-subtitle">Sign in to manage your health</p>
    </header>

    <form class="auth-form" @submit.prevent="handleLogin">
      <AppInput 
        v-model="email" 
        label="Email Address" 
        type="email" 
        placeholder="Enter your email" 
        :error="errors.email"
      />
      
      <AppInput 
        v-model="password" 
        label="Password" 
        type="password" 
        placeholder="••••••••" 
        :error="errors.password"
      />

      <div class="form-options">
        <button type="button" class="forgot-btn" @click="handleForgotPassword">
          Forgot Password?
        </button>
      </div>

      <div v-if="errors.general" class="error-banner animate-slide-up">
        <span class="material-icons">error</span>
        {{ errors.general }}
      </div>

      <AppButton block size="lg" :loading="loading">Sign In</AppButton>
    </form>

    <p class="auth-footer">
      Don't have an account? 
      <router-link to="/register">Create one</router-link>
    </p>
  </div>
</template>

<script>
import AppInput from '@/components/ui/AppInput.vue';
import AppButton from '@/components/ui/AppButton.vue';
import { loginUser, sendPasswordReset, mapFirebaseAuthError } from '@/firebase/auth';
import { useUIStore } from '@/stores/ui';

export default {
  name: 'LoginView',
  components: { AppInput, AppButton },
  data() {
    return {
      email: '',
      password: '',
      loading: false,
      errors: {}
    }
  },
  setup() {
    return { uiStore: useUIStore() };
  },
  methods: {
    async handleLogin() {
      this.errors = {};
      if (!this.email) this.errors.email = 'Email is required';
      if (!this.password) this.errors.password = 'Password is required';
      if (Object.keys(this.errors).length) return;

      this.loading = true;
      try {
        await loginUser(this.email, this.password);
        this.uiStore.showToast('Welcome back!', 'success');
        this.$router.push('/dashboard');
      } catch (err) {
        this.errors.general = mapFirebaseAuthError(err.code);
      } finally {
        this.loading = false;
      }
    },
    async handleForgotPassword() {
      if (!this.email) {
        this.errors.email = 'Enter your email address first';
        return;
      }
      try {
        await sendPasswordReset(this.email);
        this.uiStore.showToast('Password reset email sent!', 'success');
      } catch (err) {
        this.uiStore.showToast(mapFirebaseAuthError(err.code), 'error');
      }
    }
  }
}
</script>

<style scoped>
.auth-view {
  padding-top: var(--space-xl);
  padding-bottom: var(--space-xl);
}

.auth-header {
  margin-bottom: var(--space-xl);
}

.back-btn {
  margin-bottom: var(--space-md);
  color: var(--text-primary);
}

.auth-title {
  font-size: var(--text-2xl);
  font-weight: 800;
  color: var(--primary);
  margin-bottom: 4px;
}

.auth-subtitle {
  color: var(--text-secondary);
}

.auth-form {
  margin-bottom: var(--space-xl);
}

.form-options {
  display: flex;
  justify-content: flex-end;
  margin-bottom: var(--space-lg);
}

.forgot-btn {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--primary-light);
}

.error-banner {
  background: var(--danger-bg);
  color: var(--danger);
  padding: 12px;
  border-radius: var(--radius);
  margin-bottom: var(--space-lg);
  font-size: var(--text-sm);
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.auth-footer {
  text-align: center;
  font-size: var(--text-sm);
  color: var(--text-muted);
}

.auth-footer a {
  color: var(--primary);
  font-weight: 700;
}
</style>
