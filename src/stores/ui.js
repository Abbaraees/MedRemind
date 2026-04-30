import { defineStore } from 'pinia';

export const useUIStore = defineStore('ui', {
  state: () => ({
    loading: false,
    loadingMessage: 'Loading...',
    toast: { visible: false, message: '', type: 'info', timeout: null },
    modal: { 
      visible: false, 
      title: '', 
      message: '', 
      confirmText: 'Confirm',
      cancelText: 'Cancel', 
      onConfirm: null, 
      onCancel: null, 
      dangerous: false 
    }
  }),
  actions: {
    showLoading(message = 'Loading...') {
      this.loading = true;
      this.loadingMessage = message;
    },
    hideLoading() {
      this.loading = false;
    },
    showToast(message, type = 'info', duration = 3000) {
      if (this.toast.timeout) clearTimeout(this.toast.timeout);
      this.toast = { visible: true, message, type, timeout: null };
      this.toast.timeout = setTimeout(() => { 
        this.toast.visible = false; 
      }, duration);
    },
    showModal({ title, message, confirmText = 'Confirm', cancelText = 'Cancel', onConfirm, onCancel, dangerous = false }) {
      this.modal = { visible: true, title, message, confirmText, cancelText, onConfirm, onCancel, dangerous };
    },
    closeModal() {
      this.modal.visible = false;
    }
  }
});
