// Screen 5: Users list (search + role/status filters + activate/deactivate)
import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUsers } from '../../context/UsersContext';
import { ROLES } from '../../data/mockData';
import Alert from '../../components/ui/Alert';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Field, Input, Select } from '../../components/ui/FormControls';
import { PageHeader } from '../../components/layout/AppLayout';

export default function UsersList() {
  const { user: me } = useAuth();
  const { users, toggleStatus } = useUsers();
  const location = useLocation();

  const [query, setQuery] = useState('');
  const [role, setRole] = useState('All roles');
  const [status, setStatus] = useState('All');

  // Message sent by the Add/Edit/Register screens, e.g. "User T-0020 created"
  const [notice, setNotice] = useState(location.state?.notice || '');
  useEffect(() => {
    if (location.state?.notice) window.history.replaceState({}, ''); // do not show it again after a refresh
  }, [location.state]);

  // Filter in the browser (later: the backend does this with ?search=&role=&status=)
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter(
      (u) =>
        (role === 'All roles' || u.role === role) &&
        (status === 'All' || u.status === status) &&
        (!q || u.name.toLowerCase().includes(q) || u.id.toLowerCase().includes(q) || u.phone.replace(/\s/g, '').includes(q.replace(/\s/g, '')))
    );
  }, [users, query, role, status]);

  return (
    <>
      <PageHeader title="Users" subtitle="Create, edit and activate or deactivate accounts.">
        <Button to="/admin/users/new" size="sm" className="rounded-field px-5 text-[15px]">+ Add User</Button>
      </PageHeader>

      {notice && <Alert type="success">{notice}</Alert>}

      <div className="flex flex-wrap gap-3">
        <Field id="q" label="Search" labelClass="text-[13px] text-slate-600" className="flex-[1_1_260px] gap-1!">
          <Input id="q" size="sm" type="search" placeholder="Name, user ID or phone" value={query} onChange={(e) => setQuery(e.target.value)} />
        </Field>
        <Field id="fr" label="Role" labelClass="text-[13px] text-slate-600" className="flex-[0_1_180px] gap-1!">
          <Select id="fr" size="sm" value={role} onChange={(e) => setRole(e.target.value)}>
            <option>All roles</option>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </Select>
        </Field>
        <Field id="fs" label="Status" labelClass="text-[13px] text-slate-600" className="flex-[0_1_180px] gap-1!">
          <Select id="fs" size="sm" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            <option>Active</option>
            <option>Inactive</option>
          </Select>
        </Field>
      </div>

      <div className="overflow-x-auto rounded-card border border-slate-200 bg-white">
        <table className="w-full min-w-[720px] border-collapse text-[15px]">
          <thead>
            <tr className="bg-slate-100 text-left text-[13px] text-slate-700">
              <th scope="col" className="px-5 py-3.5 font-semibold">Name</th>
              <th scope="col" className="px-3 py-3.5 font-semibold">User ID</th>
              <th scope="col" className="px-3 py-3.5 font-semibold">Role</th>
              <th scope="col" className="px-3 py-3.5 font-semibold">Phone</th>
              <th scope="col" className="px-3 py-3.5 font-semibold">Status</th>
              <th scope="col" className="px-5 py-3.5 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => {
              const off = u.status === 'Inactive';
              return (
                <tr key={u.id} className="border-t border-slate-200">
                  <td className="px-5 py-3 font-semibold">{u.name}</td>
                  <td className="px-3 py-3 text-slate-700">{u.id}</td>
                  <td className="px-3 py-3"><Badge>{u.role}</Badge></td>
                  <td className="px-3 py-3 text-slate-700">{u.phone}</td>
                  <td className="px-3 py-3"><Badge variant={off ? 'inactive' : 'active'}>{u.status}</Badge></td>
                  <td className="whitespace-nowrap px-5 py-2 text-right">
                    <Button to={`/admin/users/${u.id}/edit`} variant="ghost" size="sm" className="rounded-none text-primary">Edit</Button>
                    {/* An admin cannot deactivate their own account */}
                    {u.id !== me.id && (
                      <Button variant="ghost" size="sm" onClick={() => toggleStatus(u.id)}
                        className={`rounded-none ${off ? 'text-green-800' : 'text-red-700'}`}>
                        {off ? 'Activate' : 'Deactivate'}
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr className="border-t border-slate-200">
                <td colSpan="6" className="px-5 py-8 text-center text-slate-600">No users match your search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-slate-600">Deactivated users cannot log in, but their records are kept.</p>
    </>
  );
}
