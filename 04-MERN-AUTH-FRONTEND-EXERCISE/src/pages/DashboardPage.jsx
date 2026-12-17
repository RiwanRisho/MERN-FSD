import { useRef, useState } from 'react';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { describeError } from '../utils/apiError.js';

export default function DashboardPage() {
  const { user, reloadProfile, logout } = useAuth();
  const [pending, setPending] = useState(null);
  const [error, setError] = useState(null);
  const [updated, setUpdated] = useState(false);
  const actionInProgress = useRef(false);

  async function act(action) {
    if (actionInProgress.current) return;
    actionInProgress.current = true;
    setPending(action);
    setError(null);
    setUpdated(false);
    try {
      if (action === 'logout') await logout();
      else {
        await reloadProfile();
        setUpdated(true);
      }
    } catch (failure) {
      if (failure.response?.status !== 401) setError(describeError(failure));
    } finally {
      actionInProgress.current = false;
      setPending(null);
    }
  }

  return (
    <section className="panel profile">
      <h1>{user.role === 'ADMIN' ? 'Admin Dashboard' : 'Customer Dashboard'}</h1>
      <ErrorMessage detail={error} />
      <dl>
        <div><dt>Name</dt><dd>{user.name}</dd></div>
        <div><dt>Email</dt><dd>{user.email}</dd></div>
        <div><dt>Age</dt><dd>{user.age}</dd></div>
        <div><dt>Role</dt><dd>{user.role}</dd></div>
      </dl>
      <div className="actions">
        <button type="button" className="secondary" onClick={() => act('reload')} disabled={Boolean(pending)}>
          {pending === 'reload' ? 'Reloading...' : 'Reload profile'}
        </button>
        <button type="button" onClick={() => act('logout')} disabled={Boolean(pending)}>
          {pending === 'logout' ? 'Logging out...' : 'Log out'}
        </button>
      </div>
      {updated && <p className="message success" role="status">Profile reloaded.</p>}
    </section>
  );
}
