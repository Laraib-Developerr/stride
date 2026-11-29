// Screen 9: My profile. Name, ID and role are read-only (only the admin can change them).
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useUsers } from '../context/UsersContext';
import { isValidEmail, isValidPhone } from '../utils/validation';
import Alert from '../components/ui/Alert';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Field, Input, Textarea } from '../components/ui/FormControls';
import { PageHeader } from '../components/layout/AppLayout';

export default function Profile() {
  const { user } = useAuth();
  const { updateUser } = useUsers();
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email || '');
  const [address, setAddress] = useState(user.address || '');
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(false);
    const found = {};
    if (!isValidPhone(phone)) found.phone = 'Enter a valid mobile number, e.g. 0300 1234567.';
    if (email.trim() && !isValidEmail(email)) found.email = 'Enter a valid email address.';
    setErrors(found);
    if (Object.keys(found).length) return;

    const res = updateUser(user.id, { phone, email, address: address.trim() });
    if (!res.ok) return setErrors({ [res.field]: res.error });
    setSaved(true);
  };

  return (
    <>
      <PageHeader title="My profile" subtitle="View your account and keep your contact details up to date." />

      <div className="flex max-w-[900px] flex-wrap items-start gap-6">
        <section className="flex flex-[0_1_280px] flex-col items-center gap-3 rounded-card border border-slate-200 bg-white p-7 text-center">
          <Avatar name={user.name} size="lg" />
          <div className="text-xl font-bold">{user.name}</div>
          <Badge className="px-3.5 py-1 text-[13px]">{user.role}</Badge>
          <div className="text-sm text-slate-600">User ID: {user.id}</div>
          <div className="text-[13px] leading-normal text-slate-600">Name, ID and role can only be changed by the administrator.</div>
        </section>

        <form onSubmit={handleSave} noValidate className="flex min-w-0 flex-[1_1_400px] flex-col gap-[18px] rounded-card border border-slate-200 bg-white p-7">
          <h2 className="text-lg font-bold">Contact details</h2>
          <Field id="pp" label="Mobile number" error={errors.phone}>
            <Input id="pp" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} error={errors.phone} />
          </Field>
          <Field id="pe" label="Email" error={errors.email}>
            <Input id="pe" type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          </Field>
          <Field id="pa" label="Address">
            <Textarea id="pa" rows={3} placeholder="House, street, city" value={address} onChange={(e) => setAddress(e.target.value)} />
          </Field>
          {saved && <Alert type="success">Your contact details were saved.</Alert>}
          <div className="flex flex-wrap gap-3">
            <Button type="submit">Save changes</Button>
            <Button to="/change-password" variant="secondary" className="px-6">Change password</Button>
          </div>
        </form>
      </div>
    </>
  );
}
