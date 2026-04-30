<template>
  <AppLayout>
    <TopBar :title="isEditing ? 'Edit Medication' : 'Add Medication'" :showBack="true" />

    <div class="form-container container">
      <form @submit.prevent="handleSave">
        <AppInput 
          v-model="form.name" 
          label="Medication Name *" 
          placeholder="e.g. Paracetamol" 
          :error="errors.name"
        />

        <div class="dosage-row">
          <AppInput 
            v-model.number="form.dosage" 
            label="Dosage *" 
            type="number" 
            placeholder="500"
            :error="errors.dosage"
          />
          <AppSelect 
            v-model="form.unit" 
            label="Unit" 
            :options="units"
          />
        </div>

        <AppSelect 
          v-model="form.frequency" 
          label="Frequency *" 
          :options="frequencies"
          @update:modelValue="handleFrequencyChange"
        />

        <TimePickerList v-model="form.reminderTimes" />

        <div class="date-row">
          <AppInput 
            v-model="form.startDate" 
            label="Start Date *" 
            type="date"
          />
          <AppInput 
            v-model="form.endDate" 
            label="End Date (optional)" 
            type="date"
          />
        </div>

        <ColorPicker v-model="form.color" />

        <AppInput 
          v-model="form.notes" 
          label="Notes (optional)" 
          type="textarea" 
          placeholder="e.g. After food"
          :maxlength="300"
        />

        <div class="actions">
          <AppButton block size="lg" :loading="saving">{{ isEditing ? 'Update Medication' : 'Save Medication' }}</AppButton>
          <AppButton 
            v-if="isEditing" 
            variant="danger" 
            size="md" 
            @click.prevent="handleDelete"
            style="margin-top: var(--space-md)"
          >
            Delete Medication
          </AppButton>
        </div>
      </form>
    </div>
  </AppLayout>
</template>

<script>
import AppLayout from '@/components/layout/AppLayout.vue';
import TopBar from '@/components/layout/TopBar.vue';
import AppInput from '@/components/ui/AppInput.vue';
import AppSelect from '@/components/ui/AppSelect.vue';
import AppButton from '@/components/ui/AppButton.vue';
import ColorPicker from '@/components/medications/ColorPicker.vue';
import TimePickerList from '@/components/medications/TimePickerList.vue';

import { UNITS, FREQUENCIES, COLORS } from '@/utils/constants';
import { addMedication, updateMedication, getMedication, deleteMedication } from '@/firebase/medications';
import { useAuthStore } from '@/stores/auth';
import { useUIStore } from '@/stores/ui';
import { useNotifications } from '@/composables/useNotifications';

export default {
  name: 'AddMedicationView',
  components: { AppLayout, TopBar, AppInput, AppSelect, AppButton, ColorPicker, TimePickerList },
  data() {
    return {
      isEditing: false,
      saving: false,
      form: {
        name: '',
        dosage: '',
        unit: 'mg',
        frequency: 'once_daily',
        reminderTimes: ['08:00'],
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        color: COLORS[0],
        notes: ''
      },
      errors: {},
      units: UNITS,
      frequencies: FREQUENCIES
    }
  },
  setup() {
    const authStore = useAuthStore();
    const uiStore = useUIStore();
    const { scheduleRemindersForMedication, cancelRemindersForMedication } = useNotifications();
    return { authStore, uiStore, scheduleRemindersForMedication, cancelRemindersForMedication };
  },
  async mounted() {
    const id = this.$route.params.id;
    if (id) {
      this.isEditing = true;
      this.uiStore.showLoading('Fetching medication...');
      try {
        const med = await getMedication(id);
        if (med) {
          // Flatten dates for input[type=date]
          const startDate = med.startDate.toDate ? med.startDate.toDate().toISOString().split('T')[0] : med.startDate;
          const endDate = med.endDate?.toDate ? med.endDate.toDate().toISOString().split('T')[0] : (med.endDate || '');
          
          this.form = { ...med, startDate, endDate };
        }
      } finally {
        this.uiStore.hideLoading();
      }
    }
  },
  methods: {
    handleFrequencyChange(val) {
      const freq = this.frequencies.find(f => f.value === val);
      if (!freq) return;

      const defaultTimes = {
        once_daily: ['08:00'],
        twice_daily: ['08:00', '20:00'],
        three_times: ['08:00', '14:00', '20:00'],
        four_times:  ['08:00', '12:00', '16:00', '20:00'],
        custom: ['08:00']
      };
      
      this.form.reminderTimes = defaultTimes[val] || ['08:00'];
    },
    async handleSave() {
      this.errors = {};
      if (!this.form.name) this.errors.name = 'Medication name is required';
      if (!this.form.dosage) this.errors.dosage = 'Dosage is required';
      
      if (Object.keys(this.errors).length) return;

      this.saving = true;
      try {
        const payload = {
          ...this.form,
          startDate: new Date(this.form.startDate),
          endDate: this.form.endDate ? new Date(this.form.endDate) : null
        };

        if (this.isEditing) {
          await updateMedication(this.$route.params.id, payload);
          this.cancelRemindersForMedication(this.$route.params.id);
        } else {
          const docRef = await addMedication(this.authStore.user.uid, payload);
          payload.id = docRef.id;
        }

        // Schedule new reminders locally
        this.scheduleRemindersForMedication(payload, this.authStore.user.uid);

        this.uiStore.showToast(this.isEditing ? 'Updated successfully!' : 'Saved successfully!', 'success');
        this.$router.push('/dashboard');
      } catch (err) {
        this.uiStore.showToast('Save failed. Please try again.', 'error');
      } finally {
        this.saving = false;
      }
    },
    handleDelete() {
      this.uiStore.showModal({
        title: 'Delete Medication?',
        message: 'This will stop all upcoming reminders for this medication.',
        confirmText: 'Delete',
        dangerous: true,
        onConfirm: async () => {
          this.uiStore.showLoading('Deleting...');
          try {
            await deleteMedication(this.$route.params.id);
            this.cancelRemindersForMedication(this.$route.params.id);
            this.uiStore.showToast('Medication deleted.', 'success');
            this.$router.push('/dashboard');
          } finally {
            this.uiStore.hideLoading();
          }
        }
      });
    }
  }
}
</script>

<style scoped>
.form-container { padding-top: var(--space-lg); padding-bottom: var(--space-xl); }
.dosage-row, .date-row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md); }
.actions { margin-top: var(--space-xl); display: flex; flex-direction: column; }
</style>
