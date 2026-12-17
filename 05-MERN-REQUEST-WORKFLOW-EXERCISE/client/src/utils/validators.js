export const loanTypes = {
  HOME: 'Home', PERSONAL: 'Personal', EDUCATION: 'Education', VEHICLE: 'Vehicle'
};
export const statuses = ['DRAFT', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'];

export function validateAccount(values, register) {
  const errors = {};
  if (!values.email.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!values.password) errors.password = 'Password is required.';
  if (register) {
    if (!values.name.trim()) errors.name = 'Name is required.';
    if (!Number.isInteger(Number(values.age)) || Number(values.age) < 18) errors.age = 'Enter a whole number of 18 or above.';
    if (values.password && (values.password.length < 8 || !/[A-Z]/.test(values.password) ||
      !/[a-z]/.test(values.password) || !/[^a-zA-Z0-9\s]/.test(values.password))) {
      errors.password = 'Use at least 8 characters with uppercase, lowercase and a special character.';
    }
  }
  return errors;
}

export function validateLoan(values) {
  const errors = {};
  const amount = Number(values.amount);
  const tenure = Number(values.tenureMonths);
  if (!Object.hasOwn(loanTypes, values.loanType)) errors.loanType = 'Select a loan type.';
  if (!Number.isFinite(amount) || amount < 10000 || amount > 10000000) {
    errors.amount = 'Enter a number from 10,000 to 10,000,000.';
  }
  if (!Number.isInteger(tenure) || tenure < 6 || tenure > 360) errors.tenureMonths = 'Enter a whole number from 6 to 360.';
  const length = values.purpose.trim().length;
  if (length < 10 || length > 200) errors.purpose = 'Enter 10 to 200 characters.';
  return errors;
}
