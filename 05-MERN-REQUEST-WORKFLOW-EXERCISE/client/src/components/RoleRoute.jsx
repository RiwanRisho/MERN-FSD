import { Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import NotAllowedPage from '../pages/NotAllowedPage.jsx';

export default function RoleRoute({ role }) {
  return useAuth().user.role === role ? <Outlet /> : <NotAllowedPage />;
}
