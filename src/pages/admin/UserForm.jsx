// Screen 6: Add user / Edit user + Assign role (one form used for both)
//   /admin/users/new          -> Add user
//   /admin/users/:id/edit     -> Edit user
import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUsers } from '../../context/UsersContext';
import { ROLES, ROLE_ACCESS } from '../../data/mockData';
import { isStrongPassword, isValidEmail, isValidPhone, PASSWORD_RULE_TEXT } from '../../utils/validation';
import Button from '../../components/ui/Button';
import { Field, Input, Select } from '../../components/ui/FormControls';
import { PageHeader } from '../../components/layout/AppLayout';

export default function UserForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { user: me } = useAuth();
  const { getUser, addUser, updateUser } = useUsers();
  const navigate = useNavigate();
  const existing = isEdit ? getUser(id) : null;

  const [form, setForm] = useState({
    name: existing?.name ?? '',
    phone: existing?.phone ?? '',
    email: existing?.email ?? '',
    password: '',
    status: existing?.status ?? 'Active',
    role: existing?.role ?? 'Teacher', // the design starts with Teacher selected
  });
  const [errors, setErrors] = useState({});

  if (isEdit && !existing) return <Navigate to="/admin/users" replace />;

  const isSelf = existing?.id === me.id; // an admin cannot lock themselves out
  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.phone.trim()) e.phone = 'Mobile number is required.';
    else if (!isValidPhone(form.phone)) e.phone = 'Enter a valid mobile number, e.g. 0300 1234567.';
    if (form.email.trim() && !isValidEmail(form.email)) e.email = 'Enter a valid email address.';
    if (!isEdit && !form.password) e.password = 'A temporary password is required.';
    else if (form.password && !isStrongPassword(form.password)) e.password = PASSWORD_RULE_TEXT;
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    if (isEdit) {
      const patch = { name: form.name.trim(), phone: form.phone, email: form.email, status: form.status, role: form.role };
      if (form.password) patch.password = form.password;
      const res = updateUser(existing.id, patch);
      if (!res.ok) return setErrors({ [res.field]: res.error });
      return navigate('/admin/users', { state: { notice: `${form.name.trim()} (${existing.id}) was updated.` } });
    }

    const res = addUser(form);
    if (!res.ok) return setErrors({ [res.field]: res.error }); // "User already exists"
    navigate('/admin/users', { state: { notice: `${res.user.name} was added. User ID: ${res.user.id}. Share the temporary password with the user.` } });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <PageHeader
        title={isEdit ? 'Edit user' : 'Add user'}
        subtitle="Create an account and choose what the user is allowed to do."
        back={<Link to="/admin/users" className="text-sm font-semibold text-primary hover:underline">← Back to users</Link>}
      />

      <section className="flex max-w-[760px] flex-col gap-5 rounded-card border border-slate-200 bg-white p-7">
        <h2 className="text-lg font-bold">Account details</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field id="fn" label="Full name" error={errors.name}>
            <Input id="fn" type="text" placeholder="e.g. Ayesha Khan" value={form.name} onChange={set('name')} error={errors.name} />
          </Field>
          <Field id="ui" label="User ID">
            <Input id="ui" type="text" readOnly value={isEdit ? existing.id : 'Auto-generated on save'} />
          </Field>
          <Field id="ph" label="Mobile number (for SMS codes)" error={errors.phone}>
            <Input id="ph" type="tel" placeholder="03XX XXXXXXX" value={form.phone} onChange={set('phone')} error={errors.phone} />
          </Field>
          <Field id="em" label="Email (optional)" error={errors.email}>
            <Input id="em" type="email" placeholder="name@example.com" value={form.email} onChange={set('email')} error={errors.email} />
          </Field>
          <Field id="tp" label="Temporary password" error={errors.password}>
            <Input id="tp" type="password" autoComplete="new-password" error={errors.password}
              placeholder={isEdit ? 'Leave blank to keep the current password' : 'User changes it after first login'}
              value={form.password} onChange={set('password')} />
          </Field>
          <Field id="st" label="Status">
            <Select id="st" value={form.status} onChange={set('status')} disabled={isSelf}>
              <option>Active</option>
              <option>Inactive</option>
            </Select>
          </Field>
        </div>
      </section>

      <section className="flex max-w-[760px] flex-col gap-4 rounded-card border border-slate-200 bg-white p-7">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-bold">Assign role</h2>
          <p className="text-sm text-slate-600">
            Every user has exactly one role.{isSelf && ' You cannot change your own role.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Role">
          {ROLES.map((r) => {
            const on = r === form.role;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={on}
                disabled={isSelf}
                onClick={() => setForm({ ...form, role: r })}
                className={`min-h-12 cursor-pointer rounded-field border-2 px-[22px] text-[15px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                  on ? 'border-primary bg-blue-100 text-blue-900' : 'border-slate-300 bg-white text-slate-900 hover:border-slate-400'
                }`}
              >
                {r}
              </button>
            );
          })}
        </div>
        <div className="rounded-field bg-slate-100 px-4 py-3.5 text-sm leading-[1.6] text-slate-700">
          <strong>{form.role} can:</strong> {ROLE_ACCESS[form.role]}
        </div>
      </section>

      <div className="flex max-w-[760px] flex-wrap gap-3">
        <Button type="submit">Save user</Button>
        <Button to="/admin/users" variant="secondary">Cancel</Button>
      </div>
    </form>
  );
}
