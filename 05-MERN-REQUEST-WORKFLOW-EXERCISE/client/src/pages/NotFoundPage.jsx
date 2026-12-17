import { Link } from 'react-router';
export default function NotFoundPage() {
  return <section className="card"><h1>Page not found</h1><Link to="/">Go to home</Link></section>;
}
