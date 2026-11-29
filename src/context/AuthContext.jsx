// AuthContext = "who is logged in". Passwords are compared here ONLY because this is a
// frontend-only demo. With the real backend, login() will call POST /api/auth/login
// and the server will check the bcrypt hash and return a JWT.
import { createContext, useContext } from 'react';
import usePersistentState from '../hooks/usePersistentState';
import { useUsers } from './UsersContext';

const AuthContext = createContext(null);

export const LOGIN_ERROR = 'Incorrect user ID or password. Please try again.';
export const DEACTIVATED_ERROR = 'Your account is deactivated. Please contact the administrator.';

export function AuthProvider({ children }) {
  const { users, updateUser } = useUsers();
  // sessionStorage: the login is forgotten when the browser tab is closed
  const [userId, setUserId] = usePersistentState('stride.v1.session', null, 'sessionStorage');

  // The current user is always read from the users list, so profile edits show up everywhere.
  // A user who gets deactivated by the admin is treated as logged out.
  const found = users.find((u) => u.id === userId);
  const user = found && found.status === 'Active' ? found : null;

  const login = (id, password) => {
    const u = users.find((x) => x.id.toLowerCase() === id.trim().toLowerCase());
    if (!u || u.password !== password) return { ok: false, error: LOGIN_ERROR };
    if (u.status !== 'Active') return { ok: false, error: DEACTIVATED_ERROR };
    setUserId(u.id);
    return { ok: true, user: u };
  };

  const logout = () => setUserId(null);

  const changePassword = (current, next) => {
    if (user.password !== current) return { ok: false, error: 'Current password is incorrect.' };
    if (current === next) return { ok: false, error: 'New password must be different from the current password.' };
    updateUser(user.id, { password: next });
    return { ok: true };
  };

  return <AuthContext.Provider value={{ user, login, logout, changePassword }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

// Which dashboard belongs to which role
export const DASHBOARD_PATH = {
  Admin: '/admin/dashboard',
  Teacher: '/teacher/dashboard',
  Student: '/student/dashboard',
  Parent: '/parent/dashboard',
};
