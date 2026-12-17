export const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(value);
export const dateTime = value => value ? new Date(value).toLocaleString() : '—';
