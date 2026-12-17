import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="panel">
      <h1>Page not found</h1>
      <p>The address you entered doesn’t match a page.</p>
      <Link to="/">Go to home</Link>
    </section>
  );
}
