<template>
  <div class="auth-view container">
    <header class="auth-header">
      <button class="back-btn" @click="$router.push('/')">
        <span class="material-icons">arrow_back</span>
      </button>
      <h1 class="auth-title">Create Account</h1>
      <p class="auth-subtitle">Join MedRemind today</p>
    </header>

    <form class="auth-form" @submit.prevent="handleRegister">
      <AppInput 
        v-model="name" 
        label="Full Name" 
        placeholder="John Doe" 
        :error="errors.name"
      />
      
      <AppInput 
        v-model="email" 
        label="Email Address" 
        type="email" 
        placeholder="john@example.com" 
        :error="errors.email"
      />

      <AppInput 
        v-model="phone" 
        label="Phone Number (optional)" 
        placeholder="08012345678" 
        :error="errors.phone"
      />

      <AppInput 
        v-model="password" 
        label="Password" 
        type="password" 
        placeholder="Min 8 characters" 
        :error="errors.password"
        hint="Must contain uppercase and a number"
      />

      <AppInput 
        v-model="caregiverEmail" 
        label="Caregiver Email (optional)" 
        placeholder="Family or Dr. email" 
        :error="errors.caregiverEmail"
        hint="Receive alerts if you miss a dose"
      />

      <div v-if="errors.general" class="error-banner animate-slide-up">
        <span class="material-icons">error</span>
        {{ errors.general }}
      </div>

      <AppButton block size="lg" :loading="loading">Create Account</AppButton>
    </form>

    <p class="auth-footer">
      Already have an account? 
      <router-link to="/login">Sign in</router-link>
    </p>
  </div>
</template>

<script>
import AppInput from '@/components/ui/AppInput.vue';
import AppButton from '@/components/ui/AppButton.vue';
import { registerUser, mapFirebaseAuthError } from '@/firebase/auth';
import { validateEmail, validatePhone, validatePassword } from '@/utils/validation';
import { useUIStore } from '@/stores/ui';
import { linkCaregiver } from '@/firebase/caregiver';

export default {
  name: 'RegisterView',
  components: { AppInput, AppButton },
  data() {
    return {
      name: '', email: '', phone: '', password: '', caregiverEmail: '',
      loading: false, errors: {}
    }
  },
  setup() {
    return { uiStore: useUIStore() };
  },
  methods: {
    async handleRegister() {
      this.errors = {};
      
      if (this.name.length < 2) this.errors.name = 'Please enter your full name';
      if (!validateEmail(this.email)) this.errors.email = 'Enter a valid email address';
      if (!validatePhone(this.phone)) this.errors.phone = 'Enter a valid Nigerian phone number';
      if (!validatePassword(this.password)) this.errors.password = 'Password must be 8+ chars with uppercase and number';
      if (this.caregiverEmail && !validateEmail(this.caregiverEmail)) this.errors.caregiverEmail = 'Enter a valid email';

      if (Object.keys(this.errors).length) return;

      this.loading = true;
      try {
        const user = await registerUser(this.email, this.password, this.name, this.phone);
        
        if (this.caregiverEmail) {
          await linkCaregiver(user.uid, this.name, this.caregiverEmail);
        }

        this.uiStore.showToast('Account created successfully!', 'success');
        this.$router.push('/dashboard');
      } catch (err) {
        this.errors.general = mapFirebaseAuthError(err.code);
      } finally {
        this.loading = false;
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

.auth-header { margin-bottom: var(--space-xl); }
.back-btn { margin-bottom: var(--space-md); color: var(--text-primary); }
.auth-title { font-size: var(--text-2xl); font-weight: 800; color: var(--primary); margin-bottom: 4px; }
.auth-subtitle { color: var(--text-secondary); }
.auth-form { margin-bottom: var(--space-xl); }
.error-banner { background: var(--danger-bg); color: var(--danger); padding: 12px; border-radius: var(--radius); margin-bottom: var(--space-lg); font-size: var(--text-sm); display: flex; align-items: center; gap: 8px; font-weight: 600; }
.auth-footer { text-align: center; font-size: var(--text-sm); color: var(--text-muted); }
.auth-footer a { color: var(--primary); font-weight: 700; }
</style>
