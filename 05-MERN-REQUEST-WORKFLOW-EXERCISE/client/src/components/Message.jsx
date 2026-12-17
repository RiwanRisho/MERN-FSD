export function errorDetail(error) {
  const { response } = error;
  const data = response?.data;
  return {
    message: data?.message || (!response || response.status >= 500
      ? 'Cannot reach the server. Please try again.' : 'Something went wrong. Please try again.'),
    errors: Array.isArray(data?.errors) ? data.errors : []
  };
}

export default function Message({ detail, tone = 'error' }) {
  if (!detail) return null;
  const { message, errors } = typeof detail === 'string' ? { message: detail } : detail;
  return <aside className={'notice ' + tone} role={tone === 'error' ? 'alert' : 'status'}>
    {message}
    {errors?.length > 0 && <ul>{errors.map((error, i) => <li key={i}>{error}</li>)}</ul>}
  </aside>;
}
