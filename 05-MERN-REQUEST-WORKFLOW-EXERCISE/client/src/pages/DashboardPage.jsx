import { useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import Message, { errorDetail } from '../components/Message.jsx';

export default function DashboardPage() {
  const { user, reloadProfile, logout } = useAuth();
  const [problem, setProblem] = useState(null);
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);

  async function reload() {
    setBusy(true);
    setProblem(null);
    setNotice(null);
    try {
      await reloadProfile();
      setNotice('Profile reloaded.');
    } catch (error) {
      setProblem(errorDetail(error));
    } finally {
      setBusy(false);
    }
  }

  return <section className="card dashboard">
    <h1>{user.role === 'ADMIN' ? 'Admin Dashboard' : 'Customer Dashboard'}</h1>
    <Message detail={problem} />
    <Message detail={notice} tone="success" />
    <dl className="details">
      {['name', 'email', 'age', 'role'].map(key => <div key={key}><dt>{key}</dt><dd>{user[key]}</dd></div>)}
    </dl>
    <div className="actions"><Link className="button" to="/requests">Requests</Link>
      <button className="secondary" onClick={reload} disabled={busy}>Reload profile</button>
      <button className="secondary" onClick={() => { setBusy(true); logout(); }} disabled={busy}>Log out</button>
    </div>
  </section>;
}
