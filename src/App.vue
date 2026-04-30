<template>
  <div class="app-root">
    <router-view v-slot="{ Component }">
      <transition name="fade-page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>

    <!-- Global Components -->
    <AppLoader :visible="uiStore.loading" :message="uiStore.loadingMessage" />
    <AppToast :visible="uiStore.toast.visible" :message="uiStore.toast.message" :type="uiStore.toast.type" />
    <AppModal 
      :visible="uiStore.modal.visible"
      :title="uiStore.modal.title"
      :message="uiStore.modal.message"
      :confirmText="uiStore.modal.confirmText"
      :cancelText="uiStore.modal.cancelText"
      :dangerous="uiStore.modal.dangerous"
      @confirm="handleModalConfirm"
      @cancel="uiStore.closeModal()"
    />
  </div>
</template>

<script>
import AppLoader from '@/components/ui/AppLoader.vue';
import AppToast from '@/components/ui/AppToast.vue';
import AppModal from '@/components/ui/AppModal.vue';
import { useUIStore } from '@/stores/ui';
import { useAuthStore } from '@/stores/auth';

export default {
  name: 'App',
  components: { AppLoader, AppToast, AppModal },
  setup() {
    const uiStore = useUIStore();
    const authStore = useAuthStore();
    return { uiStore, authStore };
  },
  async mounted() {
    // Initializing auth state globally
    await this.authStore.init();
  },
  methods: {
    handleModalConfirm() {
      if (this.uiStore.modal.onConfirm) {
        this.uiStore.modal.onConfirm();
      }
      this.uiStore.closeModal();
    }
  }
}
</script>

<style>
.fade-page-enter-active, .fade-page-leave-active {
  transition: opacity 0.25s ease;
}
.fade-page-enter-from, .fade-page-leave-to {
  opacity: 0;
}

.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
