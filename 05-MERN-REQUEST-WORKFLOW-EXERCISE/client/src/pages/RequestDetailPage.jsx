import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import * as api from '../api/requestApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import ConfirmInline from '../components/ConfirmInline.jsx';
import RequestForm from '../components/RequestForm.jsx';
import Field from '../components/Field.jsx';
import Loading from '../components/Loading.jsx';
import Message, { errorDetail } from '../components/Message.jsx';
import { dateTime, money } from '../utils/display.js';
import { loanTypes } from '../utils/validators.js';

const prompts = {
  Submit: 'After submitting you cannot edit. Submit this request?',
  Discard: 'Discard this draft?',
  Cancel: 'Cancel this pending request?',
  Approve: 'Approve this request?',
  Reject: 'Reject this request?'
};
const write = {
  Edit: api.edit, Submit: api.submit, Discard: api.discard, Cancel: api.cancel,
  Approve: (id, remarks) => api.decide(id, { status: 'APPROVED', remarks }),
  Reject: (id, remarks) => api.decide(id, { status: 'REJECTED', remarks })
};

function RequestDetails({ id }) {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [problem, setProblem] = useState(null);
  const [notice, setNotice] = useState(location.state?.message);
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const [action, setAction] = useState({ name: null, status: 'idle' });
  const [edit, setEdit] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [remarksError, setRemarksError] = useState(null);
  const inFlight = useRef(false);
  const busy = action.status === 'running';

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    api.read(id, controller.signal)
      .then(({ data }) => { if (!controller.signal.aborted) setRequest(data.data); })
      .catch(error => {
        if (!controller.signal.aborted) {
          setRequest(null);
          setProblem(errorDetail(error));
        }
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id, reload]);

  async function processAction(name, fields) {
    if (inFlight.current) return;
    inFlight.current = true;
    setAction({ name, status: 'running' });
    setProblem(null);
    setNotice(null);
    try {
      const { data } = await write[name](id, fields);
      setAction({ name, status: 'done' });
      setEdit(false);
      if (name === 'Discard') {
        navigate('/requests', { replace: true, state: { message: 'Draft discarded.' } });
        return;
      }
      setNotice(data.message);
      setReload(previous => previous + 1);
    } catch (error) {
      setAction({ name, status: 'failed' });
      setProblem(errorDetail(error));
      if (error.response?.status === 409) {
        setEdit(false);
        setReload(previous => previous + 1);
      }
      if (error.response?.status === 404) setRequest(null);
    } finally {
      setConfirmation(null);
      inFlight.current = false;
    }
  }

  function ask(name) {
    if (name === 'Reject' && !remarks.trim()) {
      setRemarksError('Remarks are required when rejecting a request');
      return;
    }
    if (['Approve', 'Reject'].includes(name) && remarks.trim().length > 300) {
      setRemarksError('Enter at most 300 characters.');
      return;
    }
    setProblem(null);
    setNotice(null);
    setConfirmation(name);
  }

  const owner = user.role === 'USER' && request?.user?._id === user._id;
  const draft = owner && request?.status === 'DRAFT';
  const canCancel = owner && request?.status === 'PENDING';
  const review = user.role === 'ADMIN' && request?.status === 'PENDING';
  const details = request && [
    ['Loan type', loanTypes[request.loanType]], ['Amount', money(request.amount)],
    ['Tenure', request.tenureMonths + ' months'], ['Purpose', request.purpose],
    ['Requester', request.user?.name || '—'], ['Email', request.user?.email || '—'],
    ['Created', dateTime(request.createdAt)], ['Last updated', dateTime(request.updatedAt)],
    ['Submitted', dateTime(request.submittedAt)], ['Reviewed by', request.reviewedBy?.name || '—'],
    ['Reviewed', dateTime(request.reviewedAt)], ['Remarks', request.remarks || '—']
  ];
  return <section className="card">
    <Link className="back" to="/requests">← Back to requests</Link>
    <div className="page-heading"><h1>Request details</h1>{request && <StatusBadge status={request.status} />}</div>
    <Message detail={notice} tone="success" /><Message detail={problem} />
    {loading ? <Loading>Loading request…</Loading> : request && <>
      <dl className="details">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      {edit && draft ? <section className="edit-panel">
        <h2>Edit draft</h2>
        <RequestForm initial={request} disabled={busy} submitLabel="Save changes"
          onSubmit={fields => processAction('Edit', fields)} onDismiss={() => setEdit(false)} />
      </section> : <>
        {review && <Field label="Remarks" name="remarks" multiline rows={3} value={remarks}
          disabled={busy || !!confirmation} onChange={event => { setRemarks(event.target.value); setRemarksError(null); }}
          error={remarksError}><small>Required to reject. Up to 300 characters.</small></Field>}
        {!confirmation && <div className="actions">
          {draft && <><button onClick={() => setEdit(true)}>Edit</button>
            <button className="secondary" onClick={() => ask('Submit')}>Submit</button>
            <button className="danger" onClick={() => ask('Discard')}>Discard</button></>}
          {canCancel && <button className="danger" onClick={() => ask('Cancel')}>Cancel</button>}
          {review && <><button onClick={() => ask('Approve')}>Approve</button>
            <button className="danger" onClick={() => ask('Reject')}>Reject</button></>}
        </div>}
        {confirmation && <ConfirmInline question={prompts[confirmation]} busy={busy}
          onConfirm={() => processAction(confirmation, remarks.trim())}
          onCancel={() => setConfirmation(null)} />}
      </>}
    </>}
  </section>;
}

export default function RequestDetailPage() {
  const { id } = useParams();
  return <RequestDetails key={id} id={id} />;
}
