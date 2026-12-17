import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import Loading from './Loading.jsx';

export default function PublicOnlyRoute() {
  const { status } = useAuth();
  if (status === 'loading') return <Loading>Checking session...</Loading>;
  return status === 'guest' ? <Outlet /> : <Navigate to="/dashboard" replace />;
}
