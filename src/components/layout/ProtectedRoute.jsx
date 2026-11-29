// The security guard of the frontend (RBAC):
//   <ProtectedRoute roles={['Admin']}> ... </ProtectedRoute>
//   1) not logged in          -> go to /login
//   2) logged in, wrong role  -> go to the user's OWN dashboard
//      (e.g. a Student typing /admin/users lands on /student/dashboard)
// With the real backend, every API will also check the role on the server.
import { Navigate } from 'react-router-dom';
import { DASHBOARD_PATH, useAuth } from '../../context/AuthContext';
import AppLayout from './AppLayout';

export default function ProtectedRoute({ roles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={DASHBOARD_PATH[user.role]} replace />;
  return <AppLayout>{children}</AppLayout>;
}
