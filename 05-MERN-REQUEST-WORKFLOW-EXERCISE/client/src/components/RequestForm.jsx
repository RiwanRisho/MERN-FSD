import { useState } from 'react';
import { loanTypes, validateLoan } from '../utils/validators.js';
import Field from './Field.jsx';

const blank = { loanType: '', amount: '', tenureMonths: '', purpose: '' };

export default function RequestForm({ initial = blank, submitLabel, onSubmit, disabled, onDismiss }) {
  const [values, setValues] = useState(() => Object.fromEntries(Object.keys(blank).map(key => [key, String(initial[key] ?? '')])));
  const [errors, setErrors] = useState({});

  function change({ target }) {
    setValues(previous => ({ ...previous, [target.name]: target.value }));
    setErrors(previous => ({ ...previous, [target.name]: undefined }));
  }

  function submit(event) {
    event.preventDefault();
    if (disabled) return;
    const nextErrors = validateLoan(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    onSubmit({
      loanType: values.loanType, amount: Number(values.amount),
      tenureMonths: Number(values.tenureMonths), purpose: values.purpose.trim()
    });
  }

  const field = name => ({ name, value: values[name], error: errors[name], onChange: change, disabled });
  return <form className="stack" onSubmit={submit} noValidate>
    <Field label="Loan type" options={ [['', 'Choose a loan type'], ...Object.entries(loanTypes)] } {...field('loanType')} />
    <div className="form-columns">
      <Field label="Amount (₹)" type="number" min="10000" max="10000000" step="any" {...field('amount')} />
      <Field label="Tenure (months)" type="number" min="6" max="360" step="1" {...field('tenureMonths')} />
    </div>
    <Field label="Purpose" multiline rows={4} {...field('purpose')} />
    <div className="actions">
      <button disabled={disabled}>{disabled ? 'Please wait...' : submitLabel}</button>
      {onDismiss && <button type="button" className="secondary" onClick={onDismiss} disabled={disabled}>Close editor</button>}
    </div>
  </form>;
}
