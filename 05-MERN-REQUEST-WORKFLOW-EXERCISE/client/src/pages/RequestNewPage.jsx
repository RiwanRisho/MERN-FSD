import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { create } from '../api/requestApi.js';
import RequestForm from '../components/RequestForm.jsx';
import Message, { errorDetail } from '../components/Message.jsx';

export default function RequestNewPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const inFlight = useRef(false);

  async function save(fields) {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setProblem(null);
    try {
      const { data } = await create(fields);
      navigate('/requests/' + data.data._id, { replace: true, state: { message: 'Draft saved. Submit it when you are ready.' } });
    } catch (error) {
      setProblem(errorDetail(error));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return <section className="card compact">
    <Link className="back" to="/requests">← Back to requests</Link>
    <h1>New request</h1>
    <Message detail={problem} />
    <RequestForm disabled={busy} submitLabel="Save as draft" onSubmit={save} />
  </section>;
}
