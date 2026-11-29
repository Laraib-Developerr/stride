// All pages (routes) of the app in one place.
import { Navigate, Route, Routes } from 'react-router-dom';
import { DASHBOARD_PATH, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';

import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import ChangePassword from './pages/ChangePassword';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import RoleDashboard from './pages/dashboards/RoleDashboard';
import UsersList from './pages/admin/UsersList';
import UserForm from './pages/admin/UserForm';
import RegisterStudent from './pages/admin/RegisterStudent';
import RoleAccess from './pages/design/RoleAccess';
import StyleGuide from './pages/design/StyleGuide';

// "/" and unknown URLs: logged in -> own dashboard, otherwise -> login
function HomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? DASHBOARD_PATH[user.role] : '/login'} replace />;
}

// Login pages: if the user is already logged in, skip them and go to the dashboard
function PublicOnly({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to={DASHBOARD_PATH[user.role]} replace /> : children;
}

const admin = ['Admin'];

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />

      {/* Public */}
      <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
      <Route path="/forgot-password" element={<PublicOnly><ForgotPassword /></PublicOnly>} />

      {/* Admin only */}
      <Route path="/admin/dashboard" element={<ProtectedRoute roles={admin}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute roles={admin}><UsersList /></ProtectedRoute>} />
      <Route path="/admin/users/new" element={<ProtectedRoute roles={admin}><UserForm /></ProtectedRoute>} />
      <Route path="/admin/users/:id/edit" element={<ProtectedRoute roles={admin}><UserForm /></ProtectedRoute>} />
      <Route path="/admin/register-student" element={<ProtectedRoute roles={admin}><RegisterStudent /></ProtectedRoute>} />

      {/* One dashboard per role */}
      <Route path="/teacher/dashboard" element={<ProtectedRoute roles={['Teacher']}><RoleDashboard /></ProtectedRoute>} />
      <Route path="/student/dashboard" element={<ProtectedRoute roles={['Student']}><RoleDashboard /></ProtectedRoute>} />
      <Route path="/parent/dashboard" element={<ProtectedRoute roles={['Parent']}><RoleDashboard /></ProtectedRoute>} />

      {/* Every logged-in user */}
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />

      {/* Design reference screens (open directly by URL) */}
      <Route path="/role-access" element={<RoleAccess />} />
      <Route path="/style-guide" element={<StyleGuide />} />

      <Route path="*" element={<HomeRedirect />} />
    </Routes>
  );
}
