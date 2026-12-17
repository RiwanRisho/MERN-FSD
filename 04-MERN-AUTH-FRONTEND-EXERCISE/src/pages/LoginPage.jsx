import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import ErrorMessage from '../components/ErrorMessage.jsx';
import FormField from '../components/FormField.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { describeError } from '../utils/apiError.js';
import { validateLogin } from '../utils/validators.js';

export default function LoginPage() {
  const { login, notice, clearNotice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [fields, setFields] = useState({ email: '', password: '' });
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
    const validation = validateLogin(fields);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    submitting.current = true;
    setWaiting(true);
    try {
      await login({ email: fields.email.trim(), password: fields.password });
      navigate('/dashboard', { replace: true });
    } catch (failure) {
      setError(describeError(failure));
    } finally {
      submitting.current = false;
      setWaiting(false);
    }
  }

  return (
    <section className="panel">
      <h1>Log in</h1>
      {location.state?.registered && (
        <p role="status" className="message success">Registration successful. Please log in.</p>
      )}
      <ErrorMessage detail={error || notice} />
      <form onSubmit={submit} noValidate>
        <FormField label="Email" name="email" type="email" autoComplete="username"
          value={fields.email} onChange={change} error={errors.email} />
        <FormField label="Password" name="password" type="password" autoComplete="current-password"
          value={fields.password} onChange={change} error={errors.password} />
        <button disabled={waiting} type="submit">{waiting ? 'Please wait...' : 'Log in'}</button>
      </form>
      <p className="switch-link">New here? <Link to="/register">Register</Link></p>
    </section>
  );
}
