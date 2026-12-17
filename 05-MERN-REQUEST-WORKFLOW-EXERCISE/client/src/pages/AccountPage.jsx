import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import Field from '../components/Field.jsx';
import Message, { errorDetail } from '../components/Message.jsx';
import { validateAccount } from '../utils/validators.js';

export default function AccountPage({ registration = false }) {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [fields, setFields] = useState({ name: '', email: '', password: '', age: '' });
  const [errors, setErrors] = useState({});
  const [problem, setProblem] = useState(null);
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);

  function change({ target }) {
    setFields(previous => ({ ...previous, [target.name]: target.value }));
    setErrors(previous => ({ ...previous, [target.name]: undefined }));
  }

  async function send(event) {
    event.preventDefault();
    if (inFlight.current) return;
    auth.clearNotice();
    setProblem(null);
    const nextErrors = validateAccount(fields, registration);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    inFlight.current = true;
    setBusy(true);
    try {
      const credentials = { email: fields.email.trim(), password: fields.password };
      if (registration) {
        await auth.register({ ...credentials, name: fields.name.trim(), age: Number(fields.age) });
        navigate('/login', { replace: true, state: { message: 'Registration successful. Please log in.' } });
      } else {
        await auth.login(credentials);
        navigate('/dashboard', { replace: true });
      }
    } catch (error) {
      setProblem(errorDetail(error));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  const title = registration ? 'Register' : 'Log in';
  const binding = name => ({ name, value: fields[name], error: errors[name], onChange: change });
  return <section className="card auth-card">
    <h1>{title}</h1>
    <Message detail={location.state?.message} tone="success" />
    <Message detail={problem || auth.notice} />
    <form noValidate onSubmit={send} className="stack">
      {registration && <Field label="Name" autoComplete="name" {...binding('name')} />}
      <Field label="Email" type="email" autoComplete="username" {...binding('email')} />
      <Field label="Password" type="password" autoComplete={registration ? 'new-password' : 'current-password'} {...binding('password')} />
      {registration && <Field label="Age" type="number" min="18" step="1" {...binding('age')} />}
      <button disabled={busy}>{busy ? 'Please wait...' : title}</button>
    </form>
    <p className="footnote">{registration ? 'Already registered?' : 'New here?'} <Link to={registration ? '/login' : '/register'}>{registration ? 'Log in' : 'Register'}</Link></p>
  </section>;
}
