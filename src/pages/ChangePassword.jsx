// Screen 8: Change password (with live strength meter and rule checklist)
import { useState } from 'react';
import { DASHBOARD_PATH, useAuth } from '../context/AuthContext';
import { isStrongPassword, passwordChecks, PASSWORD_RULE_TEXT } from '../utils/validation';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import { Field, Input } from '../components/ui/FormControls';
import { PageHeader } from '../components/layout/AppLayout';

const STRENGTH_NAMES = ['Not entered', 'Weak', 'Fair', 'Strong'];
const STRENGTH_COLOR = ['bg-slate-300', 'bg-red-700', 'bg-amber-700', 'bg-green-700'];

export default function ChangePassword() {
  const { user, changePassword } = useAuth();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const checks = passwordChecks(next);
  const score = checks.filter((c) => c.ok).length;

  const handleSubmit = (e) => {
    e.preventDefault();
    setDone(false);
    const found = {};
    if (!current) found.current = 'Enter your current password.';
    if (!isStrongPassword(next)) found.next = PASSWORD_RULE_TEXT;
    if (confirm !== next) found.confirm = 'Passwords do not match.';
    setErrors(found);
    if (Object.keys(found).length) return;

    const res = changePassword(current, next);
    if (!res.ok) return setErrors({ current: res.error });
    setCurrent(''); setNext(''); setConfirm('');
    setDone(true);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <PageHeader title="Change password" subtitle="Choose a strong password that you do not use elsewhere." />

      <section className="flex max-w-[520px] flex-col gap-[18px] rounded-card border border-slate-200 bg-white p-7">
        {done && <Alert type="success">Your password was updated.</Alert>}

        <Field id="cp0" label="Current password" error={errors.current}>
          <Input id="cp0" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} error={errors.current} />
        </Field>

        <Field id="cp1" label="New password" error={errors.next}>
          <Input id="cp1" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} error={errors.next} />
          <div className="mt-1 flex gap-1.5" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <div key={n} className={`h-1.5 flex-1 rounded-sm ${score >= n ? STRENGTH_COLOR[score] : 'bg-slate-200'}`} />
            ))}
          </div>
          <span className="text-[13px] font-semibold text-slate-700">
            Strength: {next.length === 0 ? STRENGTH_NAMES[0] : STRENGTH_NAMES[Math.max(score, 1)]}
          </span>
        </Field>

        <ul className="flex flex-col gap-1.5 text-sm">
          {checks.map((c) => (
            <li key={c.text} className={`flex items-center gap-2.5 ${c.ok ? 'text-green-700' : 'text-slate-600'}`}>
              <span className="w-[18px] text-center font-bold">{c.ok ? '✓' : '•'}</span>
              <span>{c.text}</span>
            </li>
          ))}
        </ul>

        <Field id="cp2" label="Confirm new password" error={errors.confirm}>
          <Input id="cp2" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} error={errors.confirm} />
        </Field>

        <div className="flex flex-wrap gap-3">
          <Button type="submit">Update password</Button>
          <Button to={DASHBOARD_PATH[user.role]} variant="secondary">Cancel</Button>
        </div>
      </section>
    </form>
  );
}
