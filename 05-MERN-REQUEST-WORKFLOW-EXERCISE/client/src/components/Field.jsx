export default function Field({ label, name, error, children, options, multiline, ...props }) {
  const attributes = { ...props, id: name, name, 'aria-invalid': !!error, 'aria-describedby': error ? name + '-error' : undefined };
  return <div className="field">
    <label htmlFor={name}>{label}</label>
    {options ? <select {...attributes}>{options.map(([key, text]) => <option value={key} key={key}>{text}</option>)}</select>
      : multiline ? <textarea {...attributes} /> : <input {...attributes} />}
    {children}
    {error && <p className="field-error" id={name + '-error'}>{error}</p>}
  </div>;
}
