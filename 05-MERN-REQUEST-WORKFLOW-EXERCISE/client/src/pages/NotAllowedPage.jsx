import { Link } from 'react-router';
export default function NotAllowedPage() {
  return <section className="card"><h1>Not allowed</h1><p>Only customers can create requests.</p><Link to="/requests">Back to requests</Link></section>;
}
