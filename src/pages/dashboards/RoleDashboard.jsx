// Dashboard used by Teacher, Student and Parent (same look as the Admin dashboard).
// Their real content (classes, attendance, results, fees) comes in the later modules.
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUsers } from '../../context/UsersContext';
import { LATER_MODULES } from '../../data/mockData';
import { PageHeader } from '../../components/layout/AppLayout';
import UserPill from './UserPill';

const subtitle = {
  Teacher: 'Your classes and attendance will appear here in a later module.',
  Student: 'Your attendance and results will appear here in a later module.',
  Parent: "Your child's attendance, results and fee status will appear here in a later module.",
};

export default function RoleDashboard() {
  const { user } = useAuth();
  const { users } = useUsers();

  // A Parent sees ONLY the students linked to their account (the link is made on "Register student")
  const children = user.role === 'Parent' ? users.filter((u) => u.role === 'Student' && u.parentIds?.includes(user.id)) : [];

  return (
    <div className="flex flex-col gap-7">
      <PageHeader title={`Welcome, ${user.name}`} subtitle="ILM Group of Colleges, Gujrat Campus">
        <UserPill user={user} />
      </PageHeader>

      {user.role === 'Parent' && (
        <section className="flex flex-col gap-3 rounded-card border border-slate-200 bg-white p-[22px]">
          <h2 className="text-lg font-bold">Your linked children</h2>
          {children.length === 0 && <p className="text-sm text-slate-600">No student is linked to your account yet. Please contact the administrator.</p>}
          {children.map((c) => (
            <div key={c.id} className="flex flex-col rounded-field border border-blue-200 bg-blue-50 px-4 py-2">
              <span className="text-[15px] font-semibold">{c.name}</span>
              <span className="text-[13px] text-slate-600">{c.id}{c.className ? ` · ${c.className}, Section ${c.section}` : ''}</span>
            </div>
          ))}
        </section>
      )}

      {user.role === 'Student' && user.className && (
        <section className="flex flex-col gap-1.5 rounded-card border border-slate-200 bg-white p-[22px]">
          <h2 className="text-lg font-bold">My class</h2>
          <p className="text-[15px] text-slate-600">{user.className}, Section {user.section}</p>
        </section>
      )}

      <section className="flex flex-col gap-3.5">
        <h2 className="text-lg font-bold">Quick actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link to="/profile" className="flex flex-col gap-1.5 rounded-card border border-slate-200 bg-white p-[22px] transition-shadow hover:shadow-md">
            <span className="text-[17px] font-semibold">My profile</span>
            <span className="text-sm leading-normal text-slate-600">Update your contact details.</span>
          </Link>
          <Link to="/change-password" className="flex flex-col gap-1.5 rounded-card border border-slate-200 bg-white p-[22px] transition-shadow hover:shadow-md">
            <span className="text-[17px] font-semibold">Change password</span>
            <span className="text-sm leading-normal text-slate-600">Choose a strong password that you do not use elsewhere.</span>
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-2.5 rounded-card border border-slate-200 bg-white p-[22px]">
        <h2 className="text-lg font-bold">{LATER_MODULES[user.role]}</h2>
        <p className="text-sm leading-normal text-slate-600">{subtitle[user.role]}</p>
      </section>
    </div>
  );
}
