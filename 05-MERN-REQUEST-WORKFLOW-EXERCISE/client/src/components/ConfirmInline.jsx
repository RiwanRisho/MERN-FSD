export default function ConfirmInline({ question, onConfirm, onCancel, busy }) {
  return <div className="confirm" aria-label="Confirm request action">
    <p>{question}</p>
    <div className="actions">
      <button type="button" onClick={onConfirm} disabled={busy}>{busy ? 'Please wait...' : 'Yes'}</button>
      <button type="button" className="secondary" onClick={onCancel} disabled={busy}>No</button>
    </div>
  </div>;
}
