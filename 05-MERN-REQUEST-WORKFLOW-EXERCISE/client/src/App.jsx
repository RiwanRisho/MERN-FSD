import { Link, Navigate, NavLink, Route, Routes } from 'react-router';
import { useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import PublicOnlyRoute from './components/PublicOnlyRoute.jsx';
import RoleRoute from './components/RoleRoute.jsx';
import Loading from './components/Loading.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import RequestsPage from './pages/RequestsPage.jsx';
import RequestNewPage from './pages/RequestNewPage.jsx';
import RequestDetailPage from './pages/RequestDetailPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function Home() {
  const { status } = useAuth();
  if (status === 'loading') return <Loading>Checking session...</Loading>;
  return <Navigate to={status === 'guest' ? '/login' : '/dashboard'} replace />;
}

export default function App() {
  const { user } = useAuth();
  return <>
    <header className="top">
      <div className="top-content">
        <Link className="brand" to="/">Loan Requests</Link>
        {user && <nav aria-label="Main navigation"><NavLink to="/dashboard">Dashboard</NavLink><NavLink to="/requests">Requests</NavLink></nav>}
      </div>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/requests" element={<RequestsPage />} />
          <Route element={<RoleRoute role="USER" />}><Route path="/requests/new" element={<RequestNewPage />} /></Route>
          <Route path="/requests/:id" element={<RequestDetailPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
    <footer>Coursework demo</footer>
  </>;
}
