<template>
  <header class="top-bar">
    <div class="top-bar-left">
      <button v-if="showBack" class="icon-btn" @click="$router.back()">
        <span class="material-icons">arrow_back</span>
      </button>
      <slot name="left">
        <h1 v-if="title" class="top-bar-title">{{ title }}</h1>
      </slot>
    </div>
    
    <div class="top-bar-right">
      <slot name="right">
        <button v-if="showNotifBell" class="icon-btn" @click="$emit('click-notif')">
          <span class="material-icons">notifications</span>
          <span v-if="hasUnread" class="badge-dot"></span>
        </button>
        <div v-if="showAvatar" class="avatar" @click="$router.push('/profile')">
          {{ initials }}
        </div>
      </slot>
    </div>
  </header>
</template>

<script>
export default {
  name: 'TopBar',
  props: {
    title: String,
    showBack: Boolean,
    showNotifBell: Boolean,
    showAvatar: Boolean,
    hasUnread: Boolean,
    initials: { type: String, default: 'U' }
  },
  emits: ['click-notif']
}
</script>

<style scoped>
.top-bar {
  height: var(--top-bar-h);
  background: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-md);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid var(--border);
}

.top-bar-left, .top-bar-right {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.top-bar-title {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--primary);
}

.icon-btn {
  color: var(--text-primary);
  position: relative;
}

.badge-dot {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 8px;
  height: 8px;
  background: var(--danger);
  border-radius: 50%;
  border: 2px solid white;
}

.avatar {
  width: 32px;
  height: 32px;
  background: var(--primary-light);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
</style>
