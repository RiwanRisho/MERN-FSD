import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import ErrorMessage from '../components/ErrorMessage.jsx';
import FormField from '../components/FormField.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { describeError } from '../utils/apiError.js';
import { validateRegistration } from '../utils/validators.js';

export default function RegisterPage() {
  const { register, notice, clearNotice } = useAuth();
  const navigate = useNavigate();
  const [fields, setFields] = useState({ name: '', email: '', password: '', age: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const submitting = useRef(false);

  function change({ target }) {
    setFields(values => ({ ...values, [target.name]: target.value }));
    setErrors(values => ({ ...values, [target.name]: undefined }));
  }

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    clearNotice();
    setError(null);
    const validation = validateRegistration(fields);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    submitting.current = true;
    setWaiting(true);
    try {
      await register({
        name: fields.name.trim(),
        email: fields.email.trim(),
        password: fields.password,
        age: Number(fields.age),
      });
      navigate('/login', { replace: true, state: { registered: true } });
    } catch (failure) {
      setError(describeError(failure));
    } finally {
      submitting.current = false;
      setWaiting(false);
    }
  }

  return (
    <section className="panel">
      <h1>Register</h1>
      <ErrorMessage detail={error || notice} />
      <form onSubmit={submit} noValidate>
        <FormField label="Name" name="name" autoComplete="name"
          value={fields.name} onChange={change} error={errors.name} />
        <FormField label="Email" name="email" type="email" autoComplete="email"
          value={fields.email} onChange={change} error={errors.email} />
        <FormField label="Password" name="password" type="password" autoComplete="new-password"
          value={fields.password} onChange={change} error={errors.password} aria-describedby="password-help" />
        <p className="hint" id="password-help">At least 8 characters, with uppercase, lowercase and a special character.</p>
        <FormField label="Age" name="age" type="number" min="18" step="1"
          value={fields.age} onChange={change} error={errors.age} />
        <button disabled={waiting} type="submit">{waiting ? 'Please wait...' : 'Register'}</button>
      </form>
      <p className="switch-link">Already registered? <Link to="/login">Log in</Link></p>
    </section>
  );
}
