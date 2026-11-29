// UsersContext = the mock "users table". Pages call these functions the same way
// they will later call the backend API.
import { createContext, useContext } from 'react';
import usePersistentState from '../hooks/usePersistentState';
import { initialUsers, ROLE_PREFIX } from '../data/mockData';
import { formatPhone } from '../utils/validation';

const UsersContext = createContext(null);
const digits = (s) => s.replace(/\D/g, '');

export function UsersProvider({ children }) {
  // "v1" in the key: change it if you ever change the shape of the mock data
  const [users, setUsers] = usePersistentState('stride.v1.users', initialUsers);

  // Phone and email must be unique (email is optional). Returns the name of the clashing field.
  const findDuplicate = ({ phone, email }, ignoreId) => {
    for (const u of users) {
      if (u.id === ignoreId) continue;
      if (phone && digits(u.phone) === digits(phone)) return 'phone';
      if (email && u.email && u.email.toLowerCase() === email.trim().toLowerCase()) return 'email';
    }
    return null;
  };

  // Next free ID for a role: T-0012 -> T-0020 (highest number + 1)
  const nextId = (role) => {
    const prefix = ROLE_PREFIX[role];
    const nums = users.filter((u) => u.id.startsWith(`${prefix}-`)).map((u) => parseInt(u.id.slice(2), 10));
    return `${prefix}-${String((nums.length ? Math.max(...nums) : 0) + 1).padStart(4, '0')}`;
  };

  // Used by the "Add user" screen
  const addUser = ({ name, phone, email, role, status, password }) => {
    const dup = findDuplicate({ phone, email });
    if (dup) return { ok: false, field: dup, error: 'User already exists' };
    const user = {
      id: nextId(role), name: name.trim(), role, phone: formatPhone(phone),
      email: email.trim(), address: '', status, password,
      ...(role === 'Student' ? { parentIds: [] } : {}),
    };
    setUsers((list) => [...list, user]);
    return { ok: true, user };
  };

  // Used by the "Edit user" and "My profile" screens
  const updateUser = (id, patch) => {
    const dup = findDuplicate(patch, id);
    if (dup) return { ok: false, field: dup, error: 'User already exists' };
    const clean = { ...patch };
    if (clean.phone) clean.phone = formatPhone(clean.phone);
    if (clean.email !== undefined) clean.email = clean.email.trim();
    setUsers((list) => list.map((u) => (u.id === id ? { ...u, ...clean } : u)));
    return { ok: true };
  };

  const toggleStatus = (id) =>
    setUsers((list) => list.map((u) => (u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u)));

  // Used by the "Register student" screen. User ID = "S-" + admission number (e.g. S-2301).
  const registerStudent = ({ name, admissionNo, className, section, admissionDate, parentIds, password }) => {
    const id = `S-${admissionNo.trim()}`;
    if (users.some((u) => u.id.toLowerCase() === id.toLowerCase())) {
      return { ok: false, error: 'A student with this admission number already exists.' };
    }
    const student = {
      id, name: name.trim(), role: 'Student', phone: '', email: '', address: '', status: 'Active',
      password, className, section, admissionDate, parentIds,
    };
    setUsers((list) => [...list, student]);
    return { ok: true, student };
  };

  const getUser = (id) => users.find((u) => u.id === id);

  return (
    <UsersContext.Provider value={{ users, getUser, addUser, updateUser, toggleStatus, registerStudent }}>
      {children}
    </UsersContext.Provider>
  );
}

export const useUsers = () => useContext(UsersContext);
