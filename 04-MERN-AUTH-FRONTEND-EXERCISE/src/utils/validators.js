const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = 'Email is required.';
  else if (!emailPattern.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Password is required.';
  return errors;
}

export function validateRegistration(values) {
  const errors = validateLogin(values);
  if (!values.name.trim()) errors.name = 'Name is required.';
  if (values.password && (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/[a-z]/.test(values.password) ||
    !/[^a-zA-Z0-9\s]/.test(values.password)
  )) {
    errors.password = 'Use at least 8 characters with an uppercase letter, a lowercase letter and a special character.';
  }
  if (!values.age.trim() || !Number.isInteger(Number(values.age)) || Number(values.age) < 18) {
    errors.age = 'Enter a whole number of 18 or above.';
  }
  return errors;
}
