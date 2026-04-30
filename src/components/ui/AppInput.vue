<template>
  <div class="input-group" :class="{ 'has-error': error, 'has-focus': isFocused, 'has-value': modelValue }">
    <label v-if="label" class="input-label">{{ label }}</label>
    
    <div class="input-container">
      <input 
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :maxlength="maxlength"
        class="input-field"
        @input="$emit('update:modelValue', $event.target.value)"
        @focus="isFocused = true"
        @blur="isFocused = false"
      >
      
      <button 
        v-if="type === 'password'" 
        type="button" 
        class="toggle-password"
        @click="showPassword = !showPassword"
      >
        <span class="material-icons">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
      </button>
    </div>

    <div v-if="error" class="text-error animate-slide-up">{{ error }}</div>
    <div v-else-if="hint" class="input-hint">{{ hint }}</div>
    
    <div v-if="maxlength" class="char-counter">
      {{ modelValue?.length || 0 }}/{{ maxlength }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppInput',
  props: {
    modelValue: [String, Number],
    label: String,
    type: { type: String, default: 'text' },
    placeholder: String,
    error: String,
    hint: String,
    required: Boolean,
    disabled: Boolean,
    maxlength: Number
  },
  emits: ['update:modelValue'],
  data() {
    return {
      isFocused: false,
      showPassword: false
    }
  },
  computed: {
    inputType() {
      if (this.type === 'password') {
        return this.showPassword ? 'text' : 'password';
      }
      return this.type;
    }
  }
}
</script>

<style scoped>
.input-group {
  margin-bottom: var(--space-lg);
  position: relative;
  width: 100%;
}

.input-label {
  display: block;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  font-weight: 500;
  margin-bottom: 6px;
  transition: var(--transition);
}

.input-container {
  position: relative;
}

.input-field {
  width: 100%;
  height: 52px;
  padding: 0 var(--space-md);
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  font-size: var(--text-base);
  transition: var(--transition);
  color: var(--text-primary);
}

.input-field:focus {
  border-color: var(--primary-light);
  box-shadow: 0 0 0 4px var(--primary-lighter);
}

.has-error .input-field {
  border-color: var(--danger);
  background: var(--danger-bg);
}

.toggle-password {
  position: absolute;
  right: var(--space-md);
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
}

.text-error {
  color: var(--danger);
  font-size: var(--text-xs);
  margin-top: 4px;
}

.input-hint {
  color: var(--text-muted);
  font-size: var(--text-xs);
  margin-top: 4px;
}

.char-counter {
  position: absolute;
  right: 0;
  bottom: -18px;
  font-size: 10px;
  color: var(--text-muted);
}
</style>
