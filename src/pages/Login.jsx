// Screens 1 and 3: Login (desktop and mobile). Same form, two layouts:
//   phone (< 768px): navy header on top, form below
//   desktop:         navy panel on the left, white card on the right
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DASHBOARD_PATH, useAuth } from '../context/AuthContext';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import { Field, Input } from '../components/ui/FormControls';
import logo from '../assets/logo.png';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(userId, password);
    if (!result.ok) return setError(result.error);
    navigate(DASHBOARD_PATH[result.user.role], { replace: true }); // go to the dashboard of the user's role
  };

  return (
    <div className="flex min-h-screen flex-col bg-page text-slate-900 md:grid md:grid-cols-2">
      {/* Navy panel */}
      <section className="flex flex-col gap-5 bg-navy px-6 pb-10 pt-14 text-slate-200 md:justify-between md:gap-12 md:p-16">
        <img src={logo} alt="ALN STRIDE logo" className="block h-auto w-[220px] md:w-full md:max-w-[300px]" />

        {/* phone text */}
        <div className="flex flex-col gap-5 md:hidden">
          <h1 className="text-[28px] font-bold leading-[1.2] text-white">Welcome back</h1>
          <p className="text-[15px] leading-normal text-slate-300">Check your child's attendance, results and fee status.</p>
        </div>

        {/* desktop text */}
        <p className="hidden max-w-[460px] text-xl font-semibold leading-[1.6] text-white md:block">
          Student Record Tracking, Real-Time Instruction &amp; Dynamic Evaluation Platform for ILM Group of Colleges, Gujrat Campus.
        </p>
        <p className="hidden text-sm text-slate-300 md:block">Admin, Teacher, Student and Parent access in one secure login.</p>
      </section>

      {/* Form */}
      <section className="flex flex-1 px-6 py-7 md:items-center md:justify-center md:py-12">
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-[18px] md:max-w-[400px] md:gap-5 md:rounded-2xl md:border md:border-slate-200 md:bg-white md:px-8 md:py-10"
        >
          <div className="hidden flex-col gap-1.5 md:flex">
            <h2 className="text-[26px] font-bold">Sign in</h2>
            <p className="text-[15px] text-slate-600">Use the user ID given by the college administration.</p>
          </div>

          <Alert type="error" weight="medium">{error}</Alert>

          <Field id="uid" label="User ID">
            <Input id="uid" size="lg" type="text" autoComplete="username" placeholder="e.g. T-0012"
              value={userId} onChange={(e) => setUserId(e.target.value)} required />
          </Field>
          <Field id="pw" label="Password">
            <Input id="pw" size="lg" type="password" autoComplete="current-password" placeholder="Enter your password"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
          </Field>

          <Link to="/forgot-password" className="flex min-h-11 items-center self-end text-sm font-semibold text-primary hover:underline md:min-h-6">
            Forgot password?
          </Link>

          <button
            type="submit"
            className="flex min-h-[52px] cursor-pointer items-center justify-center rounded-xl bg-primary text-base font-semibold text-white transition-colors hover:bg-blue-800 md:min-h-12 md:rounded-field"
          >
            Login
          </button>

          <p className="hidden text-center text-[13px] text-slate-600 md:block">
            Accounts are created by the college administrator. No self-registration.
          </p>
          <p className="mt-auto text-center text-[13px] leading-normal text-slate-600 md:hidden">ILM Group of Colleges, Gujrat Campus</p>
        </form>
      </section>
    </div>
  );
}
