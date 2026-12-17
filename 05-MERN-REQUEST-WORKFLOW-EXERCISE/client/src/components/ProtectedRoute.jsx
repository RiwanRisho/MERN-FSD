import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import Loading from './Loading.jsx';

export default function ProtectedRoute() {
  const { status } = useAuth();
  if (status === 'loading') return <Loading>Checking session...</Loading>;
  return status === 'authenticated' ? <Outlet /> : <Navigate to="/login" replace />;
}
