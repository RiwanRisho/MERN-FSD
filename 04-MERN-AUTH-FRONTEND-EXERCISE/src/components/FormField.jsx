export default function FormField({ label, name, value, error, onChange, ...inputProps }) {
  const errorId = name + '-error';
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        {...inputProps}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : inputProps['aria-describedby']}
        required
      />
      {error && <span className="field-error" id={errorId}>{error}</span>}
    </div>
  );
}
