/**
 * Returns today's date formatted as YYYY-MM-DD
 */
export function getTodayString() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

/**
 * Formats a date string or timestamp for display
 */
export function formatDate(date) {
  if (!date) return '';
  const d = date.toDate ? date.toDate() : new Date(date);
  return d.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
}

/**
 * Formats time string (HH:MM) to 12-hour format with AM/PM
 */
export function formatTime(timeStr) {
  if (!timeStr) return '';
  const [hour, minute] = timeStr.split(':');
  const h = parseInt(hour);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const displayHour = h % 12 || 12;
  return `${displayHour}:${minute} ${ampm}`;
}

/**
 * Checks if a time (HH:MM) has passed today
 */
export function hasTimePassed(timeStr) {
  const now = new Date();
  const [h, m] = timeStr.split(':').map(Number);
  const target = new Date();
  target.setHours(h, m, 0, 0);
  return now > target;
}
