export default function ErrorMessage({ detail }) {
  if (!detail) return null;
  return (
    <div role="alert" className="message error">
      <p>{detail.message}</p>
      {detail.errors.length > 0 && (
        <ul>{detail.errors.map((error, index) => <li key={index}>{error}</li>)}</ul>
      )}
    </div>
  );
}
