import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute() {
  const { status } = useAuth();
  if (status === 'loading') return <p className="panel session" role="status">Checking session...</p>;
  return status === 'authenticated' ? <Outlet /> : <Navigate to="/login" replace />;
}
