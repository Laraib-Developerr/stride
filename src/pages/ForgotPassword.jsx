// Screen 2: Forgot / Reset password in 3 steps (+ a "done" screen).
//   Step 1  user ID + registered mobile number  -> "send" SMS code
//   Step 2  6-digit code
//   Step 3  new password
// The SMS is MOCKED: the code is printed in the browser console and is always 123456.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUsers } from '../context/UsersContext';
import { DEMO_CODE } from '../data/mockData';
import { isStrongPassword, PASSWORD_RULE_TEXT, samePhone } from '../utils/validation';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import { Field, Input } from '../components/ui/FormControls';
import logo from '../assets/logo.png';

const STEP_LABELS = {
  1: 'Step 1 of 3: Verify identity',
  2: 'Step 2 of 3: SMS code',
  3: 'Step 3 of 3: New password',
  4: 'Done',
};

export default function ForgotPassword() {
  const { users, updateUser } = useUsers();
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [confirmError, setConfirmError] = useState('');

  // The user found in step 1 (kept so step 3 knows whose password to change)
  const account = users.find((u) => u.id.toLowerCase() === userId.trim().toLowerCase());

  const sendCode = () => {
    // Mock SMS: later this is a Twilio call made by the backend
    console.info(`[MOCK SMS] To ${phone}: your STRIDE verification code is ${DEMO_CODE}`);
  };

  const handleStep1 = (e) => {
    e.preventDefault();
    setError('');
    if (!account || account.status !== 'Active' || !samePhone(account.phone, phone)) {
      return setError('User ID and mobile number do not match our records.');
    }
    sendCode();
    setStep(2);
  };

  const handleResend = () => {
    sendCode();
    setError('');
    setInfo('A new code has been sent.');
  };

  const handleStep2 = (e) => {
    e.preventDefault();
    setInfo('');
    if (code.trim() !== DEMO_CODE) return setError('Invalid or expired verification code.');
    setError('');
    setStep(3);
  };

  const handleStep3 = (e) => {
    e.preventDefault();
    setError('');
    setConfirmError('');
    if (!isStrongPassword(newPw)) return setError(PASSWORD_RULE_TEXT);
    if (newPw !== confirmPw) return setConfirmError('Passwords do not match.');
    updateUser(account.id, { password: newPw });
    setStep(4);
  };

  const bar = (n) => (step >= n ? 'bg-primary' : 'bg-slate-300');

  return (
    <div className="flex min-h-screen items-center justify-center bg-page px-6 py-12 text-slate-900">
      <div className="flex w-full max-w-[460px] flex-col gap-6">
        <div className="flex justify-center rounded-card bg-navy px-6 py-5">
          <img src={logo} alt="ALN STRIDE logo" className="block h-auto w-full max-w-[240px]" />
        </div>

        <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white px-8 py-9">
          <div className="flex gap-2" aria-label="Progress">
            {[1, 2, 3].map((n) => (
              <div key={n} className={`h-1.5 flex-1 rounded-sm ${bar(n)}`} />
            ))}
          </div>
          <div className="text-[13px] font-semibold text-slate-600">{STEP_LABELS[step]}</div>

          {step === 1 && (
            <form onSubmit={handleStep1} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <h1 className="text-[26px] font-bold">Forgot your password?</h1>
                <p className="text-[15px] leading-normal text-slate-600">
                  Enter your user ID and the mobile number registered with the college. We will send a verification code by SMS.
                </p>
              </div>
              <Alert type="error">{error}</Alert>
              <Field id="r-uid" label="User ID">
                <Input id="r-uid" type="text" placeholder="e.g. P-1187" value={userId} onChange={(e) => setUserId(e.target.value)} required />
              </Field>
              <Field id="r-ph" label="Registered mobile number">
                <Input id="r-ph" type="tel" placeholder="03XX XXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              </Field>
              <Button type="submit" className="w-full">Send verification code</Button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleStep2} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <h1 className="text-[26px] font-bold">Enter the code</h1>
                <p className="text-[15px] leading-normal text-slate-600">
                  A 6-digit code was sent by SMS to the number ending in ••••. The code is valid for a short time only.
                </p>
              </div>
              <Alert type="success">{info}</Alert>
              <Alert type="error">{error}</Alert>
              <Field id="r-code" label="6-digit verification code">
                <Input id="r-code" size="code" type="text" inputMode="numeric" maxLength={6} placeholder="000000"
                  value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} required />
              </Field>
              <Button type="submit" className="w-full">Verify code</Button>
              <button type="button" onClick={handleResend}
                className="min-h-11 cursor-pointer bg-transparent text-sm font-semibold text-primary hover:underline">
                Did not get it? Resend code
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleStep3} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <h1 className="text-[26px] font-bold">Set a new password</h1>
                <p className="text-[15px] leading-normal text-slate-600">Use at least 8 characters with one uppercase letter and one number.</p>
              </div>
              <Alert type="error">{error}</Alert>
              <Field id="r-np" label="New password">
                <Input id="r-np" type="password" autoComplete="new-password" value={newPw} onChange={(e) => setNewPw(e.target.value)} required />
              </Field>
              <Field id="r-cp" label="Confirm new password" error={confirmError}>
                <Input id="r-cp" type="password" autoComplete="new-password" error={confirmError}
                  value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} required />
              </Field>
              <Button type="submit" className="w-full">Save new password</Button>
            </form>
          )}

          {step === 4 && (
            <div className="flex flex-col items-center gap-5 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-green-100">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </div>
              <h1 className="text-[26px] font-bold">Password updated</h1>
              <p className="text-[15px] leading-normal text-slate-600">You can now sign in with your new password.</p>
              <Button to="/login" className="self-stretch">Back to login</Button>
            </div>
          )}
        </div>

        <div className="text-center">
          <Link to="/login" className="text-sm font-semibold text-primary hover:underline">Back to login</Link>
        </div>
      </div>
    </div>
  );
}
