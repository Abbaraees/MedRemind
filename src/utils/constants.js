export const UNITS = [
  { value: 'mg', label: 'mg (Milligram)' },
  { value: 'ml', label: 'ml (Milliliter)' },
  { value: 'tablet', label: 'Tablet(s)' },
  { value: 'capsule', label: 'Capsule(s)' },
  { value: 'drop', label: 'Drop(s)' },
  { value: 'puff', label: 'Puff(s)' }
];

export const FREQUENCIES = [
  { value: 'once_daily',    label: 'Once daily',        times: 1 },
  { value: 'twice_daily',   label: 'Twice daily',       times: 2 },
  { value: 'three_times',   label: 'Three times daily', times: 3 },
  { value: 'four_times',    label: 'Four times daily',  times: 4 },
  { value: 'custom',        label: 'Custom schedule',   times: 1 }
];

export const COLORS = [
  '#1A3C6E', '#2E75B6', '#27AE60', '#E67E22', 
  '#E74C3C', '#8E44AD', '#F1C40F', '#16A085'
];

export const STATUSES = {
  PENDING: 'pending',
  TAKEN: 'taken',
  MISSED: 'missed'
};
