import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import * as api from '../api/requestApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import Message, { errorDetail } from '../components/Message.jsx';
import Loading from '../components/Loading.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { dateTime, money } from '../utils/display.js';
import { loanTypes, statuses } from '../utils/validators.js';

export default function RequestsPage() {
  const { user } = useAuth();
  const { state } = useLocation();
  const admin = user.role === 'ADMIN';
  const [filter, setFilter] = useState('');
  const [requests, setRequests] = useState([]);
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setProblem(null);
    (admin ? api.all : api.mine)(controller.signal)
      .then(({ data }) => { if (!controller.signal.aborted) setRequests(data.data); })
      .catch(error => { if (!controller.signal.aborted) setProblem(errorDetail(error)); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [admin]);

  const visible = filter ? requests.filter(request => request.status === filter) : requests;
  return <section className="card">
    <div className="page-heading">
      <h1>{admin ? 'All requests' : 'My requests'}</h1>
      {!admin && <Link className="button" to="/requests/new">New request</Link>}
    </div>
    <Message detail={state?.message} tone="success" />
    <div className="filter">
      <label htmlFor="status-filter">Status</label>
      <select id="status-filter" value={filter} onChange={event => setFilter(event.target.value)}>
        <option value="">All</option>
        {statuses.filter(status => !admin || status !== 'DRAFT').map(status => <option key={status}>{status}</option>)}
      </select>
    </div>
    {loading ? <Loading>Loading requests…</Loading> : problem ? <Message detail={problem} />
      : !visible.length ? <p className="empty">{requests.length ? 'No requests match this status.' : 'No requests yet.'}</p>
      : <div className="table-wrap">
        <table>
          <thead><tr><th>Loan type</th>{admin && <th>Requester</th>}<th>Amount</th><th>Tenure</th><th>Status</th><th>Created</th></tr></thead>
          <tbody>{visible.map(request => <tr key={request._id}>
            <td><Link to={'/requests/' + request._id}>{loanTypes[request.loanType]} loan</Link></td>
            {admin && <td><span>{request.user?.name || '—'}</span><span className="subtle">{request.user?.email}</span></td>}
            <td>{money(request.amount)}</td><td>{request.tenureMonths} mo</td>
            <td><StatusBadge status={request.status} /></td><td>{dateTime(request.createdAt)}</td>
          </tr>)}</tbody>
        </table>
      </div>}
  </section>;
}
