export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePhone(phone) {
  if (!phone) return true;
  const re = /^(070|080|081|090|091)\d{8}$/;
  return re.test(phone);
}

export function validatePassword(password) {
  // Min 8 chars, at least one uppercase, one number
  return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);
}
